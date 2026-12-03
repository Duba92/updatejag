import { getRequestHeader } from "@tanstack/react-start/server";

export type TelegramInlineKeyboardButton = {
  text: string;
  callback_data?: string;
  url?: string;
};

export type TelegramInlineKeyboardMarkup = {
  inline_keyboard: TelegramInlineKeyboardButton[][];
};

export type TelegramSendMessageParams = {
  chatId: string;
  text: string;
  replyMarkup?: TelegramInlineKeyboardMarkup;
  disableWebPagePreview?: boolean;
};

export type TelegramAnswerCallbackParams = {
  callbackQueryId: string;
  text?: string;
  showAlert?: boolean;
};

export type TelegramSendResult = {
  messageId: string | null;
};

export type TelegramWebhookInfo = {
  url: string;
  pendingUpdateCount: number;
  lastErrorMessage: string | null;
  lastErrorDate: number | null;
};

export type TelegramTransport = {
  sendMessage: (params: TelegramSendMessageParams) => Promise<TelegramSendResult>;
  answerCallbackQuery: (params: TelegramAnswerCallbackParams) => Promise<void>;
  getMe: () => Promise<{ username: string | null }>;
  getWebhookInfo?: () => Promise<TelegramWebhookInfo>;
  setWebhook?: (params: { url: string; secretToken: string }) => Promise<void>;
};

export class TelegramDeliveryError extends Error {
  readonly statusCode: number | null;
  readonly isBlocked: boolean;
  readonly isRetryable: boolean;

  constructor(
    message: string,
    opts?: { statusCode?: number | null; isBlocked?: boolean; isRetryable?: boolean },
  ) {
    super(message);
    this.name = "TelegramDeliveryError";
    this.statusCode = opts?.statusCode ?? null;
    this.isBlocked = opts?.isBlocked ?? false;
    this.isRetryable = opts?.isRetryable ?? false;
  }
}

let customTransport: TelegramTransport | null = null;
let cachedBotUsername: { token: string; username: string | null; fetchedAt: number } | null = null;

export function setTelegramTransportForTests(transport: TelegramTransport | null) {
  customTransport = transport;
}

export function isTelegramBotEnabled(): boolean {
  const flag = process.env["TELEGRAM_BOT_ENABLED"];
  if (flag === "false" || flag === "0") return false;
  return true;
}

export function getTelegramBotToken(): string | null {
  const token = process.env["TELEGRAM_BOT_TOKEN"]?.trim();
  return token ? token : null;
}

export function getTelegramAdminChatId(): string | null {
  const chatId = process.env["TELEGRAM_ADMIN_CHAT_ID"]?.trim();
  return chatId ? chatId : null;
}

function normalizeBaseUrl(raw?: string | null): string | null {
  const trimmed = raw?.trim();
  if (!trimmed) return null;
  const withProto =
    trimmed.startsWith("http://") || trimmed.startsWith("https://")
      ? trimmed
      : `https://${trimmed}`;
  return withProto.replace(/\/+$/, "");
}

export function getAppBaseUrl(): string {
  const envUrl = normalizeBaseUrl(process.env["APP_BASE_URL"]);
  if (envUrl && envUrl.startsWith("https://") && !envUrl.includes("localhost")) {
    return envUrl;
  }
  try {
    const origin = normalizeBaseUrl(getRequestHeader("origin"));
    if (origin && origin.startsWith("https://")) {
      return origin;
    }
    const host = (getRequestHeader("x-forwarded-host") ?? getRequestHeader("host"))?.trim();
    const proto = (getRequestHeader("x-forwarded-proto") ?? "https").split(",")[0]?.trim();
    if (host && proto === "https" && !host.startsWith("localhost")) {
      return `https://${host.replace(/\/+$/, "")}`;
    }
  } catch {
    // No active HTTP request context (e.g. unit tests or background jobs)
  }
  const prodUrl = normalizeBaseUrl(process.env["VERCEL_PROJECT_PRODUCTION_URL"]);
  if (prodUrl) return prodUrl;
  const vercelUrl = normalizeBaseUrl(process.env["VERCEL_URL"]);
  if (vercelUrl) return vercelUrl;
  if (envUrl) return envUrl;
  return "http://localhost:3000";
}

function classifyTelegramError(statusCode: number, description: string): TelegramDeliveryError {
  const lower = description.toLowerCase();
  const isBlocked =
    statusCode === 403 ||
    lower.includes("bot was blocked") ||
    lower.includes("user is deactivated") ||
    lower.includes("chat not found") ||
    lower.includes("bot was kicked");
  const isRetryable = !isBlocked && (statusCode === 429 || statusCode >= 500);
  return new TelegramDeliveryError(description || `Telegram API error (${statusCode})`, {
    statusCode,
    isBlocked,
    isRetryable,
  });
}

async function callTelegramApi<T>(method: string, body?: Record<string, unknown>): Promise<T> {
  const token = getTelegramBotToken();
  if (!token) {
    throw new TelegramDeliveryError("TELEGRAM_BOT_TOKEN is not configured.", {
      statusCode: null,
      isBlocked: false,
      isRetryable: false,
    });
  }

  let response: Response;
  try {
    response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : "{}",
      signal: AbortSignal.timeout(10_000),
    });
  } catch (err) {
    throw new TelegramDeliveryError(
      err instanceof Error ? err.message : "Network error contacting Telegram.",
      { statusCode: null, isBlocked: false, isRetryable: true },
    );
  }

  const parsed = (await response.json().catch(() => null)) as {
    ok?: boolean;
    result?: T;
    description?: string;
    error_code?: number;
  } | null;

  if (!response.ok || !parsed?.ok) {
    const code = parsed?.error_code ?? response.status;
    const desc = parsed?.description ?? `HTTP ${response.status}`;
    throw classifyTelegramError(code, desc);
  }

  return parsed.result as T;
}

export async function sendTelegramMessage(
  params: TelegramSendMessageParams,
): Promise<TelegramSendResult> {
  if (!isTelegramBotEnabled()) {
    throw new TelegramDeliveryError("Telegram bot is disabled via TELEGRAM_BOT_ENABLED.", {
      isRetryable: false,
    });
  }

  if (customTransport) {
    return customTransport.sendMessage(params);
  }

  const result = await callTelegramApi<{ message_id?: number }>("sendMessage", {
    chat_id: params.chatId,
    text: params.text,
    disable_web_page_preview: params.disableWebPagePreview ?? false,
    ...(params.replyMarkup ? { reply_markup: params.replyMarkup } : {}),
  });

  return {
    messageId: result?.message_id !== undefined ? String(result.message_id) : null,
  };
}

export async function answerTelegramCallbackQuery(
  params: TelegramAnswerCallbackParams,
): Promise<void> {
  if (!isTelegramBotEnabled()) return;

  if (customTransport) {
    await customTransport.answerCallbackQuery(params);
    return;
  }

  await callTelegramApi("answerCallbackQuery", {
    callback_query_id: params.callbackQueryId,
    ...(params.text ? { text: params.text } : {}),
    ...(params.showAlert !== undefined ? { show_alert: params.showAlert } : {}),
  });
}

export async function getTelegramBotUsername(): Promise<string | null> {
  if (customTransport) {
    const me = await customTransport.getMe();
    return me.username;
  }
  const token = getTelegramBotToken();
  if (!token) return null;

  const now = Date.now();
  if (
    cachedBotUsername &&
    cachedBotUsername.token === token &&
    now - cachedBotUsername.fetchedAt < 300_000
  ) {
    return cachedBotUsername.username;
  }

  try {
    const me = await callTelegramApi<{ username?: string }>("getMe");
    const username = me?.username ?? null;
    cachedBotUsername = { token, username, fetchedAt: now };
    return username;
  } catch {
    return null;
  }
}

export async function getTelegramWebhookInfo(): Promise<TelegramWebhookInfo | null> {
  if (customTransport?.getWebhookInfo) {
    return customTransport.getWebhookInfo();
  }
  const token = getTelegramBotToken();
  if (!token) return null;

  try {
    const info = await callTelegramApi<{
      url?: string;
      pending_update_count?: number;
      last_error_message?: string;
      last_error_date?: number;
    }>("getWebhookInfo");
    return {
      url: info?.url ?? "",
      pendingUpdateCount: info?.pending_update_count ?? 0,
      lastErrorMessage: info?.last_error_message ?? null,
      lastErrorDate: info?.last_error_date ?? null,
    };
  } catch {
    return null;
  }
}

export async function registerTelegramWebhook(params: {
  url: string;
  secretToken: string;
}): Promise<void> {
  if (customTransport?.setWebhook) {
    await customTransport.setWebhook(params);
    return;
  }

  await callTelegramApi("setWebhook", {
    url: params.url,
    secret_token: params.secretToken,
    allowed_updates: ["message", "callback_query", "my_chat_member"],
  });
}
