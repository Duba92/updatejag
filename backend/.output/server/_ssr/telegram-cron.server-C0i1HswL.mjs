import { t as constantTimeSecretEquals } from "./secret-verify.server-5SyobE-K.mjs";
import { runScheduledTelegramTasks } from "./telegram-scheduler.server-DmgOoP8L.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/telegram-cron.server-C0i1HswL.js
function verifyTelegramCronSecret(request) {
	const expected = process.env["TELEGRAM_CRON_SECRET"];
	const authHeader = request.headers.get("authorization")?.trim() ?? "";
	const bearer = authHeader.toLowerCase().startsWith("bearer ") ? authHeader.slice(7).trim() : "";
	const headerSecret = request.headers.get("x-cron-secret")?.trim() ?? "";
	return constantTimeSecretEquals(expected, bearer || headerSecret);
}
async function handleTelegramCronRequest(request) {
	const noStoreHeaders = { "Cache-Control": "no-store" };
	if (!verifyTelegramCronSecret(request)) return Response.json({ error: "Unauthorized" }, {
		status: 401,
		headers: noStoreHeaders
	});
	try {
		const result = await runScheduledTelegramTasks();
		return Response.json({
			ok: true,
			...result
		}, {
			status: 200,
			headers: noStoreHeaders
		});
	} catch (err) {
		console.error("Telegram cron run failed", err);
		return Response.json({ error: "Scheduled run failed" }, {
			status: 500,
			headers: noStoreHeaders
		});
	}
}
//#endregion
export { handleTelegramCronRequest };
