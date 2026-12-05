import { r as __exportAll } from "../_runtime.mjs";
import { r as getRequestHeader } from "./request-response-BKRzH-ya.mjs";
import { r as __exportAll$1 } from "./mock.server-C399vdnN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/telegram-api.server-CmZCGtf0.js
var telegram_api_server_CmZCGtf0_exports = /* @__PURE__ */ __exportAll({
	a: () => getTelegramBotToken,
	c: () => isTelegramBotEnabled,
	d: () => telegram_api_server_exports,
	i: () => getTelegramAdminChatId,
	l: () => registerTelegramWebhook,
	n: () => answerTelegramCallbackQuery,
	o: () => getTelegramBotUsername,
	r: () => getAppBaseUrl,
	s: () => getTelegramWebhookInfo,
	t: () => TelegramDeliveryError,
	u: () => sendTelegramMessage
});
var telegram_api_server_exports = /* @__PURE__ */ __exportAll$1({
	TelegramDeliveryError: () => TelegramDeliveryError,
	answerTelegramCallbackQuery: () => answerTelegramCallbackQuery,
	getAppBaseUrl: () => getAppBaseUrl,
	getTelegramAdminChatId: () => getTelegramAdminChatId,
	getTelegramBotToken: () => getTelegramBotToken,
	getTelegramBotUsername: () => getTelegramBotUsername,
	getTelegramWebhookInfo: () => getTelegramWebhookInfo,
	isTelegramBotEnabled: () => isTelegramBotEnabled,
	registerTelegramWebhook: () => registerTelegramWebhook,
	sendTelegramMessage: () => sendTelegramMessage,
	setTelegramTransportForTests: () => setTelegramTransportForTests
});
var TelegramDeliveryError = class extends Error {
	statusCode;
	isBlocked;
	isRetryable;
	constructor(message, opts) {
		super(message);
		this.name = "TelegramDeliveryError";
		this.statusCode = opts?.statusCode ?? null;
		this.isBlocked = opts?.isBlocked ?? false;
		this.isRetryable = opts?.isRetryable ?? false;
	}
};
var customTransport = null;
var cachedBotUsername = null;
function setTelegramTransportForTests(transport) {
	customTransport = transport;
}
function isTelegramBotEnabled() {
	const flag = process.env["TELEGRAM_BOT_ENABLED"];
	if (flag === "false" || flag === "0") return false;
	return true;
}
function getTelegramBotToken() {
	const token = process.env["TELEGRAM_BOT_TOKEN"]?.trim();
	return token ? token : null;
}
function getTelegramAdminChatId() {
	const chatId = process.env["TELEGRAM_ADMIN_CHAT_ID"]?.trim();
	return chatId ? chatId : null;
}
function normalizeBaseUrl(raw) {
	const trimmed = raw?.trim();
	if (!trimmed) return null;
	return (trimmed.startsWith("http://") || trimmed.startsWith("https://") ? trimmed : `https://${trimmed}`).replace(/\/+$/, "");
}
function getAppBaseUrl() {
	const envUrl = normalizeBaseUrl(process.env["APP_BASE_URL"]);
	if (envUrl && envUrl.startsWith("https://") && !envUrl.includes("localhost")) return envUrl;
	try {
		const origin = normalizeBaseUrl(getRequestHeader("origin"));
		if (origin && origin.startsWith("https://")) return origin;
		const host = (getRequestHeader("x-forwarded-host") ?? getRequestHeader("host"))?.trim();
		const proto = (getRequestHeader("x-forwarded-proto") ?? "https").split(",")[0]?.trim();
		if (host && proto === "https" && !host.startsWith("localhost")) return `https://${host.replace(/\/+$/, "")}`;
	} catch {}
	const prodUrl = normalizeBaseUrl(process.env["VERCEL_PROJECT_PRODUCTION_URL"]);
	if (prodUrl) return prodUrl;
	const vercelUrl = normalizeBaseUrl(process.env["VERCEL_URL"]);
	if (vercelUrl) return vercelUrl;
	if (envUrl) return envUrl;
	return "http://localhost:3000";
}
function classifyTelegramError(statusCode, description) {
	const lower = description.toLowerCase();
	const isBlocked = statusCode === 403 || lower.includes("bot was blocked") || lower.includes("user is deactivated") || lower.includes("chat not found") || lower.includes("bot was kicked");
	const isRetryable = !isBlocked && (statusCode === 429 || statusCode >= 500);
	return new TelegramDeliveryError(description || `Telegram API error (${statusCode})`, {
		statusCode,
		isBlocked,
		isRetryable
	});
}
async function callTelegramApi(method, body) {
	const token = getTelegramBotToken();
	if (!token) throw new TelegramDeliveryError("TELEGRAM_BOT_TOKEN is not configured.", {
		statusCode: null,
		isBlocked: false,
		isRetryable: false
	});
	let response;
	try {
		response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: body ? JSON.stringify(body) : "{}",
			signal: AbortSignal.timeout(1e4)
		});
	} catch (err) {
		throw new TelegramDeliveryError(err instanceof Error ? err.message : "Network error contacting Telegram.", {
			statusCode: null,
			isBlocked: false,
			isRetryable: true
		});
	}
	const parsed = await response.json().catch(() => null);
	if (!response.ok || !parsed?.ok) throw classifyTelegramError(parsed?.error_code ?? response.status, parsed?.description ?? `HTTP ${response.status}`);
	return parsed.result;
}
async function sendTelegramMessage(params) {
	if (!isTelegramBotEnabled()) throw new TelegramDeliveryError("Telegram bot is disabled via TELEGRAM_BOT_ENABLED.", { isRetryable: false });
	if (customTransport) return customTransport.sendMessage(params);
	const result = await callTelegramApi("sendMessage", {
		chat_id: params.chatId,
		text: params.text,
		disable_web_page_preview: params.disableWebPagePreview ?? false,
		...params.replyMarkup ? { reply_markup: params.replyMarkup } : {}
	});
	return { messageId: result?.message_id !== void 0 ? String(result.message_id) : null };
}
async function answerTelegramCallbackQuery(params) {
	if (!isTelegramBotEnabled()) return;
	if (customTransport) {
		await customTransport.answerCallbackQuery(params);
		return;
	}
	await callTelegramApi("answerCallbackQuery", {
		callback_query_id: params.callbackQueryId,
		...params.text ? { text: params.text } : {},
		...params.showAlert !== void 0 ? { show_alert: params.showAlert } : {}
	});
}
async function getTelegramBotUsername() {
	if (customTransport) return (await customTransport.getMe()).username;
	const token = getTelegramBotToken();
	if (!token) return null;
	const now = Date.now();
	if (cachedBotUsername && cachedBotUsername.token === token && now - cachedBotUsername.fetchedAt < 3e5) return cachedBotUsername.username;
	try {
		const username = (await callTelegramApi("getMe"))?.username ?? null;
		cachedBotUsername = {
			token,
			username,
			fetchedAt: now
		};
		return username;
	} catch {
		return null;
	}
}
async function getTelegramWebhookInfo() {
	if (customTransport?.getWebhookInfo) return customTransport.getWebhookInfo();
	if (!getTelegramBotToken()) return null;
	try {
		const info = await callTelegramApi("getWebhookInfo");
		return {
			url: info?.url ?? "",
			pendingUpdateCount: info?.pending_update_count ?? 0,
			lastErrorMessage: info?.last_error_message ?? null,
			lastErrorDate: info?.last_error_date ?? null
		};
	} catch {
		return null;
	}
}
async function registerTelegramWebhook(params) {
	if (customTransport?.setWebhook) {
		await customTransport.setWebhook(params);
		return;
	}
	await callTelegramApi("setWebhook", {
		url: params.url,
		secret_token: params.secretToken,
		allowed_updates: [
			"message",
			"callback_query",
			"my_chat_member"
		]
	});
}
//#endregion
export { getTelegramBotToken as a, isTelegramBotEnabled as c, telegram_api_server_CmZCGtf0_exports as d, getTelegramAdminChatId as i, registerTelegramWebhook as l, answerTelegramCallbackQuery as n, getTelegramBotUsername as o, getAppBaseUrl as r, getTelegramWebhookInfo as s, TelegramDeliveryError as t, sendTelegramMessage as u };
