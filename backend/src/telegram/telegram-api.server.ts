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

export type TelegramTransport = {
  sendMessage: (params: TelegramSendMessageParams) => Promise<TelegramSendResult>;
  answerCallbackQuery: (params: TelegramAnswerCallbackParams) => Promise<void>;
  getMe: () => Promise<{ username: string | null }>;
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

export function getAppBaseUrl(): string {
  const raw = process.env["APP_BASE_URL"]?.trim();
  if (raw) {
    return raw.replace(/\/+$/, "");
  }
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
