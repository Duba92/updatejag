import { i as getRequestIP, n as getCookie, r as getRequestHeader, s as setCookie, t as deleteCookie } from "./request-response-BKRzH-ya.mjs";
import { t as supabaseAdmin } from "./client.server-D0gnitCf.mjs";
import { createHash, pbkdf2, randomBytes, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
//#region node_modules/.nitro/vite/services/ssr/assets/app-auth.server-Bg-_-FAq.js
var COOKIE_NAME = "jag_session";
var SESSION_SECONDS = 720 * 60 * 60;
var PASSWORD_ITERATIONS = 6e5;
var PASSWORD_BYTES = 32;
var RATE_WINDOW_SECONDS = 900;
var deriveBits = promisify(pbkdf2);
function isHttpsRequest() {
	try {
		const forwarded = getRequestHeader("x-forwarded-proto")?.split(",")[0]?.trim();
		if (forwarded) return forwarded === "https";
		const origin = getRequestHeader("origin") ?? getRequestHeader("referer");
		if (origin) return origin.startsWith("https://");
		return true;
	} catch {
		return true;
	}
}
async function hashPassword(password) {
	const salt = randomBytes(16);
	const hash = await deriveBits(password, salt, PASSWORD_ITERATIONS, PASSWORD_BYTES, "sha256");
	return `pbkdf2-sha256$${PASSWORD_ITERATIONS}$${salt.toString("base64")}$${hash.toString("base64")}`;
}
async function derivePassword(password, salt, iterations) {
	return deriveBits(password, salt, iterations, PASSWORD_BYTES, "sha256");
}
async function verifyPassword(password, encoded) {
	if (!encoded) {
		await derivePassword(password, Buffer.alloc(16), PASSWORD_ITERATIONS);
		return false;
	}
	const [algorithm, iterationText, saltText, hashText] = encoded.split("$");
	const iterations = Number(iterationText);
	if (algorithm !== "pbkdf2-sha256" || !Number.isInteger(iterations) || iterations < 1e5 || iterations > 1e6 || !saltText || !hashText) {
		await derivePassword(password, Buffer.alloc(16), PASSWORD_ITERATIONS);
		return false;
	}
	const salt = Buffer.from(saltText, "base64");
	const expected = Buffer.from(hashText, "base64");
	if (salt.length !== 16 || expected.length !== PASSWORD_BYTES) return false;
	return timingSafeEqual(expected, await derivePassword(password, salt, iterations));
}
function createSessionToken() {
	return randomBytes(32).toString("base64url");
}
function setSessionCookie(token) {
	const secure = isHttpsRequest();
	setCookie(COOKIE_NAME, token, {
		httpOnly: true,
		secure,
		sameSite: secure ? "none" : "lax",
		path: "/",
		maxAge: SESSION_SECONDS
	});
}
function clearSessionCookie() {
	const secure = isHttpsRequest();
	deleteCookie(COOKIE_NAME, {
		path: "/",
		secure,
		sameSite: secure ? "none" : "lax"
	});
}
async function sessionTokenHash(token) {
	return createHash("sha256").update(token).digest("base64");
}
async function consumeRateLimit(key, limit) {
	const { data, error } = await supabaseAdmin.rpc("consume_app_auth_attempt", {
		_key_hash: createHash("sha256").update(key).digest("base64"),
		_limit: limit,
		_window_seconds: RATE_WINDOW_SECONDS
	});
	if (error) throw new Error("Sign-in is temporarily unavailable. Please try again.");
	if (!data) throw new Error("Too many attempts. Please wait a few minutes and try again.");
}
async function enforceAuthRateLimit(phone) {
	await consumeRateLimit(`phone:${phone}`, 8);
	const ip = getRequestIP();
	if (ip) await consumeRateLimit(`ip:${ip}`, 30);
}
function setSessionCookieAndReturn(token, user) {
	setSessionCookie(token);
	return user;
}
async function createAppAccount(input) {
	await enforceAuthRateLimit(input.phone);
	const token = createSessionToken();
	const expiresAt = new Date((/* @__PURE__ */ new Date()).getTime() + SESSION_SECONDS * 1e3).toISOString();
	const { data, error } = await supabaseAdmin.rpc("create_app_account", {
		_phone: input.phone,
		_full_name: input.fullName.trim(),
		_password_hash: await hashPassword(input.password),
		_token_hash: await sessionTokenHash(token),
		_expires_at: expiresAt
	});
	if (error) {
		if (error.code === "23505") throw new Error("This phone number already has an account. Please sign in.");
		console.error("createAppAccount failed", error.message);
		throw new Error("We couldn't create your account. Please try again.");
	}
	const { error: profileErr } = await supabaseAdmin.from("profiles").update({
		university: input.university?.trim() || "Haramaya University",
		department: input.department?.trim() || null,
		onboarded: true
	}).eq("id", data);
	if (profileErr) console.error("createAppAccount profile update failed", profileErr.message);
	return setSessionCookieAndReturn(token, {
		id: data,
		phone: input.phone,
		full_name: input.fullName.trim()
	});
}
function isMissingMustChangeColumnError(error) {
	if (!error) return false;
	const code = error.code ?? "";
	const msg = (error.message ?? "").toLowerCase();
	return code === "42703" || code === "PGRST204" || msg.includes("must_change_password");
}
function mustChangeFallbackLockKey(userId) {
	return `must_change_pw:${userId}`;
}
async function hasFallbackMustChangeLock(userId) {
	const { data } = await supabaseAdmin.from("system_bootstrap_locks").select("lock_key").eq("lock_key", mustChangeFallbackLockKey(userId)).maybeSingle();
	return Boolean(data);
}
async function clearFallbackMustChangeLock(userId) {
	await supabaseAdmin.from("system_bootstrap_locks").delete().eq("lock_key", mustChangeFallbackLockKey(userId));
}
async function signInAppAccount(input) {
	await enforceAuthRateLimit(input.phone);
	let account = null;
	let usedColumnFallback = false;
	const primary = await supabaseAdmin.from("app_users").select("id, phone, password_hash, must_change_password").eq("phone", input.phone).maybeSingle();
	if (primary.error) {
		if (!isMissingMustChangeColumnError(primary.error)) throw new Error("Sign-in is temporarily unavailable. Please try again.");
		usedColumnFallback = true;
		const fallback = await supabaseAdmin.from("app_users").select("id, phone, password_hash").eq("phone", input.phone).maybeSingle();
		if (fallback.error) throw new Error("Sign-in is temporarily unavailable. Please try again.");
		account = fallback.data;
	} else account = primary.data;
	if (!await verifyPassword(input.password, account?.password_hash ?? null) || !account?.phone) throw new Error("That phone number or password isn't correct.");
	const mustChangePassword = usedColumnFallback ? await hasFallbackMustChangeLock(account.id) : Boolean(account.must_change_password) || await hasFallbackMustChangeLock(account.id);
	const { data: profile, error: profileError } = await supabaseAdmin.from("profiles").select("full_name").eq("id", account.id).maybeSingle();
	if (profileError || !profile) throw new Error("We couldn't load your account. Please try again.");
	const token = createSessionToken();
	const expiresAt = new Date(Date.now() + SESSION_SECONDS * 1e3).toISOString();
	const { error: sessionError } = await supabaseAdmin.from("app_sessions").insert({
		token_hash: await sessionTokenHash(token),
		user_id: account.id,
		expires_at: expiresAt
	});
	if (sessionError) throw new Error("Sign-in is temporarily unavailable. Please try again.");
	return setSessionCookieAndReturn(token, {
		id: account.id,
		phone: account.phone,
		full_name: profile.full_name,
		mustChangePassword
	});
}
async function getAppSessionUser() {
	const token = getCookie(COOKIE_NAME);
	if (!token || token.length > 128) return null;
	const tokenHash = await sessionTokenHash(token);
	const { data: session, error: sessionError } = await supabaseAdmin.from("app_sessions").select("user_id, expires_at").eq("token_hash", tokenHash).maybeSingle();
	if (sessionError) throw new Error("We couldn't verify your session. Please try again.");
	if (!session) return null;
	if (Date.parse(session.expires_at) <= Date.now()) {
		const { error } = await supabaseAdmin.from("app_sessions").delete().eq("token_hash", tokenHash);
		if (error) throw new Error("We couldn't refresh your session. Please try again.");
		clearSessionCookie();
		return null;
	}
	const [primaryAccountRes, { data: profile, error: profileError }] = await Promise.all([supabaseAdmin.from("app_users").select("id, phone, must_change_password").eq("id", session.user_id).maybeSingle(), supabaseAdmin.from("profiles").select("full_name").eq("id", session.user_id).maybeSingle()]);
	let account = primaryAccountRes.data;
	if (primaryAccountRes.error) {
		if (!isMissingMustChangeColumnError(primaryAccountRes.error)) throw new Error("We couldn't verify your session. Please try again.");
		const fallback = await supabaseAdmin.from("app_users").select("id, phone").eq("id", session.user_id).maybeSingle();
		if (fallback.error) throw new Error("We couldn't verify your session. Please try again.");
		account = fallback.data;
	}
	if (profileError) throw new Error("We couldn't verify your session. Please try again.");
	if (!account?.phone || !profile) return null;
	const mustChangePassword = Boolean(account.must_change_password) || await hasFallbackMustChangeLock(account.id);
	return {
		id: account.id,
		phone: account.phone,
		full_name: profile.full_name,
		mustChangePassword
	};
}
async function requireAppSessionUser() {
	const user = await getAppSessionUser();
	if (!user) throw new Error("You need to sign in to do that.");
	return user;
}
async function changeMyAppPassword(input) {
	const user = await requireAppSessionUser();
	await consumeRateLimit(`pw_change:${user.id}`, 10);
	if (input.newPassword.length < 4 || input.newPassword.length > 128) throw new Error("New password must be at least 4 characters.");
	const { data: account, error } = await supabaseAdmin.from("app_users").select("id, password_hash").eq("id", user.id).maybeSingle();
	if (error || !account) throw new Error("Could not load your account.");
	if (!await verifyPassword(input.currentPassword, account.password_hash)) throw new Error("Your current password is incorrect.");
	if (user.mustChangePassword && input.currentPassword === input.newPassword) throw new Error("Please choose a new password different from your temporary password.");
	const newHash = await hashPassword(input.newPassword);
	const updRes = await supabaseAdmin.from("app_users").update({
		password_hash: newHash,
		must_change_password: false
	}).eq("id", user.id);
	if (updRes.error) {
		if (!isMissingMustChangeColumnError(updRes.error)) throw new Error("Could not update your password. Please try again.");
		if ((await supabaseAdmin.from("app_users").update({ password_hash: newHash }).eq("id", user.id)).error) throw new Error("Could not update your password. Please try again.");
	}
	await clearFallbackMustChangeLock(user.id);
	const currentToken = getCookie(COOKIE_NAME);
	if (currentToken) {
		const currentHash = await sessionTokenHash(currentToken);
		await supabaseAdmin.from("app_sessions").delete().eq("user_id", user.id).neq("token_hash", currentHash);
	}
	return { ok: true };
}
async function signOutAppAccount() {
	const token = getCookie(COOKIE_NAME);
	if (token) {
		const { error } = await supabaseAdmin.from("app_sessions").delete().eq("token_hash", await sessionTokenHash(token));
		if (error) throw new Error("We couldn't sign you out. Please try again.");
	}
	clearSessionCookie();
}
//#endregion
export { changeMyAppPassword, createAppAccount, getAppSessionUser, hashPassword, requireAppSessionUser, signInAppAccount, signOutAppAccount };
