import { createHash, randomBytes } from "node:crypto";
import { getRequestHeader } from "@tanstack/react-start/server";
import { isGraduatedAcademicYear } from "@/lib/constants";
import {
  formatPaymentMethodsAccountInfo,
  parsePaymentMethodsAccountInfo,
  type PaymentMethodItem,
} from "@/lib/payment-methods";
import { toE164 } from "@/lib/phone-auth";
import { getAppSessionUser, hashPassword, requireAppSessionUser } from "@backend/app-auth.server";
import { supabaseAdmin } from "@backend/integrations/supabase/client.server";
import { constantTimeSecretEquals } from "@backend/telegram/secret-verify.server";
import {
  getAppBaseUrl,
  getTelegramAdminChatId,
  getTelegramBotToken,
  getTelegramBotUsername,
  getTelegramWebhookInfo,
  registerTelegramWebhook,
  sendTelegramMessage,
} from "@backend/telegram/telegram-api.server";
import { hashTelegramToken } from "@backend/telegram/telegram-bot.server";
import { processPendingOutboxJobs } from "@backend/telegram/telegram-outbox.server";
import {
  findActiveSemester,
  getAddisAbabaTodayDate,
  runSemesterFeeReminders,
} from "@backend/telegram/telegram-scheduler.server";

const INITIAL_ADMIN_LOCK_KEY = "initial_admin";
const MUST_CHANGE_LOCK_PREFIX = "must_change_pw:";
const WITHDRAWAL_LOCK_PREFIX = "withdrawal:";
const BANNER_LOCK_PREFIX = "banner:";
const BANNER_INTERVAL_PREFIX = "banner_interval:";
const DEFAULT_BANNER_INTERVAL_SECONDS = 5;

export type AssociationWithdrawal = {
  id: string;
  amountEtb: number;
  reason: string;
  adminName: string;
  createdAt: string;
};

export type HomeBannerSlide = {
  id: string;
  imageRef: string;
  imageUrl: string | null;
  caption: string | null;
  position: number;
  createdAt: string;
};

function parseBannerLockRow(row: {
  lock_key: string;
  completed_by: string | null;
  completed_at: string;
}): {
  id: string;
  imageRef: string;
  caption: string | null;
  position: number;
  createdAt: string;
  completedBy: string | null;
  lockKey: string;
} | null {
  if (!row.lock_key.startsWith(BANNER_LOCK_PREFIX)) return null;
  try {
    const parsed = JSON.parse(row.lock_key.slice(BANNER_LOCK_PREFIX.length)) as {
      id?: unknown;
      imageRef?: unknown;
      caption?: unknown;
      position?: unknown;
    };
    const id = typeof parsed.id === "string" ? parsed.id.trim() : "";
    const imageRef = typeof parsed.imageRef === "string" ? parsed.imageRef.trim() : "";
    const caption =
      typeof parsed.caption === "string" && parsed.caption.trim() ? parsed.caption.trim() : null;
    const position = Number.isFinite(Number(parsed.position)) ? Number(parsed.position) : 0;
    if (!id || !imageRef) return null;
    if (!imageRef.startsWith("storage:post-images/") && !imageRef.startsWith("https://")) {
      return null;
    }
    return {
      id,
      imageRef,
      caption,
      position,
      createdAt: row.completed_at,
      completedBy: row.completed_by,
      lockKey: row.lock_key,
    };
  } catch {
    return null;
  }
}

function parseBannerIntervalSeconds(rows: Array<{ lock_key: string }>): number {
  for (const row of rows) {
    if (!row.lock_key.startsWith(BANNER_INTERVAL_PREFIX)) continue;
    const val = Math.round(Number(row.lock_key.slice(BANNER_INTERVAL_PREFIX.length)));
    if (Number.isFinite(val) && val >= 2 && val <= 60) {
      return val;
    }
  }
  return DEFAULT_BANNER_INTERVAL_SECONDS;
}

export async function resolveBannerImageUrl(imageRef: string): Promise<string | null> {
  if (imageRef.startsWith("https://")) return imageRef;
  if (!imageRef.startsWith("storage:post-images/")) return null;
  const path = imageRef.slice("storage:post-images/".length);
  const segments = path.split("/");
  if (!path || segments.some((part) => !part || part === "." || part === "..")) {
    return null;
  }
  const { data, error } = await supabaseAdmin.storage
    .from("post-images")
    .createSignedUrl(path, 6 * 60 * 60);
  if (error || !data?.signedUrl) {
    return null;
  }
  return data.signedUrl;
}

export function isStoredBannerRefInLocks(rows: Array<{ lock_key: string }>, ref: string): boolean {
  return rows.some((row) => {
    const parsed = parseBannerLockRow(
      row as { lock_key: string; completed_by: string | null; completed_at: string },
    );
    return parsed?.imageRef === ref;
  });
}

function parseWithdrawalLockRow(
  row: { lock_key: string; completed_by: string | null; completed_at: string },
  profileById: Map<string, { full_name: string }>,
): AssociationWithdrawal | null {
  if (!row.lock_key.startsWith(WITHDRAWAL_LOCK_PREFIX)) return null;
  try {
    const parsed = JSON.parse(row.lock_key.slice(WITHDRAWAL_LOCK_PREFIX.length)) as {
      id?: unknown;
      amountEtb?: unknown;
      reason?: unknown;
    };
    const id = typeof parsed.id === "string" ? parsed.id.trim() : "";
    const amountEtb = Number(parsed.amountEtb);
    const reason = typeof parsed.reason === "string" ? parsed.reason.trim() : "";
    if (!id || !Number.isFinite(amountEtb) || amountEtb <= 0 || !reason) {
      return null;
    }
    return {
      id,
      amountEtb: Math.round(amountEtb * 100) / 100,
      reason,
      adminName: row.completed_by
        ? (profileById.get(row.completed_by)?.full_name ?? "Admin")
        : "Admin",
      createdAt: row.completed_at,
    };
  } catch {
    return null;
  }
}

function isMissingRelationError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  const code = error.code ?? "";
  const msg = (error.message ?? "").toLowerCase();
  return (
    code === "42P01" ||
    code === "PGRST205" ||
    msg.includes("does not exist") ||
    msg.includes("schema cache")
  );
}

async function isInitialAdminBootstrapLocked(): Promise<boolean> {
  const [adminCountRes, lockRes] = await Promise.all([
    supabaseAdmin
      .from("user_roles")
      .select("id", { count: "exact", head: true })
      .eq("role", "admin"),
    supabaseAdmin
      .from("system_bootstrap_locks")
      .select("lock_key")
      .eq("lock_key", INITIAL_ADMIN_LOCK_KEY)
      .maybeSingle(),
  ]);

  if (adminCountRes.error) throw new Error(adminCountRes.error.message);
  if (lockRes.error) {
    if (isMissingRelationError(lockRes.error)) {
      return (adminCountRes.count ?? 0) > 0;
    }
    throw new Error(lockRes.error.message);
  }

  return Boolean(lockRes.data) || (adminCountRes.count ?? 0) > 0;
}

export async function getAdminAccessStatus() {
  const user = await getAppSessionUser();
  if (!user) {
    return {
      authenticated: false,
      isAdmin: false,
      hasAnyAdmin: true,
      requiresBootstrapSecret: false,
    };
  }

  const [{ data: role }, bootstrapLocked] = await Promise.all([
    supabaseAdmin
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .eq("role", "admin")
      .maybeSingle(),
    isInitialAdminBootstrapLocked(),
  ]);

  return {
    authenticated: true,
    isAdmin: !!role,
    hasAnyAdmin: bootstrapLocked,
    requiresBootstrapSecret: Boolean(process.env["ADMIN_BOOTSTRAP_SECRET"]?.trim()),
  };
}

export async function requireAppAdminUser() {
  const user = await requireAppSessionUser();
  const { data: role, error } = await supabaseAdmin
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .eq("role", "admin")
    .maybeSingle();

  if (error) throw new Error("Unable to verify administrator access.");
  if (!role) throw new Error("Administrator privileges are required for this action.");
  return user;
}

export async function claimInitialAdminRole(bootstrapSecret?: string) {
  const user = await requireAppSessionUser();

  const rateKeyHash = createHash("sha256").update(`admin_bootstrap:${user.id}`).digest("base64");
  const rateLimit = await supabaseAdmin.rpc("consume_app_auth_attempt", {
    _key_hash: rateKeyHash,
    _limit: 5,
    _window_seconds: 900,
  });
  if (rateLimit.error) {
    throw new Error("Administrator setup is temporarily unavailable. Please try again.");
  }
  if (!rateLimit.data) {
    throw new Error("Too many setup attempts. Please try again in 15 minutes.");
  }

  if (await isInitialAdminBootstrapLocked()) {
    throw new Error("Initial administrator setup has already been completed and is disabled.");
  }

  const configuredSecret = process.env["ADMIN_BOOTSTRAP_SECRET"]?.trim();
  const isProductionRuntime =
    process.env["VERCEL"] === "1" || process.env["NODE_ENV"] === "production";

  if (!configuredSecret && isProductionRuntime) {
    throw new Error(
      "Administrator setup is disabled until ADMIN_BOOTSTRAP_SECRET is configured on the server.",
    );
  }

  if (configuredSecret && !constantTimeSecretEquals(configuredSecret, bootstrapSecret)) {
    throw new Error("Invalid administrator setup code.");
  }

  const { error: lockErr } = await supabaseAdmin.from("system_bootstrap_locks").insert({
    lock_key: INITIAL_ADMIN_LOCK_KEY,
    completed_by: user.id,
  });

  if (lockErr) {
    if (
      (lockErr as { code?: string }).code === "23505" ||
      lockErr.message.toLowerCase().includes("duplicate")
    ) {
      throw new Error("Initial administrator setup has already been completed and is disabled.");
    }
    throw new Error("Could not complete initial administrator setup.");
  }

  const { error: insertErr } = await supabaseAdmin.from("user_roles").insert({
    user_id: user.id,
    role: "admin",
  });

  if (insertErr) throw new Error(insertErr.message);
  return { ok: true };
}

export async function upsertSemesterConfig(input: {
  id?: string;
  name: string;
  startDate: string;
  endDate: string;
  contributionAmountEtb: number;
  paymentInstructions?: string | undefined;
  paymentAccountInfo?: string | undefined;
  reminderFrequencyHours: number;
  remindersEnabled: boolean;
}) {
  const admin = await requireAppAdminUser();

  if (input.endDate < input.startDate) {
    throw new Error("Semester end date must be on or after the start date.");
  }

  let resolvedAccountInfo = input.paymentAccountInfo?.trim();
  let resolvedInstructions = input.paymentInstructions?.trim();

  if (resolvedAccountInfo === undefined || resolvedInstructions === undefined) {
    if (input.id) {
      const { data: existing } = await supabaseAdmin
        .from("semesters")
        .select("payment_account_info, payment_instructions")
        .eq("id", input.id)
        .maybeSingle();
      if (resolvedAccountInfo === undefined) {
        resolvedAccountInfo = existing?.payment_account_info?.trim() || undefined;
      }
      if (resolvedInstructions === undefined) {
        resolvedInstructions = existing?.payment_instructions?.trim() ?? "";
      }
    }
    if (resolvedAccountInfo === undefined) {
      const { data: latest } = await supabaseAdmin
        .from("semesters")
        .select("payment_account_info")
        .order("updated_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      resolvedAccountInfo = latest?.payment_account_info?.trim() ?? "";
    }
    if (resolvedInstructions === undefined) {
      resolvedInstructions = "";
    }
  }

  const now = new Date().toISOString();
  const payload = {
    name: input.name.trim(),
    start_date: input.startDate,
    end_date: input.endDate,
    contribution_amount_etb: Number(input.contributionAmountEtb),
    payment_instructions: resolvedInstructions,
    payment_account_info: resolvedAccountInfo,
    reminder_frequency_hours: input.reminderFrequencyHours,
    reminders_enabled: input.remindersEnabled,
    updated_at: now,
  };

  if (input.id) {
    const { data, error } = await supabaseAdmin
      .from("semesters")
      .update(payload)
      .eq("id", input.id)
      .select("*")
      .single();
    if (error || !data) throw new Error(error?.message ?? "Failed to update semester.");
    return data;
  }

  const { data, error } = await supabaseAdmin
    .from("semesters")
    .insert({ ...payload, created_by: admin.id })
    .select("*")
    .single();

  if (error || !data) throw new Error(error?.message ?? "Failed to create semester.");
  return data;
}

export async function savePaymentMethodsConfig(input: {
  methods: PaymentMethodItem[];
  paymentInstructions?: string | undefined;
  contributionAmountEtb?: number | undefined;
  semesterId?: string | undefined;
}) {
  const admin = await requireAppAdminUser();

  const formattedAccountInfo = formatPaymentMethodsAccountInfo(input.methods);
  if (!formattedAccountInfo) {
    throw new Error("Add at least one payment method with a bank/method name and account number.");
  }

  const cleanInstructions = input.paymentInstructions?.trim();

  const now = new Date().toISOString();
  let targetSemesterId = input.semesterId;

  if (!targetSemesterId) {
    const active = await findActiveSemester().catch(() => null);
    if (active) {
      targetSemesterId = active.id;
    } else {
      const { data: latest } = await supabaseAdmin
        .from("semesters")
        .select("id")
        .order("updated_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (latest) targetSemesterId = latest.id;
    }
  }

  if (targetSemesterId) {
    const updatePayload: Record<string, unknown> = {
      payment_account_info: formattedAccountInfo,
      updated_at: now,
    };
    if (cleanInstructions !== undefined) {
      updatePayload["payment_instructions"] = cleanInstructions;
    }
    if (
      typeof input.contributionAmountEtb === "number" &&
      Number.isFinite(input.contributionAmountEtb) &&
      input.contributionAmountEtb > 0
    ) {
      updatePayload["contribution_amount_etb"] = input.contributionAmountEtb;
    }

    const { data, error } = await supabaseAdmin
      .from("semesters")
      .update(updatePayload)
      .eq("id", targetSemesterId)
      .select("*")
      .single();
    if (error || !data) throw new Error(error?.message ?? "Failed to save payment methods.");
    return {
      semester: data,
      paymentMethods: parsePaymentMethodsAccountInfo(data.payment_account_info),
    };
  }

  const today = getAddisAbabaTodayDate();
  const futureEnd = new Date(Date.now() + 180 * 86_400_000).toISOString().slice(0, 10);
  const amount =
    typeof input.contributionAmountEtb === "number" &&
    Number.isFinite(input.contributionAmountEtb) &&
    input.contributionAmountEtb > 0
      ? input.contributionAmountEtb
      : 100;

  const { data, error } = await supabaseAdmin
    .from("semesters")
    .insert({
      name: "JAG Association Contribution & Donate",
      start_date: today,
      end_date: futureEnd,
      contribution_amount_etb: amount,
      payment_instructions: cleanInstructions ?? "",
      payment_account_info: formattedAccountInfo,
      reminder_frequency_hours: 72,
      reminders_enabled: false,
      created_by: admin.id,
      updated_at: now,
    })
    .select("*")
    .single();

  if (error || !data) throw new Error(error?.message ?? "Failed to save payment methods.");
  return {
    semester: data,
    paymentMethods: parsePaymentMethodsAccountInfo(data.payment_account_info),
  };
}

export async function verifyPaymentDeclaration(input: {
  declarationId: string;
  action: "CONFIRM" | "REJECT";
  note?: string | null;
}) {
  const admin = await requireAppAdminUser();

  const { data: declaration, error: declErr } = await supabaseAdmin
    .from("payment_declarations")
    .select("*")
    .eq("id", input.declarationId)
    .maybeSingle();

  if (declErr) throw new Error(declErr.message);
  if (!declaration) throw new Error("Payment declaration not found.");

  const { data: semester, error: semErr } = await supabaseAdmin
    .from("semesters")
    .select("*")
    .eq("id", declaration.semester_id)
    .maybeSingle();
  if (semErr || !semester) throw new Error("Semester not found.");

  const { data: subscriber, error: subErr } = await supabaseAdmin
    .from("telegram_subscribers")
    .select("*")
    .eq("id", declaration.subscriber_id)
    .maybeSingle();
  if (subErr || !subscriber) throw new Error("Telegram subscriber not found.");

  const newStatus = input.action === "CONFIRM" ? "PAID" : "REJECTED";
  const cleanNote = input.note?.trim() || null;
  const now = new Date().toISOString();

  const { data: updated, error: updErr } = await supabaseAdmin
    .from("payment_declarations")
    .update({
      status: newStatus,
      verified_at: now,
      verified_by: admin.id,
      verification_note: cleanNote,
      updated_at: now,
    })
    .eq("id", declaration.id)
    .select("*")
    .single();

  if (updErr || !updated) throw new Error(updErr?.message ?? "Failed to update declaration.");

  await supabaseAdmin.from("payment_verification_logs").insert({
    declaration_id: declaration.id,
    semester_id: semester.id,
    subscriber_id: subscriber.id,
    actor_profile_id: admin.id,
    previous_status: declaration.status,
    new_status: newStatus,
    note: cleanNote,
  });

  if (subscriber.is_active && !subscriber.bot_blocked) {
    try {
      if (newStatus === "PAID") {
        const lines = [
          "✅ JAG Payment Confirmed!",
          "",
          `Semester: ${semester.name}`,
          `Amount: ${Number(declaration.amount_etb)} ETB`,
          `Status: PAID`,
          "",
          "Thank you for your contribution. You will not receive further reminders for this semester.",
        ];
        if (cleanNote) lines.push("", `Admin note: ${cleanNote}`);
        await sendTelegramMessage({
          chatId: subscriber.telegram_chat_id,
          text: lines.join("\n"),
        });
      } else {
        const lines = [
          "❌ Payment Declaration Not Verified",
          "",
          `Semester: ${semester.name}`,
          `Status: REJECTED`,
        ];
        if (cleanNote) lines.push(`Reason / Note: ${cleanNote}`);
        lines.push(
          "",
          "Please verify your payment details and click 💰 I Paid on your reminder (or run /status) to submit a new declaration.",
        );
        await sendTelegramMessage({
          chatId: subscriber.telegram_chat_id,
          text: lines.join("\n"),
        });
      }
    } catch (tgErr) {
      console.error("Failed to send verification outcome on Telegram", tgErr);
    }
  }

  return updated;
}

export async function getAdminDashboardData() {
  const currentAdmin = await requireAppAdminUser();

  const [
    semestersRes,
    subscribersRes,
    declarationsRes,
    logsRes,
    remindersRes,
    outboxRes,
    postDeliveriesRes,
    profilesRes,
    postsRes,
  ] = await Promise.all([
    supabaseAdmin.from("semesters").select("*").order("start_date", { ascending: false }),
    supabaseAdmin
      .from("telegram_subscribers")
      .select("*")
      .order("created_at", { ascending: false }),
    supabaseAdmin
      .from("payment_declarations")
      .select("*")
      .order("updated_at", { ascending: false }),
    supabaseAdmin
      .from("payment_verification_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50),
    supabaseAdmin
      .from("telegram_reminder_deliveries")
      .select("*")
      .order("sent_at", { ascending: false })
      .limit(100),
    supabaseAdmin
      .from("telegram_notification_outbox")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(30),
    supabaseAdmin
      .from("telegram_post_deliveries")
      .select("*")
      .order("sent_at", { ascending: false })
      .limit(150),
    supabaseAdmin.from("profiles").select("id, full_name, university, department, academic_year"),
    supabaseAdmin.from("posts").select("id, title, status"),
  ]);

  const [appUsersRes, lockRes, rolesRes] = await Promise.all([
    supabaseAdmin.from("app_users").select("id, phone, must_change_password"),
    supabaseAdmin.from("system_bootstrap_locks").select("lock_key, completed_by, completed_at"),
    supabaseAdmin.from("user_roles").select("user_id, role"),
  ]);

  const appUserIds: string[] = [];
  const phoneByUserId = new Map<string, string | null>();
  const mustChangeByUserId = new Map<string, boolean>();
  if (!appUsersRes.error && appUsersRes.data) {
    for (const u of appUsersRes.data) {
      appUserIds.push(u.id);
      phoneByUserId.set(u.id, u.phone ?? null);
      mustChangeByUserId.set(u.id, Boolean(u.must_change_password));
    }
  } else {
    const fallbackUsers = await supabaseAdmin.from("app_users").select("id, phone");
    for (const u of fallbackUsers.data ?? []) {
      appUserIds.push(u.id);
      phoneByUserId.set(u.id, u.phone ?? null);
    }
  }

  const profileMapForLocks = new Map((profilesRes.data ?? []).map((p) => [p.id, p]));
  const withdrawals: AssociationWithdrawal[] = [];
  const rawBanners: NonNullable<ReturnType<typeof parseBannerLockRow>>[] = [];
  const lockRows = !lockRes.error && lockRes.data ? lockRes.data : [];
  for (const lock of lockRows) {
    if (lock.lock_key.startsWith(MUST_CHANGE_LOCK_PREFIX)) {
      const uid = lock.lock_key.slice(MUST_CHANGE_LOCK_PREFIX.length);
      if (uid) mustChangeByUserId.set(uid, true);
    } else if (lock.lock_key.startsWith(WITHDRAWAL_LOCK_PREFIX)) {
      const parsed = parseWithdrawalLockRow(lock, profileMapForLocks);
      if (parsed) withdrawals.push(parsed);
    } else if (lock.lock_key.startsWith(BANNER_LOCK_PREFIX)) {
      const parsed = parseBannerLockRow(lock);
      if (parsed) rawBanners.push(parsed);
    }
  }
  withdrawals.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  rawBanners.sort((a, b) => a.position - b.position || a.createdAt.localeCompare(b.createdAt));
  const bannerIntervalSeconds = parseBannerIntervalSeconds(lockRows);
  const banners: HomeBannerSlide[] = await Promise.all(
    rawBanners.map(async (b) => ({
      id: b.id,
      imageRef: b.imageRef,
      imageUrl: await resolveBannerImageUrl(b.imageRef),
      caption: b.caption,
      position: b.position,
      createdAt: b.createdAt,
    })),
  );

  if (semestersRes.error) throw new Error(semestersRes.error.message);
  if (subscribersRes.error) throw new Error(subscribersRes.error.message);
  if (declarationsRes.error) throw new Error(declarationsRes.error.message);

  const profileById = new Map((profilesRes.data ?? []).map((p) => [p.id, p]));
  const subscriberById = new Map((subscribersRes.data ?? []).map((s) => [s.id, s]));
  const semesterById = new Map((semestersRes.data ?? []).map((s) => [s.id, s]));
  const postById = new Map((postsRes.data ?? []).map((p) => [p.id, p]));

  const today = getAddisAbabaTodayDate();
  const activeSemester =
    (semestersRes.data ?? []).find(
      (s) => s.start_date <= today && s.end_date >= today && s.reminders_enabled,
    ) ??
    (semestersRes.data ?? []).find((s) => s.start_date <= today && s.end_date >= today) ??
    null;

  const paymentSourceSemester = activeSemester ?? (semestersRes.data ?? [])[0] ?? null;
  const paymentMethods = paymentSourceSemester
    ? parsePaymentMethodsAccountInfo(paymentSourceSemester.payment_account_info)
    : [];

  const enrichedSubscribers = (subscribersRes.data ?? []).map((s) => {
    const prof = s.profile_id ? profileById.get(s.profile_id) : undefined;
    const displayName =
      prof?.full_name ||
      [s.first_name, s.last_name].filter(Boolean).join(" ").trim() ||
      (s.telegram_username ? `@${s.telegram_username}` : `User ${s.telegram_user_id}`);
    return {
      ...s,
      displayName,
      profileName: prof?.full_name ?? null,
      university: prof?.university ?? null,
    };
  });

  const enrichedDeclarations = (declarationsRes.data ?? []).map((d) => {
    const sub = subscriberById.get(d.subscriber_id);
    const prof = d.profile_id
      ? profileById.get(d.profile_id)
      : sub?.profile_id
        ? profileById.get(sub.profile_id)
        : undefined;
    const sem = semesterById.get(d.semester_id);
    const verifier = d.verified_by ? profileById.get(d.verified_by) : undefined;
    const displayName =
      prof?.full_name ||
      [sub?.first_name, sub?.last_name].filter(Boolean).join(" ").trim() ||
      (sub?.telegram_username ? `@${sub.telegram_username}` : "Telegram Member");
    return {
      ...d,
      memberName: displayName,
      memberProfileId: d.profile_id ?? sub?.profile_id ?? null,
      telegramUsername: sub?.telegram_username ?? null,
      telegramUserId: sub?.telegram_user_id ?? null,
      semesterName: sem?.name ?? "Unknown Semester",
      verifiedByName: verifier?.full_name ?? null,
    };
  });

  const activeDeclBySub = new Map<string, string>();
  if (activeSemester) {
    for (const d of declarationsRes.data ?? []) {
      if (d.semester_id === activeSemester.id) {
        activeDeclBySub.set(d.subscriber_id, d.status);
      }
    }
  }

  const unpaidMembers = activeSemester
    ? enrichedSubscribers.filter((sub) => {
        if (
          sub.profile_id &&
          isGraduatedAcademicYear(profileById.get(sub.profile_id)?.academic_year)
        ) {
          return false;
        }
        const st = activeDeclBySub.get(sub.id) ?? "UNPAID";
        return st === "UNPAID" || st === "REJECTED";
      })
    : [];

  const declStatusByUserId = new Map<string, string>();
  if (paymentSourceSemester) {
    for (const decl of declarationsRes.data ?? []) {
      if (decl.semester_id !== paymentSourceSemester.id) continue;
      if (decl.profile_id) {
        declStatusByUserId.set(decl.profile_id, decl.status);
      }
      const sub = subscriberById.get(decl.subscriber_id);
      if (sub?.profile_id) {
        declStatusByUserId.set(sub.profile_id, decl.status);
      }
    }
  }

  const [botUsername, webhookInfo] = await Promise.all([
    getTelegramBotUsername(),
    getTelegramWebhookInfo(),
  ]);
  const expectedBaseUrl = resolvePublicAppBaseUrl();
  const expectedWebhookUrl = expectedBaseUrl ? `${expectedBaseUrl}/api/telegram/webhook` : null;

  const subscriberByProfileId = new Map<string, (typeof enrichedSubscribers)[number]>();
  for (const sub of enrichedSubscribers) {
    if (sub.profile_id) {
      subscriberByProfileId.set(sub.profile_id, sub);
    }
  }

  const adminUserIds = new Set(
    (rolesRes.data ?? []).filter((r) => r.role === "admin").map((r) => r.user_id),
  );

  const allMemberIds = new Set<string>([
    ...appUserIds,
    ...(profilesRes.data ?? []).map((p) => p.id),
  ]);

  const members = Array.from(allMemberIds)
    .map((id) => {
      const p = profileById.get(id);
      const sub = subscriberByProfileId.get(id);
      const isGraduated = isGraduatedAcademicYear(p?.academic_year);
      return {
        id,
        fullName: p?.full_name || sub?.displayName || "JAG Member",
        phone: phoneByUserId.get(id) ?? null,
        university: p?.university ?? null,
        department: p?.department ?? null,
        academicYear: p?.academic_year ?? null,
        isGraduated,
        isAdmin: adminUserIds.has(id),
        isCurrentUser: id === currentAdmin.id,
        paymentStatus: declStatusByUserId.get(id) ?? "UNPAID",
        paymentSemesterName: paymentSourceSemester?.name ?? null,
        telegramLinked: Boolean(sub),
        telegramActive: Boolean(sub && sub.is_active && !sub.bot_blocked),
        telegramUsername: sub?.telegram_username ?? null,
        mustChangePassword: mustChangeByUserId.get(id) ?? false,
      };
    })
    .sort((a, b) => a.fullName.localeCompare(b.fullName));

  const totalPaidEtb =
    Math.round(
      (declarationsRes.data ?? [])
        .filter((decl) => decl.status === "PAID")
        .reduce((sum, decl) => sum + (Number(decl.amount_etb) || 0), 0) * 100,
    ) / 100;
  const totalWithdrawnEtb =
    Math.round(withdrawals.reduce((sum, w) => sum + w.amountEtb, 0) * 100) / 100;
  const balanceEtb = Math.round((totalPaidEtb - totalWithdrawnEtb) * 100) / 100;

  return {
    today,
    botUsername,
    botConfigured: Boolean(getTelegramBotToken()),
    adminChatConfigured: Boolean(getTelegramAdminChatId()),
    webhookSecretConfigured: Boolean(process.env["TELEGRAM_WEBHOOK_SECRET"]?.trim()),
    cronSecretConfigured: Boolean(process.env["TELEGRAM_CRON_SECRET"]?.trim()),
    expectedWebhookUrl,
    webhookInfo,
    semesters: semestersRes.data ?? [],
    activeSemester,
    paymentMethods,
    paymentInstructions: paymentSourceSemester?.payment_instructions ?? "",
    paymentContributionAmountEtb: paymentSourceSemester
      ? Number(paymentSourceSemester.contribution_amount_etb)
      : 100,
    totalPaidEtb,
    totalWithdrawnEtb,
    balanceEtb,
    withdrawals,
    banners,
    bannerIntervalSeconds,
    subscribers: enrichedSubscribers,
    members,
    declarations: enrichedDeclarations,
    unpaidMembers,
    verificationLogs: (logsRes.data ?? []).map((log) => ({
      ...log,
      actorName: log.actor_profile_id
        ? (profileById.get(log.actor_profile_id)?.full_name ?? null)
        : null,
      semesterName: semesterById.get(log.semester_id)?.name ?? "Semester",
    })),
    reminderDeliveries: (remindersRes.data ?? []).map((r) => ({
      ...r,
      semesterName: semesterById.get(r.semester_id)?.name ?? "Semester",
      memberProfileId: subscriberById.get(r.subscriber_id)?.profile_id ?? null,
      subscriberName: subscriberById.get(r.subscriber_id)?.telegram_username
        ? `@${subscriberById.get(r.subscriber_id)?.telegram_username}`
        : (subscriberById.get(r.subscriber_id)?.first_name ?? "Subscriber"),
    })),
    outbox: (outboxRes.data ?? []).map((o) => ({
      ...o,
      postTitle: o.post_id ? (postById.get(o.post_id)?.title ?? "Post") : "Update",
    })),
    postDeliveries: postDeliveriesRes.data ?? [],
  };
}

export async function recordAssociationWithdrawal(input: { amountEtb: number; reason: string }) {
  const admin = await requireAppAdminUser();

  const cleanAmount = Math.round(Number(input.amountEtb) * 100) / 100;
  if (!Number.isFinite(cleanAmount) || cleanAmount <= 0) {
    throw new Error("Enter a valid withdrawal amount in ETB.");
  }

  const cleanReason = input.reason.trim();
  if (cleanReason.length < 2) {
    throw new Error("Enter a withdrawal reason.");
  }

  const [{ data: paidRows, error: paidErr }, { data: lockRows, error: lockErr }] =
    await Promise.all([
      supabaseAdmin.from("payment_declarations").select("amount_etb").eq("status", "PAID"),
      supabaseAdmin.from("system_bootstrap_locks").select("lock_key, completed_by, completed_at"),
    ]);

  if (paidErr) throw new Error(paidErr.message);
  if (lockErr && !isMissingRelationError(lockErr)) {
    throw new Error(lockErr.message);
  }

  const totalPaidEtb = (paidRows ?? []).reduce((sum, r) => sum + (Number(r.amount_etb) || 0), 0);
  const emptyMap = new Map<string, { full_name: string }>();
  const totalWithdrawnEtb = (lockRows ?? []).reduce((sum, r) => {
    const parsed = parseWithdrawalLockRow(r, emptyMap);
    return sum + (parsed ? parsed.amountEtb : 0);
  }, 0);
  const availableBalance = Math.round((totalPaidEtb - totalWithdrawnEtb) * 100) / 100;

  if (cleanAmount > availableBalance + 0.0001) {
    throw new Error(
      `Withdrawal amount exceeds available balance (${availableBalance.toLocaleString()} ETB).`,
    );
  }

  const id = randomBytes(16)
    .toString("hex")
    .replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
  const now = new Date().toISOString();
  const lockKey = `${WITHDRAWAL_LOCK_PREFIX}${JSON.stringify({
    id,
    amountEtb: cleanAmount,
    reason: cleanReason.slice(0, 240),
  })}`;

  const { error: insertErr } = await supabaseAdmin.from("system_bootstrap_locks").insert({
    lock_key: lockKey,
    completed_by: admin.id,
    completed_at: now,
  });

  if (insertErr) {
    throw new Error("Could not record withdrawal. Please try again.");
  }

  return {
    ok: true,
    id,
    amountEtb: cleanAmount,
    reason: cleanReason.slice(0, 240),
    createdAt: now,
  };
}

export async function deleteAssociationWithdrawal(input: { withdrawalId: string }) {
  await requireAppAdminUser();

  const { data: lockRows, error: lockErr } = await supabaseAdmin
    .from("system_bootstrap_locks")
    .select("lock_key, completed_by, completed_at");

  if (lockErr) throw new Error(lockErr.message);

  const emptyMap = new Map<string, { full_name: string }>();
  const match = (lockRows ?? []).find((row) => {
    const parsed = parseWithdrawalLockRow(row, emptyMap);
    return parsed?.id === input.withdrawalId;
  });

  if (!match) {
    throw new Error("Withdrawal record not found.");
  }

  const { error: delErr } = await supabaseAdmin
    .from("system_bootstrap_locks")
    .delete()
    .eq("lock_key", match.lock_key);

  if (delErr) {
    throw new Error("Could not delete withdrawal record.");
  }

  return { ok: true };
}

export async function getPublicHomeBanners(): Promise<{
  intervalSeconds: number;
  banners: Array<{
    id: string;
    imageUrl: string;
    caption: string | null;
    position: number;
  }>;
}> {
  const { data: lockRows, error } = await supabaseAdmin
    .from("system_bootstrap_locks")
    .select("lock_key, completed_by, completed_at");

  if (error) {
    if (isMissingRelationError(error)) {
      return { intervalSeconds: DEFAULT_BANNER_INTERVAL_SECONDS, banners: [] };
    }
    throw new Error("Could not load banner settings.");
  }

  const rows = lockRows ?? [];
  const intervalSeconds = parseBannerIntervalSeconds(rows);
  const rawBanners = rows
    .map((row) => parseBannerLockRow(row))
    .filter((b): b is NonNullable<ReturnType<typeof parseBannerLockRow>> => b !== null)
    .sort((a, b) => a.position - b.position || a.createdAt.localeCompare(b.createdAt));

  const resolved = await Promise.all(
    rawBanners.map(async (b) => ({
      id: b.id,
      imageUrl: await resolveBannerImageUrl(b.imageRef),
      caption: b.caption,
      position: b.position,
    })),
  );

  return {
    intervalSeconds,
    banners: resolved.filter(
      (b): b is { id: string; imageUrl: string; caption: string | null; position: number } =>
        Boolean(b.imageUrl),
    ),
  };
}

export async function addAdminBannerImage(input: { imageRef: string; caption?: string | null }) {
  const admin = await requireAppAdminUser();
  const imageRef = input.imageRef.trim();
  if (imageRef.startsWith("storage:post-images/")) {
    const expectedPrefix = `storage:post-images/${admin.id}/`;
    const relativePath = imageRef.slice("storage:post-images/".length);
    const segments = relativePath.split("/");
    if (
      !imageRef.startsWith(expectedPrefix) ||
      segments.some((part) => !part || part === "." || part === "..")
    ) {
      throw new Error("That uploaded banner image reference isn't valid.");
    }
  } else {
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(imageRef);
    } catch {
      throw new Error("Banner image reference isn't valid.");
    }
    if (parsedUrl.protocol !== "https:") {
      throw new Error("Banner image URLs must use HTTPS.");
    }
  }

  const { data: lockRows, error: lockErr } = await supabaseAdmin
    .from("system_bootstrap_locks")
    .select("lock_key, completed_by, completed_at");

  if (lockErr) throw new Error(lockErr.message);

  const existingBanners = (lockRows ?? [])
    .map((row) => parseBannerLockRow(row))
    .filter((b): b is NonNullable<ReturnType<typeof parseBannerLockRow>> => b !== null);

  if (existingBanners.length >= 20) {
    throw new Error("You can keep up to 20 banner images.");
  }

  const maxPosition = existingBanners.reduce((max, b) => Math.max(max, b.position), -1);
  const id = randomBytes(16)
    .toString("hex")
    .replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
  const now = new Date().toISOString();
  const caption = input.caption?.trim().slice(0, 140) || null;
  const lockKey = `${BANNER_LOCK_PREFIX}${JSON.stringify({
    id,
    imageRef,
    caption,
    position: maxPosition + 1,
  })}`;

  const { error: insertErr } = await supabaseAdmin.from("system_bootstrap_locks").insert({
    lock_key: lockKey,
    completed_by: admin.id,
    completed_at: now,
  });

  if (insertErr) {
    throw new Error("Could not save banner image. Please try again.");
  }

  return { ok: true, id };
}

export async function deleteAdminBannerImage(input: { bannerId: string }) {
  await requireAppAdminUser();

  const { data: lockRows, error: lockErr } = await supabaseAdmin
    .from("system_bootstrap_locks")
    .select("lock_key, completed_by, completed_at");

  if (lockErr) throw new Error(lockErr.message);

  const match = (lockRows ?? [])
    .map((row) => parseBannerLockRow(row))
    .find((b) => b?.id === input.bannerId);

  if (!match) {
    throw new Error("Banner image not found.");
  }

  const { error: delErr } = await supabaseAdmin
    .from("system_bootstrap_locks")
    .delete()
    .eq("lock_key", match.lockKey);

  if (delErr) {
    throw new Error("Could not remove banner image.");
  }

  if (match.imageRef.startsWith("storage:post-images/")) {
    const relativePath = match.imageRef.slice("storage:post-images/".length);
    if (relativePath) {
      await supabaseAdmin.storage
        .from("post-images")
        .remove([relativePath])
        .catch(() => undefined);
    }
  }

  return { ok: true };
}

export async function moveAdminBannerImage(input: { bannerId: string; direction: "up" | "down" }) {
  const admin = await requireAppAdminUser();

  const { data: lockRows, error: lockErr } = await supabaseAdmin
    .from("system_bootstrap_locks")
    .select("lock_key, completed_by, completed_at");

  if (lockErr) throw new Error(lockErr.message);

  const banners = (lockRows ?? [])
    .map((row) => parseBannerLockRow(row))
    .filter((b): b is NonNullable<ReturnType<typeof parseBannerLockRow>> => b !== null)
    .sort((a, b) => a.position - b.position || a.createdAt.localeCompare(b.createdAt));

  const idx = banners.findIndex((b) => b.id === input.bannerId);
  if (idx === -1) throw new Error("Banner image not found.");
  const targetIdx = input.direction === "up" ? idx - 1 : idx + 1;
  if (targetIdx < 0 || targetIdx >= banners.length) {
    return { ok: true };
  }

  const reordered = [...banners];
  const [moved] = reordered.splice(idx, 1);
  if (!moved) return { ok: true };
  reordered.splice(targetIdx, 0, moved);

  for (let i = 0; i < reordered.length; i++) {
    const item = reordered[i];
    if (!item || item.position === i) continue;
    const newLockKey = `${BANNER_LOCK_PREFIX}${JSON.stringify({
      id: item.id,
      imageRef: item.imageRef,
      caption: item.caption,
      position: i,
    })}`;
    await supabaseAdmin.from("system_bootstrap_locks").delete().eq("lock_key", item.lockKey);
    const { error: insErr } = await supabaseAdmin.from("system_bootstrap_locks").insert({
      lock_key: newLockKey,
      completed_by: item.completedBy ?? admin.id,
      completed_at: item.createdAt,
    });
    if (insErr) throw new Error("Could not reorder banner images.");
  }

  return { ok: true };
}

export async function saveAdminBannerInterval(input: { intervalSeconds: number }) {
  const admin = await requireAppAdminUser();
  const seconds = Math.round(Number(input.intervalSeconds));
  if (!Number.isFinite(seconds) || seconds < 2 || seconds > 60) {
    throw new Error("Banner rotation interval must be between 2 and 60 seconds.");
  }

  const { data: lockRows, error: lockErr } = await supabaseAdmin
    .from("system_bootstrap_locks")
    .select("lock_key");

  if (lockErr) throw new Error(lockErr.message);

  for (const row of lockRows ?? []) {
    if (row.lock_key.startsWith(BANNER_INTERVAL_PREFIX)) {
      await supabaseAdmin.from("system_bootstrap_locks").delete().eq("lock_key", row.lock_key);
    }
  }

  const { error: insertErr } = await supabaseAdmin.from("system_bootstrap_locks").insert({
    lock_key: `${BANNER_INTERVAL_PREFIX}${seconds}`,
    completed_by: admin.id,
    completed_at: new Date().toISOString(),
  });

  if (insertErr) {
    throw new Error("Could not save banner rotation interval.");
  }

  return { ok: true, intervalSeconds: seconds };
}

function resolvePublicAppBaseUrl(): string | null {
  const resolved = getAppBaseUrl();
  if (resolved.startsWith("https://")) return resolved;
  try {
    const origin = getRequestHeader("origin")?.trim();
    if (origin && origin.startsWith("https://")) {
      return origin.replace(/\/+$/, "");
    }
  } catch {
    // No active HTTP request context
  }
  return null;
}

export async function syncAdminTelegramWebhook() {
  await requireAppAdminUser();
  if (!getTelegramBotToken()) {
    throw new Error("TELEGRAM_BOT_TOKEN is not configured on the server.");
  }
  const secretToken = process.env["TELEGRAM_WEBHOOK_SECRET"]?.trim();
  if (!secretToken) {
    throw new Error("TELEGRAM_WEBHOOK_SECRET is not configured on the server.");
  }
  const baseUrl = resolvePublicAppBaseUrl();
  if (!baseUrl) {
    throw new Error(
      "Could not determine an HTTPS site URL. Set APP_BASE_URL to your https:// Vercel URL.",
    );
  }
  const webhookUrl = `${baseUrl}/api/telegram/webhook`;
  await registerTelegramWebhook({ url: webhookUrl, secretToken });
  return { ok: true, webhookUrl };
}

export async function sendAdminTestTelegramMessage() {
  await requireAppAdminUser();
  const adminChatId = getTelegramAdminChatId();
  if (!adminChatId) {
    throw new Error("TELEGRAM_ADMIN_CHAT_ID is not configured on the server.");
  }
  await sendTelegramMessage({
    chatId: adminChatId,
    text: "✅ JAG Bot connection test succeeded! Admin notifications are working.",
  });
  return { ok: true };
}

async function applyMemberTemporaryPassword(params: {
  targetUserId: string;
  memberName: string;
  customPw?: string | undefined;
  subscriber: {
    telegram_chat_id: string;
    telegram_username: string | null;
    is_active: boolean;
    bot_blocked: boolean;
  } | null;
}) {
  const cleanCustom = params.customPw?.trim();
  const tempPassword =
    cleanCustom && cleanCustom.length >= 8
      ? cleanCustom
      : `JAG-${randomBytes(4).toString("hex")}-${randomBytes(2).toString("hex").toUpperCase()}`;

  const newHash = await hashPassword(tempPassword);
  const { error: updErr } = await supabaseAdmin
    .from("app_users")
    .update({ password_hash: newHash, must_change_password: true })
    .eq("id", params.targetUserId);

  if (updErr) {
    const code = (updErr as { code?: string }).code ?? "";
    const msg = updErr.message.toLowerCase();
    if (code === "42703" || code === "PGRST204" || msg.includes("must_change_password")) {
      const { error: fallbackErr } = await supabaseAdmin
        .from("app_users")
        .update({ password_hash: newHash })
        .eq("id", params.targetUserId);
      if (fallbackErr) {
        throw new Error("Failed to reset member password.");
      }
      await supabaseAdmin.from("system_bootstrap_locks").upsert(
        {
          lock_key: `${MUST_CHANGE_LOCK_PREFIX}${params.targetUserId}`,
          completed_by: params.targetUserId,
          completed_at: new Date().toISOString(),
        },
        { onConflict: "lock_key" },
      );
    } else {
      throw new Error("Failed to reset member password.");
    }
  }

  // Revoke existing sessions so the member signs in using the temporary password
  await supabaseAdmin.from("app_sessions").delete().eq("user_id", params.targetUserId);

  let deliveredViaTelegram = false;
  if (
    params.subscriber &&
    params.subscriber.is_active &&
    !params.subscriber.bot_blocked &&
    getTelegramBotToken()
  ) {
    try {
      const signInUrl = `${getAppBaseUrl()}/auth`;
      await sendTelegramMessage({
        chatId: params.subscriber.telegram_chat_id,
        text: [
          "🔐 JAG Temporary Password Reset",
          "",
          `Hello ${params.memberName},`,
          "An association administrator has reset your JAG website password.",
          "",
          `Temporary password: ${tempPassword}`,
          "",
          `Sign in at: ${signInUrl}`,
          "For your security, you will be required to change this password immediately after signing in.",
        ].join("\n"),
      });
      deliveredViaTelegram = true;
    } catch (tgErr) {
      console.error("Telegram password reset DM failed; returning one-time code to admin", tgErr);
      deliveredViaTelegram = false;
    }
  }

  return { tempPassword, deliveredViaTelegram };
}

export async function resetMemberPasswordViaTelegram(input: {
  targetUserId: string;
  temporaryPassword?: string | undefined;
}) {
  await requireAppAdminUser();

  const customPw = input.temporaryPassword?.trim();
  if (
    customPw !== undefined &&
    customPw.length > 0 &&
    (customPw.length < 4 || customPw.length > 128)
  ) {
    throw new Error("Temporary password must be between 4 and 128 characters.");
  }

  const [
    { data: account, error: accErr },
    { data: profile, error: profErr },
    { data: subscriber, error: subErr },
  ] = await Promise.all([
    supabaseAdmin.from("app_users").select("id").eq("id", input.targetUserId).maybeSingle(),
    supabaseAdmin
      .from("profiles")
      .select("id, full_name")
      .eq("id", input.targetUserId)
      .maybeSingle(),
    supabaseAdmin
      .from("telegram_subscribers")
      .select("id, telegram_chat_id, telegram_username, is_active, bot_blocked")
      .eq("profile_id", input.targetUserId)
      .maybeSingle(),
  ]);

  if (accErr || profErr || subErr) {
    throw new Error("Could not load member details.");
  }
  if (!account) {
    throw new Error("Member account not found.");
  }

  const memberName = profile?.full_name || "JAG Member";
  if (!profile) {
    await supabaseAdmin.from("profiles").insert({
      id: account.id,
      full_name: memberName,
    });
  }

  const { tempPassword, deliveredViaTelegram } = await applyMemberTemporaryPassword({
    targetUserId: input.targetUserId,
    memberName,
    customPw,
    subscriber: subscriber ?? null,
  });

  return {
    ok: true,
    memberName,
    telegramUsername: subscriber?.telegram_username ?? null,
    deliveredViaTelegram,
    temporaryPassword: tempPassword,
  };
}

export async function updateMemberAccountByAdmin(input: {
  targetUserId: string;
  fullName: string;
  phone?: string | null | undefined;
  university: string;
  department: string;
  academicYear: string;
  newPassword?: string | null | undefined;
}) {
  await requireAppAdminUser();

  const cleanName = input.fullName.trim();
  if (cleanName.length < 2 || cleanName.length > 80) {
    throw new Error("Full name must be between 2 and 80 characters.");
  }

  const cleanPassword = input.newPassword?.trim() ?? "";
  if (cleanPassword.length > 0 && (cleanPassword.length < 4 || cleanPassword.length > 128)) {
    throw new Error("Password must be between 4 and 128 characters.");
  }

  const cleanPhoneInput = input.phone?.trim() ?? "";
  let normalizedPhone: string | null = null;
  if (cleanPhoneInput.length > 0) {
    normalizedPhone = toE164(cleanPhoneInput);
    if (!/^\+[1-9]\d{7,14}$/.test(normalizedPhone)) {
      throw new Error("Enter a valid phone number.");
    }
  }

  const [
    { data: account, error: accErr },
    { data: profile, error: profErr },
    { data: subscriber, error: subErr },
  ] = await Promise.all([
    supabaseAdmin.from("app_users").select("id, phone").eq("id", input.targetUserId).maybeSingle(),
    supabaseAdmin.from("profiles").select("id").eq("id", input.targetUserId).maybeSingle(),
    supabaseAdmin
      .from("telegram_subscribers")
      .select("id, telegram_chat_id, telegram_username, is_active, bot_blocked")
      .eq("profile_id", input.targetUserId)
      .maybeSingle(),
  ]);

  if (accErr || profErr || subErr) {
    throw new Error("Could not load member details.");
  }
  if (!account) {
    throw new Error("Member account not found.");
  }

  if (normalizedPhone && normalizedPhone !== account.phone) {
    const { data: existingPhoneUser, error: phoneCheckErr } = await supabaseAdmin
      .from("app_users")
      .select("id")
      .eq("phone", normalizedPhone)
      .neq("id", input.targetUserId)
      .maybeSingle();

    if (phoneCheckErr) {
      throw new Error("Could not verify phone number availability.");
    }
    if (existingPhoneUser) {
      throw new Error("This phone number is already used by another account.");
    }

    const { error: phoneUpdErr } = await supabaseAdmin
      .from("app_users")
      .update({ phone: normalizedPhone })
      .eq("id", input.targetUserId);
    if (phoneUpdErr) {
      throw new Error("Could not update member phone number.");
    }
  }

  const profilePayload = {
    full_name: cleanName,
    university: input.university.trim() || null,
    department: input.department.trim() || null,
    academic_year: input.academicYear.trim() || null,
  };

  if (profile) {
    const { error: updProfErr } = await supabaseAdmin
      .from("profiles")
      .update(profilePayload)
      .eq("id", input.targetUserId);
    if (updProfErr) throw new Error("Could not update member profile.");
  } else {
    const { error: insProfErr } = await supabaseAdmin
      .from("profiles")
      .insert({ id: input.targetUserId, ...profilePayload });
    if (insProfErr) throw new Error("Could not create member profile.");
  }

  if (cleanPassword.length >= 8) {
    const { tempPassword, deliveredViaTelegram } = await applyMemberTemporaryPassword({
      targetUserId: input.targetUserId,
      memberName: cleanName,
      customPw: cleanPassword,
      subscriber: subscriber ?? null,
    });
    return {
      ok: true,
      passwordChanged: true,
      deliveredViaTelegram,
      temporaryPassword: tempPassword,
    };
  }

  return {
    ok: true,
    passwordChanged: false,
    deliveredViaTelegram: false,
    temporaryPassword: null,
  };
}

export async function deleteMemberAccountByAdmin(input: { targetUserId: string }) {
  const currentAdmin = await requireAppAdminUser();

  if (input.targetUserId === currentAdmin.id) {
    throw new Error("You cannot delete your own administrator account.");
  }

  const [{ data: account }, { data: profile }, { data: adminRoles }] = await Promise.all([
    supabaseAdmin.from("app_users").select("id").eq("id", input.targetUserId).maybeSingle(),
    supabaseAdmin
      .from("profiles")
      .select("id, full_name, avatar_url")
      .eq("id", input.targetUserId)
      .maybeSingle(),
    supabaseAdmin.from("user_roles").select("user_id").eq("role", "admin"),
  ]);

  if (!account && !profile) {
    throw new Error("Member account not found.");
  }

  const adminIds = new Set((adminRoles ?? []).map((r) => r.user_id));
  if (adminIds.has(input.targetUserId) && adminIds.size <= 1) {
    throw new Error("Cannot delete the only administrator account.");
  }

  const now = new Date().toISOString();

  // Best-effort cleanup of stored media owned by the target user
  try {
    const { data: mediaRows } = await supabaseAdmin
      .from("post_media")
      .select("path")
      .eq("owner_id", input.targetUserId);
    const pathsByBucket = new Map<string, string[]>();
    const addStoredPath = (rawPath: string | null | undefined) => {
      if (!rawPath) return;
      const [bucket, ...parts] = rawPath.split("/");
      if (
        (bucket === "avatars" || bucket === "post-images" || bucket === "post-audio") &&
        parts.length >= 2 &&
        parts[0] === input.targetUserId
      ) {
        const list = pathsByBucket.get(bucket) ?? [];
        list.push(parts.join("/"));
        pathsByBucket.set(bucket, list);
      }
    };
    for (const row of mediaRows ?? []) {
      addStoredPath(row.path);
    }
    addStoredPath(profile?.avatar_url);
    for (const [bucket, paths] of pathsByBucket.entries()) {
      if (paths.length > 0) {
        await supabaseAdmin.storage
          .from(bucket as "avatars" | "post-images" | "post-audio")
          .remove(paths);
      }
    }
  } catch (mediaErr) {
    console.error("Best-effort media cleanup during user deletion failed", mediaErr);
  }

  await Promise.all([
    supabaseAdmin.from("app_sessions").delete().eq("user_id", input.targetUserId),
    supabaseAdmin
      .from("telegram_subscribers")
      .update({ profile_id: null, updated_at: now })
      .eq("profile_id", input.targetUserId),
    supabaseAdmin
      .from("payment_declarations")
      .update({ profile_id: null })
      .eq("profile_id", input.targetUserId),
    supabaseAdmin
      .from("payment_declarations")
      .update({ verified_by: null })
      .eq("verified_by", input.targetUserId),
    supabaseAdmin
      .from("payment_verification_logs")
      .update({ actor_profile_id: null })
      .eq("actor_profile_id", input.targetUserId),
    supabaseAdmin
      .from("semesters")
      .update({ created_by: null })
      .eq("created_by", input.targetUserId),
    supabaseAdmin
      .from("system_bootstrap_locks")
      .delete()
      .eq("lock_key", `${MUST_CHANGE_LOCK_PREFIX}${input.targetUserId}`),
    supabaseAdmin
      .from("system_bootstrap_locks")
      .update({ completed_by: null })
      .eq("completed_by", input.targetUserId),
    supabaseAdmin.from("telegram_link_tokens").delete().eq("profile_id", input.targetUserId),
  ]);

  await Promise.all([
    supabaseAdmin.from("likes").delete().eq("user_id", input.targetUserId),
    supabaseAdmin.from("bookmarks").delete().eq("user_id", input.targetUserId),
    supabaseAdmin.from("follows").delete().eq("follower_id", input.targetUserId),
    supabaseAdmin.from("follows").delete().eq("following_id", input.targetUserId),
    supabaseAdmin.from("notifications").delete().eq("user_id", input.targetUserId),
    supabaseAdmin.from("notifications").delete().eq("actor_id", input.targetUserId),
    supabaseAdmin.from("comments").delete().eq("author_id", input.targetUserId),
  ]);

  await supabaseAdmin.from("posts").delete().eq("author_id", input.targetUserId);
  await supabaseAdmin.from("user_roles").delete().eq("user_id", input.targetUserId);

  if (profile) {
    const { error: delProfileErr } = await supabaseAdmin
      .from("profiles")
      .delete()
      .eq("id", input.targetUserId);
    if (delProfileErr) {
      throw new Error("Could not delete member profile.");
    }
  }

  if (account) {
    const { error: delAccountErr } = await supabaseAdmin
      .from("app_users")
      .delete()
      .eq("id", input.targetUserId);
    if (delAccountErr) {
      throw new Error("Could not delete member account.");
    }
  }

  return {
    ok: true,
    deletedUserId: input.targetUserId,
    deletedName: profile?.full_name || "JAG Member",
  };
}

export async function setMemberAdminRoleByAdmin(input: {
  targetUserId: string;
  makeAdmin: boolean;
}) {
  const currentAdmin = await requireAppAdminUser();

  if (!input.makeAdmin && input.targetUserId === currentAdmin.id) {
    throw new Error(
      "You cannot change your own administrator role. Another administrator can change it.",
    );
  }

  const [
    { data: account, error: accErr },
    { data: profile, error: profErr },
    { data: targetRoles, error: targetRolesErr },
    { data: adminRoles, error: adminRolesErr },
  ] = await Promise.all([
    supabaseAdmin.from("app_users").select("id").eq("id", input.targetUserId).maybeSingle(),
    supabaseAdmin
      .from("profiles")
      .select("id, full_name")
      .eq("id", input.targetUserId)
      .maybeSingle(),
    supabaseAdmin.from("user_roles").select("id, role").eq("user_id", input.targetUserId),
    supabaseAdmin.from("user_roles").select("user_id").eq("role", "admin"),
  ]);

  if (accErr || profErr || targetRolesErr || adminRolesErr) {
    throw new Error("Could not load member role details.");
  }
  if (!account && !profile) {
    throw new Error("Member account not found.");
  }

  const memberName = profile?.full_name || "JAG Member";
  const existingTargetRoles = targetRoles ?? [];
  const hasAdminRole = existingTargetRoles.some((r) => r.role === "admin");
  const hasUserRole = existingTargetRoles.some((r) => r.role === "user");

  if (input.makeAdmin) {
    if (!hasAdminRole) {
      const { error: insErr } = await supabaseAdmin.from("user_roles").insert({
        user_id: input.targetUserId,
        role: "admin",
      });
      if (insErr) {
        throw new Error("Could not assign administrator role.");
      }
    }
    return {
      ok: true,
      targetUserId: input.targetUserId,
      isAdmin: true,
      memberName,
    };
  }

  const adminIds = new Set((adminRoles ?? []).map((r) => r.user_id));
  if (adminIds.has(input.targetUserId) && adminIds.size <= 1) {
    throw new Error(
      "Cannot change the only administrator to member. Add another administrator first.",
    );
  }

  if (hasAdminRole) {
    const { error: delErr } = await supabaseAdmin
      .from("user_roles")
      .delete()
      .eq("user_id", input.targetUserId)
      .eq("role", "admin");
    if (delErr) {
      throw new Error("Could not remove administrator role.");
    }
  }

  if (!hasUserRole) {
    const { error: insUserErr } = await supabaseAdmin.from("user_roles").insert({
      user_id: input.targetUserId,
      role: "user",
    });
    if (insUserErr) {
      throw new Error("Could not restore regular member role.");
    }
  }

  return {
    ok: true,
    targetUserId: input.targetUserId,
    isAdmin: false,
    memberName,
  };
}

export async function triggerAdminRemindersNow(bypassFrequencyCheck = false) {
  await requireAppAdminUser();
  return runSemesterFeeReminders({ bypassFrequencyCheck });
}

export async function triggerAdminOutboxNow() {
  await requireAppAdminUser();
  return processPendingOutboxJobs(10);
}

export async function getMyTelegramOverview() {
  const user = await requireAppSessionUser();
  const { data: subscriber } = await supabaseAdmin
    .from("telegram_subscribers")
    .select("*")
    .eq("profile_id", user.id)
    .maybeSingle();

  const activeSemester = await findActiveSemester();
  let paymentStatus: "UNPAID" | "PENDING_VERIFICATION" | "PAID" | "REJECTED" = "UNPAID";
  let verificationNote: string | null = null;
  let declaredAt: string | null = null;

  if (subscriber && activeSemester) {
    const { data: declaration } = await supabaseAdmin
      .from("payment_declarations")
      .select("status, verification_note, declared_at")
      .eq("semester_id", activeSemester.id)
      .eq("subscriber_id", subscriber.id)
      .maybeSingle();
    if (declaration) {
      paymentStatus = declaration.status;
      verificationNote = declaration.verification_note;
      declaredAt = declaration.declared_at;
    }
  }

  const botUsername = await getTelegramBotUsername();

  return {
    linked: !!subscriber,
    subscriber: subscriber
      ? {
          telegramUsername: subscriber.telegram_username,
          firstName: subscriber.first_name,
          isActive: subscriber.is_active,
          botBlocked: subscriber.bot_blocked,
        }
      : null,
    activeSemester: activeSemester
      ? {
          id: activeSemester.id,
          name: activeSemester.name,
          startDate: activeSemester.start_date,
          endDate: activeSemester.end_date,
          contributionAmountEtb: Number(activeSemester.contribution_amount_etb),
        }
      : null,
    paymentStatus,
    verificationNote,
    declaredAt,
    botUsername,
  };
}

export async function createMyTelegramLinkToken() {
  const user = await requireAppSessionUser();

  // Ensure a profiles row exists for this user before referencing profiles(id)
  const { data: existingProfile } = await supabaseAdmin
    .from("profiles")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  if (!existingProfile) {
    await supabaseAdmin.from("profiles").insert({
      id: user.id,
      full_name: user.full_name || "JAG Member",
    });
  }

  // Invalidate any previous unused link tokens for this user so only the newest link works
  await supabaseAdmin
    .from("telegram_link_tokens")
    .delete()
    .eq("profile_id", user.id)
    .is("used_at", null);

  const rawToken = `jag_${randomBytes(12).toString("hex")}`;
  const tokenHash = hashTelegramToken(rawToken);
  const expiresAt = new Date(Date.now() + 10 * 60_000).toISOString();

  const { error } = await supabaseAdmin.from("telegram_link_tokens").insert({
    token_hash: tokenHash,
    profile_id: user.id,
    expires_at: expiresAt,
  });

  if (error) {
    console.error("createMyTelegramLinkToken insert failed", {
      code: (error as { code?: string }).code,
      message: error.message,
    });
    if (isMissingRelationError(error)) {
      throw new Error(
        "Telegram database tables are missing. Run migrations 0006 and 0007 in your Supabase SQL Editor.",
      );
    }
    throw new Error("Could not generate a Telegram connection link.");
  }

  const botUsername = await getTelegramBotUsername();
  return {
    token: rawToken,
    expiresAt,
    botUsername,
    deepLinkUrl: botUsername ? `https://t.me/${botUsername}?start=link_${rawToken}` : null,
  };
}

export async function unlinkMyTelegram() {
  const user = await requireAppSessionUser();
  const { error } = await supabaseAdmin
    .from("telegram_subscribers")
    .update({ profile_id: null, updated_at: new Date().toISOString() })
    .eq("profile_id", user.id);

  if (error) throw new Error("Failed to unlink Telegram account.");
  return { ok: true };
}
