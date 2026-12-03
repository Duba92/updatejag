import { constantTimeSecretEquals } from "@backend/telegram/secret-verify.server";
import { runScheduledTelegramTasks } from "@backend/telegram/telegram-scheduler.server";

export function verifyTelegramCronSecret(request: Request): boolean {
  const expected = process.env["TELEGRAM_CRON_SECRET"];
  const authHeader = request.headers.get("authorization")?.trim() ?? "";
  const bearer = authHeader.toLowerCase().startsWith("bearer ") ? authHeader.slice(7).trim() : "";
  const headerSecret = request.headers.get("x-cron-secret")?.trim() ?? "";
  const provided = bearer || headerSecret;
  return constantTimeSecretEquals(expected, provided);
}

export async function handleTelegramCronRequest(request: Request): Promise<Response> {
  const noStoreHeaders = { "Cache-Control": "no-store" };

  if (!verifyTelegramCronSecret(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401, headers: noStoreHeaders });
  }

  try {
    const result = await runScheduledTelegramTasks();
    return Response.json({ ok: true, ...result }, { status: 200, headers: noStoreHeaders });
  } catch (err) {
    console.error("Telegram cron run failed", err);
    return Response.json(
      { error: "Scheduled run failed" },
      { status: 500, headers: noStoreHeaders },
    );
  }
}
