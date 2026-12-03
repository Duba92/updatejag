import { createHash, randomBytes } from "node:crypto";
import { getRequestHeader } from "@tanstack/react-start/server";
import { getAppSessionUser, requireAppSessionUser } from "@backend/app-auth.server";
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
  paymentInstructions: string;
  paymentAccountInfo: string;
  reminderFrequencyHours: number;
  remindersEnabled: boolean;
}) {
  const admin = await requireAppAdminUser();

  if (input.endDate < input.startDate) {
    throw new Error("Semester end date must be on or after the start date.");
  }

  const now = new Date().toISOString();
  const payload = {
    name: input.name.trim(),
    start_date: input.startDate,
    end_date: input.endDate,
    contribution_amount_etb: Number(input.contributionAmountEtb),
    payment_instructions: input.paymentInstructions.trim(),
    payment_account_info: input.paymentAccountInfo.trim(),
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
  await requireAppAdminUser();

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
    supabaseAdmin.from("profiles").select("id, full_name, university, department"),
    supabaseAdmin.from("posts").select("id, title, status"),
  ]);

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
        const st = activeDeclBySub.get(sub.id) ?? "UNPAID";
        return st === "UNPAID" || st === "REJECTED";
      })
    : [];

  const [botUsername, webhookInfo] = await Promise.all([
    getTelegramBotUsername(),
    getTelegramWebhookInfo(),
  ]);
  const expectedBaseUrl = resolvePublicAppBaseUrl();
  const expectedWebhookUrl = expectedBaseUrl ? `${expectedBaseUrl}/api/telegram/webhook` : null;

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
    subscribers: enrichedSubscribers,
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

function resolvePublicAppBaseUrl(): string | null {
  const envUrl = process.env["APP_BASE_URL"]?.trim();
  if (envUrl && envUrl.startsWith("https://")) {
    return envUrl.replace(/\/+$/, "");
  }
  try {
    const origin = getRequestHeader("origin")?.trim();
    if (origin && origin.startsWith("https://")) {
      return origin.replace(/\/+$/, "");
    }
    const host = (getRequestHeader("x-forwarded-host") ?? getRequestHeader("host"))?.trim();
    const proto = (getRequestHeader("x-forwarded-proto") ?? "https").split(",")[0]?.trim();
    if (host && proto === "https") {
      return `https://${host.replace(/\/+$/, "")}`;
    }
  } catch {
    // No active HTTP request context (e.g. unit tests)
  }
  const fallback = getAppBaseUrl();
  return fallback.startsWith("https://") ? fallback : null;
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

  const rawToken = `jag_${randomBytes(12).toString("hex")}`;
  const tokenHash = hashTelegramToken(rawToken);
  const expiresAt = new Date(Date.now() + 15 * 60_000).toISOString();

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
    throw new Error("Could not generate a Telegram link code.");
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
