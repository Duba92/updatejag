import { i as isGraduatedAcademicYear } from "./constants-BTsVmUlN.mjs";
import { t as supabaseAdmin } from "./client.server-CbLyZYSt.mjs";
import { c as isTelegramBotEnabled, t as TelegramDeliveryError, u as sendTelegramMessage } from "./telegram-api.server-CmZCGtf0.mjs";
import { t as processPendingOutboxJobs } from "./telegram-outbox.server-DmMdb59i.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/telegram-scheduler.server-DmgOoP8L.js
function getAddisAbabaTodayDate(now = /* @__PURE__ */ new Date()) {
	const parts = new Intl.DateTimeFormat("en-CA", {
		timeZone: "Africa/Addis_Ababa",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).formatToParts(now);
	return `${parts.find((p) => p.type === "year")?.value ?? "1970"}-${parts.find((p) => p.type === "month")?.value ?? "01"}-${parts.find((p) => p.type === "day")?.value ?? "01"}`;
}
async function findActiveSemester(todayDate = getAddisAbabaTodayDate()) {
	const { data, error } = await supabaseAdmin.from("semesters").select("*").lte("start_date", todayDate).gte("end_date", todayDate).order("start_date", { ascending: false });
	if (error) throw new Error(error.message);
	if (!data || data.length === 0) return null;
	return data.find((s) => s.reminders_enabled) ?? data[0] ?? null;
}
function buildFeeReminderPayload(semester) {
	const acctInfo = semester.payment_account_info.trim();
	const cleanInstructions = semester.payment_instructions.trim();
	const accountLines = !acctInfo ? [] : acctInfo.includes("\n") ? ["Payment methods / accounts:", acctInfo] : [`Account: ${acctInfo}`];
	const paymentInfoSection = cleanInstructions || accountLines.length > 0 ? [
		"",
		"Payment information:",
		...cleanInstructions ? [cleanInstructions] : [],
		...accountLines
	] : [];
	return {
		text: [
			"📢 JAG Association Contribution Reminder",
			"",
			"Dear JAG member,",
			"",
			`This is a reminder to pay your association contribution for ${semester.name}.`,
			"",
			`Amount: ${Number(semester.contribution_amount_etb)} ETB`,
			...paymentInfoSection,
			"",
			"After completing your payment, click the button below to notify the association administrator.",
			"",
			"Thank you for supporting our association."
		].join("\n"),
		replyMarkup: { inline_keyboard: [[{
			text: "💰 I Paid",
			callback_data: `i_paid:${semester.id}`
		}]] }
	};
}
async function runSemesterFeeReminders(opts) {
	if (!isTelegramBotEnabled()) return {
		activeSemesterCount: 0,
		sentCount: 0,
		skippedPaidOrPending: 0,
		skippedGraduated: 0,
		skippedFrequency: 0,
		blockedCount: 0,
		failedCount: 0
	};
	const now = opts?.now ?? /* @__PURE__ */ new Date();
	const today = getAddisAbabaTodayDate(now);
	const { data: activeSemesters, error: semErr } = await supabaseAdmin.from("semesters").select("*").eq("reminders_enabled", true).lte("start_date", today).gte("end_date", today);
	if (semErr) throw new Error(semErr.message);
	if (!activeSemesters || activeSemesters.length === 0) return {
		activeSemesterCount: 0,
		sentCount: 0,
		skippedPaidOrPending: 0,
		skippedGraduated: 0,
		skippedFrequency: 0,
		blockedCount: 0,
		failedCount: 0
	};
	const [{ data: subscribers, error: subErr }, { data: profiles, error: profErr }] = await Promise.all([supabaseAdmin.from("telegram_subscribers").select("*").eq("is_active", true).eq("bot_blocked", false), supabaseAdmin.from("profiles").select("id, academic_year")]);
	if (subErr) throw new Error(subErr.message);
	if (profErr) throw new Error(profErr.message);
	const graduatedProfileIds = new Set((profiles ?? []).filter((p) => isGraduatedAcademicYear(p.academic_year)).map((p) => p.id));
	let sentCount = 0;
	let skippedPaidOrPending = 0;
	let skippedGraduated = 0;
	let skippedFrequency = 0;
	let blockedCount = 0;
	let failedCount = 0;
	for (const semester of activeSemesters) {
		const { data: declarations, error: declErr } = await supabaseAdmin.from("payment_declarations").select("subscriber_id, status").eq("semester_id", semester.id);
		if (declErr) throw new Error(declErr.message);
		const excludedSubscribers = new Set((declarations ?? []).filter((d) => d.status === "PAID" || d.status === "PENDING_VERIFICATION").map((d) => d.subscriber_id));
		const { data: pastDeliveries, error: delErr } = await supabaseAdmin.from("telegram_reminder_deliveries").select("subscriber_id, sent_at, status").eq("semester_id", semester.id).eq("status", "SENT").order("sent_at", { ascending: false });
		if (delErr) throw new Error(delErr.message);
		const lastSentBySubscriber = /* @__PURE__ */ new Map();
		for (const d of pastDeliveries ?? []) if (!lastSentBySubscriber.has(d.subscriber_id)) lastSentBySubscriber.set(d.subscriber_id, Date.parse(d.sent_at));
		const minIntervalMs = Math.max(1, semester.reminder_frequency_hours) * 36e5;
		const messagePayload = buildFeeReminderPayload(semester);
		for (const sub of subscribers ?? []) {
			if (sub.profile_id && graduatedProfileIds.has(sub.profile_id)) {
				skippedGraduated += 1;
				continue;
			}
			if (excludedSubscribers.has(sub.id)) {
				skippedPaidOrPending += 1;
				continue;
			}
			if (!opts?.bypassFrequencyCheck) {
				const lastSentMs = lastSentBySubscriber.get(sub.id);
				if (lastSentMs !== void 0 && now.getTime() - lastSentMs < minIntervalMs) {
					skippedFrequency += 1;
					continue;
				}
			}
			try {
				const res = await sendTelegramMessage({
					chatId: sub.telegram_chat_id,
					text: messagePayload.text,
					replyMarkup: messagePayload.replyMarkup
				});
				sentCount += 1;
				await supabaseAdmin.from("telegram_reminder_deliveries").insert({
					semester_id: semester.id,
					subscriber_id: sub.id,
					status: "SENT",
					telegram_message_id: res.messageId,
					sent_at: now.toISOString()
				});
			} catch (err) {
				const deliveryErr = err instanceof TelegramDeliveryError ? err : new TelegramDeliveryError(err instanceof Error ? err.message : "Delivery failed");
				if (deliveryErr.isBlocked) {
					blockedCount += 1;
					await supabaseAdmin.from("telegram_subscribers").update({
						bot_blocked: true,
						is_active: false,
						updated_at: now.toISOString()
					}).eq("id", sub.id);
				} else failedCount += 1;
				await supabaseAdmin.from("telegram_reminder_deliveries").insert({
					semester_id: semester.id,
					subscriber_id: sub.id,
					status: deliveryErr.isBlocked ? "BLOCKED" : "FAILED",
					error_message: deliveryErr.message,
					sent_at: now.toISOString()
				});
			}
		}
	}
	return {
		activeSemesterCount: activeSemesters.length,
		sentCount,
		skippedPaidOrPending,
		skippedGraduated,
		skippedFrequency,
		blockedCount,
		failedCount
	};
}
async function runScheduledTelegramTasks(opts) {
	return {
		outbox: await processPendingOutboxJobs(10),
		reminders: await runSemesterFeeReminders(opts)
	};
}
//#endregion
export { buildFeeReminderPayload, findActiveSemester, getAddisAbabaTodayDate, runScheduledTelegramTasks, runSemesterFeeReminders };
