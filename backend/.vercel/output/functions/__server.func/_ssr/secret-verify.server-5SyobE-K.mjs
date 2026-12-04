import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/secret-verify.server-5SyobE-K.js
var EPHEMERAL_HMAC_KEY = randomBytes(32);
function constantTimeSecretEquals(expected, provided) {
	const cleanExpected = expected?.trim() ?? "";
	const cleanProvided = provided?.trim() ?? "";
	if (!cleanExpected || !cleanProvided) return false;
	return timingSafeEqual(createHmac("sha256", EPHEMERAL_HMAC_KEY).update(cleanExpected, "utf8").digest(), createHmac("sha256", EPHEMERAL_HMAC_KEY).update(cleanProvided, "utf8").digest());
}
//#endregion
export { constantTimeSecretEquals as t };
