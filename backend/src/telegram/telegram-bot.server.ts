import { createHash } from "node:crypto";
import { isGraduatedAcademicYear } from "@/lib/constants";
import { supabaseAdmin } from "@backend/integrations/supabase/client.server";
import { constantTimeSecretEquals } from "@backend/telegram/secret-verify.server";
import {
  answerTelegramCallbackQuery,
  getAppBaseUrl,
  getTelegramAdminChatId,
  isTelegramBotEnabled,
  sendTelegramMessage,
} from "@backend/telegram/telegram-api.server";
import {
  findActiveSemester,
  getAddisAbabaTodayDate,
} from "@backend/telegram/telegram-scheduler.server";

export type TelegramUser = {
  id: number;
  is_bot?: boolean;
  first_name?: string;
  last_name?: string;
  username?: string;
};

export type TelegramChat = {
  id: number;
  type: string;
};

export type TelegramUpdate = {
  update_id: number;
  message?: {
    message_id: number;
    from?: TelegramUser;
    chat: TelegramChat;
    text?: string;
    date?: number;
  };
  callback_query?: {
    id: string;
    from: TelegramUser;
    message?: {
      message_id: number;
      chat: TelegramChat;
    };
    data?: string;
  };
  my_chat_member?: {
    chat: TelegramChat;
    from: TelegramUser;
    new_chat_member?: {
      status?: string;
    };
  };
};

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const TELEGRAM_CONNECTED_WELCOME_MESSAGE = [
  "👋 Welcome to JAG!",
  "",
  "Your Telegram account has been successfully connected to your JAG account.",
  "",
  "You will now receive important JAG notifications directly on Telegram.",
  "",
  "Thank you for joining JAG Students Association!",
].join("\n");

export function hashTelegramToken(rawToken: string): string {
  return createHash("sha256").update(rawToken).digest("base64");
}

export function verifyTelegramWebhookSecret(request: Request): boolean {
  const expected = process.env["TELEGRAM_WEBHOOK_SECRET"];
  const provided = request.headers.get("x-telegram-bot-api-secret-token") ?? undefined;
  return constantTimeSecretEquals(expected, provided);
}

async function consumeWebhookRateLimit(telegramUserId: string): Promise<boolean> {
  const keyHash = createHash("sha256").update(`tg_webhook:${telegramUserId}`).digest("base64");
  const { data, error } = await supabaseAdmin.rpc("consume_app_auth_attempt", {
    _key_hash: keyHash,
    _limit: 30,
    _window_seconds: 60,
  });
  if (error) {
    console.error("Telegram webhook rate limit check failed", error.message);
    return true;
  }
  return Boolean(data);
}

async function recordWebhookEventOnce(
  updateId: number,
  eventType: string,
  telegramUserId: string | null,
): Promise<boolean> {
  const { error } = await supabaseAdmin.from("telegram_webhook_events").insert({
    update_id: String(updateId),
    event_type: eventType,
    telegram_user_id: telegramUserId,
  });

  if (error) {
    if (
      (error as { code?: string }).code === "23505" ||
      error.message.toLowerCase().includes("duplicate")
    ) {
      return false;
    }
    throw new Error(`Failed to record webhook event: ${error.message}`);
  }
  return true;
}

async function upsertTelegramSubscriber(
  user: TelegramUser,
  chatId: string,
  opts?: { reactivate?: boolean },
) {
  const telegramUserId = String(user.id);
  const now = new Date().toISOString();

  const { data: existing, error: selectError } = await supabaseAdmin
    .from("telegram_subscribers")
    .select("*")
    .eq("telegram_user_id", telegramUserId)
    .maybeSingle();

  if (selectError) throw new Error(selectError.message);

  if (existing) {
    const { data: updated, error: updateError } = await supabaseAdmin
      .from("telegram_subscribers")
      .update({
        telegram_chat_id: chatId,
        telegram_username: user.username ?? null,
        first_name: user.first_name ?? null,
        last_name: user.last_name ?? null,
        last_interaction_at: now,
        updated_at: now,
        ...(opts?.reactivate ? { is_active: true, bot_blocked: false } : {}),
      })
      .eq("id", existing.id)
      .select("*")
      .single();

    if (updateError || !updated)
      throw new Error(updateError?.message ?? "Failed to update subscriber.");
    return updated;
  }

  const { data: inserted, error: insertError } = await supabaseAdmin
    .from("telegram_subscribers")
    .insert({
      telegram_user_id: telegramUserId,
      telegram_chat_id: chatId,
      telegram_username: user.username ?? null,
      first_name: user.first_name ?? null,
      last_name: user.last_name ?? null,
      is_active: true,
      bot_blocked: false,
      last_interaction_at: now,
      updated_at: now,
    })
    .select("*")
    .single();

  if (insertError || !inserted)
    throw new Error(insertError?.message ?? "Failed to register subscriber.");
  return inserted;
}

async function linkSubscriberWithToken(
  subscriberId: string,
  rawToken: string,
): Promise<{
  ok: boolean;
  message: string;
}> {
  const trimmed = rawToken.trim();
  if (!trimmed || trimmed.length < 12 || trimmed.length > 128) {
    return {
      ok: false,
      message:
        "This connection link is invalid. Please open your JAG Settings page and tap Connect Telegram to try again.",
    };
  }

  const tokenHash = hashTelegramToken(trimmed);
  const { data: tokenRow, error: tokenErr } = await supabaseAdmin
    .from("telegram_link_tokens")
    .select("*")
    .eq("token_hash", tokenHash)
    .maybeSingle();

  if (tokenErr) throw new Error(tokenErr.message);

  if (!tokenRow || tokenRow.used_at || Date.parse(tokenRow.expires_at) <= Date.now()) {
    return {
      ok: false,
      message:
        "This connection link is invalid or has expired. Please return to your JAG Settings page and tap Connect Telegram to get a fresh link.",
    };
  }

  // Prevent one Telegram account from being linked to multiple unauthorized JAG accounts
  const { data: currentSub, error: currentSubErr } = await supabaseAdmin
    .from("telegram_subscribers")
    .select("id, profile_id")
    .eq("id", subscriberId)
    .maybeSingle();

  if (currentSubErr) throw new Error(currentSubErr.message);

  if (currentSub?.profile_id && currentSub.profile_id !== tokenRow.profile_id) {
    return {
      ok: false,
      message:
        "This Telegram account is already connected to another JAG account. Please disconnect it from that account in Settings first.",
    };
  }

  // Atomically consume the single-use token before applying the link
  const now = new Date().toISOString();
  const { data: claimedToken, error: claimErr } = await supabaseAdmin
    .from("telegram_link_tokens")
    .update({ used_at: now })
    .eq("token_hash", tokenHash)
    .is("used_at", null)
    .select("token_hash")
    .maybeSingle();

  if (claimErr) throw new Error(claimErr.message);
  if (!claimedToken) {
    return {
      ok: false,
      message:
        "This connection link has already been used. Please return to your JAG Settings page and tap Connect Telegram if you need to reconnect.",
    };
  }

  // Allow the same JAG member to reconnect using a different Telegram chat
  const { data: previousLinked } = await supabaseAdmin
    .from("telegram_subscribers")
    .select("id")
    .eq("profile_id", tokenRow.profile_id)
    .neq("id", subscriberId)
    .maybeSingle();

  if (previousLinked) {
    await supabaseAdmin
      .from("telegram_subscribers")
      .update({ profile_id: null, updated_at: now })
      .eq("id", previousLinked.id);
  }

  const { error: subErr } = await supabaseAdmin
    .from("telegram_subscribers")
    .update({ profile_id: tokenRow.profile_id, updated_at: now })
    .eq("id", subscriberId);

  if (subErr) {
    await supabaseAdmin
      .from("telegram_link_tokens")
      .update({ used_at: null })
      .eq("token_hash", tokenHash);
    throw new Error(subErr.message);
  }

  return {
    ok: true,
    message: TELEGRAM_CONNECTED_WELCOME_MESSAGE,
  };
}

function formatSubscriberDisplayName(
  sub: {
    first_name: string | null;
    last_name: string | null;
    telegram_username: string | null;
    telegram_user_id: string;
  },
  profileName?: string | null,
): string {
  const tgName = [sub.first_name, sub.last_name].filter(Boolean).join(" ").trim();
  const base = profileName || tgName || "JAG Member";
  const handle = sub.telegram_username ? `@${sub.telegram_username}` : `ID ${sub.telegram_user_id}`;
  return `${base} (${handle})`;
}

async function handleStatusCommand(subscriberId: string, chatId: string) {
  const semester = await findActiveSemester();
  if (!semester) {
    await sendTelegramMessage({
      chatId,
      text: "ℹ️ There is currently no active JAG contribution semester configured. You will automatically receive updates when a semester starts.",
    });
    return;
  }

  const [{ data: declaration }, { data: subRow }] = await Promise.all([
    supabaseAdmin
      .from("payment_declarations")
      .select("*")
      .eq("semester_id", semester.id)
      .eq("subscriber_id", subscriberId)
      .maybeSingle(),
    supabaseAdmin
      .from("telegram_subscribers")
      .select("profile_id")
      .eq("id", subscriberId)
      .maybeSingle(),
  ]);

  let isGraduated = false;
  if (subRow?.profile_id) {
    const { data: prof } = await supabaseAdmin
      .from("profiles")
      .select("academic_year")
      .eq("id", subRow.profile_id)
      .maybeSingle();
    isGraduated = isGraduatedAcademicYear(prof?.academic_year);
  }

  const status = declaration?.status ?? "UNPAID";
  if (isGraduated && status !== "PAID" && status !== "PENDING_VERIFICATION") {
    await sendTelegramMessage({
      chatId,
      text: [
        `🎓 Status — ${semester.name}`,
        "",
        "Academic year: Graduated",
        "You are excluded from mandatory semester payment reminders.",
        "If you still wish to support JAG voluntarily, you can use the Donate button on the website.",
      ].join("\n"),
    });
    return;
  }

  const statusLabels: Record<string, string> = {
    UNPAID: "UNPAID — No payment declaration submitted yet",
    PENDING_VERIFICATION: "PENDING_VERIFICATION — Waiting for administrator verification",
    PAID: "PAID — Verified by association administrator",
    REJECTED: "REJECTED — Previous declaration was not verified",
  };

  const lines = [
    `📊 Contribution Status — ${semester.name}`,
    "",
    `Period: ${semester.start_date} to ${semester.end_date}`,
    `Amount: ${Number(semester.contribution_amount_etb)} ETB`,
    `Status: ${statusLabels[status] ?? status}`,
  ];

  if (declaration?.verification_note) {
    lines.push(`Note: ${declaration.verification_note}`);
  }

  if (status === "UNPAID" || status === "REJECTED") {
    const cleanInstructions = semester.payment_instructions.trim();
    const acctInfo = semester.payment_account_info.trim();
    if (cleanInstructions || acctInfo) {
      lines.push("", "Payment information:");
      if (cleanInstructions) lines.push(cleanInstructions);
      if (acctInfo) lines.push(`Account: ${acctInfo}`);
    }
  }

  await sendTelegramMessage({
    chatId,
    text: lines.join("\n"),
    ...(status === "UNPAID" || status === "REJECTED"
      ? {
          replyMarkup: {
            inline_keyboard: [[{ text: "💰 I Paid", callback_data: `i_paid:${semester.id}` }]],
          },
        }
      : {}),
  });
}

async function handleIPaidCallback(
  callbackQueryId: string,
  user: TelegramUser,
  chatId: string,
  semesterId: string,
) {
  if (!UUID_REGEX.test(semesterId)) {
    await answerTelegramCallbackQuery({
      callbackQueryId,
      text: "Invalid semester reference.",
      showAlert: true,
    });
    return;
  }

  const subscriber = await upsertTelegramSubscriber(user, chatId, { reactivate: true });

  const { data: semester, error: semErr } = await supabaseAdmin
    .from("semesters")
    .select("*")
    .eq("id", semesterId)
    .maybeSingle();

  if (semErr) throw new Error(semErr.message);

  if (!semester) {
    await answerTelegramCallbackQuery({
      callbackQueryId,
      text: "This semester could not be found.",
      showAlert: true,
    });
    return;
  }

  const today = getAddisAbabaTodayDate();
  if (today < semester.start_date || today > semester.end_date) {
    await answerTelegramCallbackQuery({
      callbackQueryId,
      text: `Declarations for ${semester.name} are only accepted between ${semester.start_date} and ${semester.end_date}.`,
      showAlert: true,
    });
    return;
  }

  const { data: existing, error: declErr } = await supabaseAdmin
    .from("payment_declarations")
    .select("*")
    .eq("semester_id", semester.id)
    .eq("subscriber_id", subscriber.id)
    .maybeSingle();

  if (declErr) throw new Error(declErr.message);

  if (existing?.status === "PAID") {
    await answerTelegramCallbackQuery({
      callbackQueryId,
      text: "Your contribution for this semester is already marked as PAID.",
      showAlert: true,
    });
    return;
  }

  if (existing?.status === "PENDING_VERIFICATION") {
    await answerTelegramCallbackQuery({
      callbackQueryId,
      text: "Your payment declaration is already submitted and pending admin verification.",
      showAlert: true,
    });
    return;
  }

  const now = new Date().toISOString();
  let declarationId: string;
  const previousStatus = existing?.status ?? "UNPAID";

  if (existing) {
    const { data: updated, error: updErr } = await supabaseAdmin
      .from("payment_declarations")
      .update({
        status: "PENDING_VERIFICATION",
        amount_etb: Number(semester.contribution_amount_etb),
        profile_id: subscriber.profile_id,
        declared_at: now,
        verified_at: null,
        verified_by: null,
        verification_note: null,
        updated_at: now,
      })
      .eq("id", existing.id)
      .select("id")
      .single();
    if (updErr || !updated)
      throw new Error(updErr?.message ?? "Failed to update payment declaration.");
    declarationId = updated.id;
  } else {
    const { data: inserted, error: insErr } = await supabaseAdmin
      .from("payment_declarations")
      .insert({
        semester_id: semester.id,
        subscriber_id: subscriber.id,
        profile_id: subscriber.profile_id,
        status: "PENDING_VERIFICATION",
        amount_etb: Number(semester.contribution_amount_etb),
        declared_at: now,
        updated_at: now,
      })
      .select("id")
      .single();

    if (insErr) {
      if ((insErr as { code?: string }).code === "23505") {
        await answerTelegramCallbackQuery({
          callbackQueryId,
          text: "Your payment declaration was already recorded.",
          showAlert: true,
        });
        return;
      }
      throw new Error(insErr.message);
    }
    declarationId = inserted.id;
  }

  await supabaseAdmin.from("payment_verification_logs").insert({
    declaration_id: declarationId,
    semester_id: semester.id,
    subscriber_id: subscriber.id,
    actor_profile_id: subscriber.profile_id,
    previous_status: previousStatus,
    new_status: "PENDING_VERIFICATION",
    note: "Submitted by member via Telegram button",
  });

  await answerTelegramCallbackQuery({
    callbackQueryId,
    text: "Payment declaration submitted! An admin will verify it soon.",
  });

  await sendTelegramMessage({
    chatId,
    text: [
      `✅ Payment Declaration Submitted`,
      "",
      `Semester: ${semester.name}`,
      `Amount: ${Number(semester.contribution_amount_etb)} ETB`,
      `Status: PENDING_VERIFICATION`,
      "",
      "The JAG association administrator has been notified and will verify your contribution shortly.",
    ].join("\n"),
  });

  const adminChatId = getTelegramAdminChatId();
  if (adminChatId) {
    let profileName: string | null = null;
    if (subscriber.profile_id) {
      const { data: prof } = await supabaseAdmin
        .from("profiles")
        .select("full_name")
        .eq("id", subscriber.profile_id)
        .maybeSingle();
      profileName = prof?.full_name ?? null;
    }

    const memberDisplay = formatSubscriberDisplayName(subscriber, profileName);
    const adminUrl = `${getAppBaseUrl()}/admin`;

    try {
      await sendTelegramMessage({
        chatId: adminChatId,
        text: [
          "🔔 New JAG Payment Declaration",
          "",
          `Member: ${memberDisplay}`,
          `Semester: ${semester.name}`,
          `Amount: ${Number(semester.contribution_amount_etb)} ETB`,
          `Status: PENDING_VERIFICATION`,
          `Declared at: ${now}`,
          "",
          `Verify in Admin Dashboard:`,
          adminUrl,
        ].join("\n"),
      });
    } catch (adminErr) {
      console.error("Failed to notify Telegram admin chat", adminErr);
    }
  }
}

export async function handleTelegramWebhookUpdate(update: TelegramUpdate): Promise<{
  ok: boolean;
  deduplicated?: boolean;
  rateLimited?: boolean;
}> {
  if (!isTelegramBotEnabled()) {
    return { ok: true };
  }

  if (update.my_chat_member) {
    const user = update.my_chat_member.from;
    const status = update.my_chat_member.new_chat_member?.status;
    const isNew = await recordWebhookEventOnce(update.update_id, "my_chat_member", String(user.id));
    if (!isNew) return { ok: true, deduplicated: true };

    if (status === "kicked" || status === "left") {
      await supabaseAdmin
        .from("telegram_subscribers")
        .update({
          bot_blocked: status === "kicked",
          is_active: false,
          updated_at: new Date().toISOString(),
        })
        .eq("telegram_user_id", String(user.id));
    } else if (status === "member") {
      await upsertTelegramSubscriber(user, String(update.my_chat_member.chat.id), {
        reactivate: true,
      });
    }
    return { ok: true };
  }

  if (update.callback_query) {
    const cq = update.callback_query;
    const tgUserId = String(cq.from.id);
    const allowed = await consumeWebhookRateLimit(tgUserId);
    if (!allowed) return { ok: false, rateLimited: true };

    const isNew = await recordWebhookEventOnce(update.update_id, "callback_query", tgUserId);
    if (!isNew) return { ok: true, deduplicated: true };

    const data = cq.data ?? "";
    const chatId = String(cq.message?.chat.id ?? cq.from.id);
    if (data.startsWith("i_paid:")) {
      const semesterId = data.slice("i_paid:".length);
      await handleIPaidCallback(cq.id, cq.from, chatId, semesterId);
    } else {
      await answerTelegramCallbackQuery({ callbackQueryId: cq.id });
    }
    return { ok: true };
  }

  if (update.message?.from) {
    const msg = update.message;
    const from = msg.from!;
    if (from.is_bot) return { ok: true };

    const tgUserId = String(from.id);
    const allowed = await consumeWebhookRateLimit(tgUserId);
    if (!allowed) return { ok: false, rateLimited: true };

    const isNew = await recordWebhookEventOnce(update.update_id, "message", tgUserId);
    if (!isNew) return { ok: true, deduplicated: true };

    const chatId = String(msg.chat.id);
    const rawText = (msg.text ?? "").trim();
    const parts = rawText.split(/\s+/);
    const command = (parts[0] ?? "").split("@")[0]?.toLowerCase() ?? "";
    const arg = parts.slice(1).join(" ").trim();

    if (command === "/start") {
      const subscriber = await upsertTelegramSubscriber(from, chatId, { reactivate: true });
      if (arg.startsWith("link_")) {
        const token = arg.slice("link_".length);
        const linked = await linkSubscriberWithToken(subscriber.id, token);
        await sendTelegramMessage({
          chatId,
          text: linked.message,
        });
        return { ok: true };
      }

      const greetingName = from.first_name || "JAG member";
      await sendTelegramMessage({
        chatId,
        text: [
          `👋 Welcome to JAG Students Association Bot, ${greetingName}!`,
          "",
          "You are now registered to receive:",
          "• Automatic updates when new stories & announcements are published on JAG",
          "• Semester association contribution reminders",
          "",
          "Available commands:",
          "/status — Check your current semester contribution status",
          "/link <code or token> — Connect this Telegram chat to your JAG website profile",
          "/stop — Pause Telegram notifications",
          "/help — Show help",
        ].join("\n"),
      });
      return { ok: true };
    }

    const subscriber = await upsertTelegramSubscriber(from, chatId);

    if (command === "/link") {
      if (!arg) {
        await sendTelegramMessage({
          chatId,
          text: `To connect your JAG account in one click, open Settings on ${getAppBaseUrl()}/settings and tap Connect Telegram.`,
        });
        return { ok: true };
      }
      const cleanToken = arg.startsWith("link_") ? arg.slice("link_".length) : arg;
      const result = await linkSubscriberWithToken(subscriber.id, cleanToken);
      await sendTelegramMessage({ chatId, text: result.message });
      return { ok: true };
    }

    if (command === "/status") {
      await handleStatusCommand(subscriber.id, chatId);
      return { ok: true };
    }

    if (command === "/stop") {
      await supabaseAdmin
        .from("telegram_subscribers")
        .update({ is_active: false, updated_at: new Date().toISOString() })
        .eq("id", subscriber.id);
      await sendTelegramMessage({
        chatId,
        text: "🔕 Telegram notifications from JAG are now paused. Send /start anytime if you would like to resume.",
      });
      return { ok: true };
    }

    await sendTelegramMessage({
      chatId,
      text: [
        "ℹ️ JAG Students Association Bot Commands:",
        "/start — Register or resume notifications",
        "/status — View current semester contribution status",
        "/link <code> — Link your JAG website account",
        "/stop — Pause notifications",
        "/help — Show this message",
      ].join("\n"),
    });
    return { ok: true };
  }

  await recordWebhookEventOnce(update.update_id, "other", null);
  return { ok: true };
}

export async function handleTelegramWebhookRequest(request: Request): Promise<Response> {
  const noStoreHeaders = { "Cache-Control": "no-store" };

  if (!verifyTelegramWebhookSecret(request)) {
    return Response.json(
      { error: "Unauthorized webhook request" },
      { status: 401, headers: noStoreHeaders },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { error: "Invalid JSON payload" },
      { status: 400, headers: noStoreHeaders },
    );
  }

  if (
    !payload ||
    typeof payload !== "object" ||
    typeof (payload as { update_id?: unknown }).update_id !== "number"
  ) {
    return Response.json(
      { error: "Invalid Telegram update" },
      { status: 400, headers: noStoreHeaders },
    );
  }

  try {
    const result = await handleTelegramWebhookUpdate(payload as TelegramUpdate);
    if (result.rateLimited) {
      return Response.json({ error: "Rate limited" }, { status: 429, headers: noStoreHeaders });
    }
    return Response.json(result, { status: 200, headers: noStoreHeaders });
  } catch (err) {
    console.error("Telegram webhook handler error", err);
    return Response.json(
      { error: "Internal server error" },
      { status: 500, headers: noStoreHeaders },
    );
  }
}
