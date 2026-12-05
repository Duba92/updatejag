import { l as createServerFn } from "./createServerFn-KrrusCJ9.mjs";
import { l as string, n as array, o as number, r as boolean, s as object, t as _enum } from "../_libs/zod.mjs";
import { t as createServerRpc } from "./createServerRpc-DR-7WL34.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.functions-DkI6b5iw.js
var uuid = string().uuid();
var isoDate = string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format.");
var getMyAdminAccess_createServerFn_handler = createServerRpc({
	id: "7d8b76304fc3d27b54920820369d2183f20aab0af196dc4bedcf25849339d262",
	name: "getMyAdminAccess",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => getMyAdminAccess.__executeServer(opts));
var getMyAdminAccess = createServerFn({ method: "GET" }).handler(getMyAdminAccess_createServerFn_handler, async () => {
	const { getAdminAccessStatus } = await import("./admin.server-N6-UcjTW.mjs");
	return getAdminAccessStatus();
});
var claimInitialAdmin_createServerFn_handler = createServerRpc({
	id: "880ba9aeddb830a682f3511376b0da02ba68f06a315b35e2c417a6499d2fefc9",
	name: "claimInitialAdmin",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => claimInitialAdmin.__executeServer(opts));
var claimInitialAdmin = createServerFn({ method: "POST" }).validator((input) => object({ bootstrapSecret: string().trim().max(200).optional() }).parse(input ?? {})).handler(claimInitialAdmin_createServerFn_handler, async ({ data }) => {
	const { claimInitialAdminRole } = await import("./admin.server-N6-UcjTW.mjs");
	return claimInitialAdminRole(data.bootstrapSecret);
});
var getAdminDashboard_createServerFn_handler = createServerRpc({
	id: "d9b61b6cf13e8f07bed50a813b56d6f566ae885058b7aff5b9e38a790af3912f",
	name: "getAdminDashboard",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => getAdminDashboard.__executeServer(opts));
var getAdminDashboard = createServerFn({ method: "GET" }).handler(getAdminDashboard_createServerFn_handler, async () => {
	const { getAdminDashboardData } = await import("./admin.server-N6-UcjTW.mjs");
	return getAdminDashboardData();
});
var saveSemesterConfig_createServerFn_handler = createServerRpc({
	id: "0e63779e8d6228d141c43b13fa1fbdfccb692900dc9bdb741bfb73305d8c37bd",
	name: "saveSemesterConfig",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => saveSemesterConfig.__executeServer(opts));
var saveSemesterConfig = createServerFn({ method: "POST" }).validator((input) => object({
	id: uuid.optional(),
	name: string().trim().min(2).max(120),
	startDate: isoDate,
	endDate: isoDate,
	contributionAmountEtb: number().positive().max(1e6),
	paymentInstructions: string().trim().max(2e3).optional(),
	paymentAccountInfo: string().trim().max(500).optional(),
	reminderFrequencyHours: number().int().min(1).max(720),
	remindersEnabled: boolean()
}).parse(input)).handler(saveSemesterConfig_createServerFn_handler, async ({ data }) => {
	const { upsertSemesterConfig } = await import("./admin.server-N6-UcjTW.mjs");
	return upsertSemesterConfig(data);
});
var savePaymentMethods_createServerFn_handler = createServerRpc({
	id: "a7a51627db287afdf0286d867f3f7264a781bcbb469dda97c1a6e841e8e10bf7",
	name: "savePaymentMethods",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => savePaymentMethods.__executeServer(opts));
var savePaymentMethods = createServerFn({ method: "POST" }).validator((input) => object({
	methods: array(object({
		methodName: string().trim().min(2).max(80),
		accountNumber: string().trim().min(2).max(120),
		accountHolder: string().trim().max(120).nullable().optional()
	})).min(1).max(10),
	paymentInstructions: string().trim().max(2e3).optional(),
	contributionAmountEtb: number().positive().max(1e6).optional(),
	semesterId: uuid.optional()
}).parse(input)).handler(savePaymentMethods_createServerFn_handler, async ({ data }) => {
	const { savePaymentMethodsConfig } = await import("./admin.server-N6-UcjTW.mjs");
	return savePaymentMethodsConfig(data);
});
var verifyPayment_createServerFn_handler = createServerRpc({
	id: "05088adcf4579a4f5083a631b0574a3fe3b4d8995780ec529874835211e05f67",
	name: "verifyPayment",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => verifyPayment.__executeServer(opts));
var verifyPayment = createServerFn({ method: "POST" }).validator((input) => object({
	declarationId: uuid,
	action: _enum(["CONFIRM", "REJECT"]),
	note: string().trim().max(500).nullable().optional()
}).parse(input)).handler(verifyPayment_createServerFn_handler, async ({ data }) => {
	const { verifyPaymentDeclaration } = await import("./admin.server-N6-UcjTW.mjs");
	return verifyPaymentDeclaration(data);
});
var runRemindersNow_createServerFn_handler = createServerRpc({
	id: "ee9c206fb280e1924be51a06fa523143f7e3932966a58e97ca45a6a5c094b8a7",
	name: "runRemindersNow",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => runRemindersNow.__executeServer(opts));
var runRemindersNow = createServerFn({ method: "POST" }).validator((input) => object({ bypassFrequencyCheck: boolean().optional() }).parse(input ?? {})).handler(runRemindersNow_createServerFn_handler, async ({ data }) => {
	const { triggerAdminRemindersNow } = await import("./admin.server-N6-UcjTW.mjs");
	return triggerAdminRemindersNow(Boolean(data.bypassFrequencyCheck));
});
var runOutboxNow_createServerFn_handler = createServerRpc({
	id: "78634f949d04242eb1863d18d614aa00881c50e3f179bd7be24064d0a6627edd",
	name: "runOutboxNow",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => runOutboxNow.__executeServer(opts));
var runOutboxNow = createServerFn({ method: "POST" }).handler(runOutboxNow_createServerFn_handler, async () => {
	const { triggerAdminOutboxNow } = await import("./admin.server-N6-UcjTW.mjs");
	return triggerAdminOutboxNow();
});
var syncTelegramWebhook_createServerFn_handler = createServerRpc({
	id: "e8279be7b93733321f82d30c6d80fb719fcfc5ef56345528b40951cd502028f9",
	name: "syncTelegramWebhook",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => syncTelegramWebhook.__executeServer(opts));
var syncTelegramWebhook = createServerFn({ method: "POST" }).handler(syncTelegramWebhook_createServerFn_handler, async () => {
	const { syncAdminTelegramWebhook } = await import("./admin.server-N6-UcjTW.mjs");
	return syncAdminTelegramWebhook();
});
var sendTestTelegramMessage_createServerFn_handler = createServerRpc({
	id: "84a15e47f38531dfc00608cc47b3276f42845db7cfad221eb2caf69f15f5d279",
	name: "sendTestTelegramMessage",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => sendTestTelegramMessage.__executeServer(opts));
var sendTestTelegramMessage = createServerFn({ method: "POST" }).handler(sendTestTelegramMessage_createServerFn_handler, async () => {
	const { sendAdminTestTelegramMessage } = await import("./admin.server-N6-UcjTW.mjs");
	return sendAdminTestTelegramMessage();
});
var resetMemberPassword_createServerFn_handler = createServerRpc({
	id: "a480be21274ecb027ba6539a1dde0f01d8f1cca1058941804613a278bb895ca2",
	name: "resetMemberPassword",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => resetMemberPassword.__executeServer(opts));
var resetMemberPassword = createServerFn({ method: "POST" }).validator((input) => object({
	targetUserId: uuid,
	temporaryPassword: string().trim().max(128).optional()
}).parse(input)).handler(resetMemberPassword_createServerFn_handler, async ({ data }) => {
	const { resetMemberPasswordViaTelegram } = await import("./admin.server-N6-UcjTW.mjs");
	return resetMemberPasswordViaTelegram(data);
});
var updateMemberAccount_createServerFn_handler = createServerRpc({
	id: "e0357755dcb0828c59a606cab70008f609de1ee43a18b1332eede2690aa48e12",
	name: "updateMemberAccount",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => updateMemberAccount.__executeServer(opts));
var updateMemberAccount = createServerFn({ method: "POST" }).validator((input) => object({
	targetUserId: uuid,
	fullName: string().trim().min(2).max(80),
	phone: string().trim().max(30).nullable().optional(),
	university: string().trim().max(120),
	department: string().trim().max(120),
	academicYear: string().trim().max(80),
	newPassword: string().trim().max(128).nullable().optional()
}).parse(input)).handler(updateMemberAccount_createServerFn_handler, async ({ data }) => {
	const { updateMemberAccountByAdmin } = await import("./admin.server-N6-UcjTW.mjs");
	return updateMemberAccountByAdmin(data);
});
var deleteMemberAccount_createServerFn_handler = createServerRpc({
	id: "7a7ef81695171c25685f41016823409ac046553d98c82163795b1a28bffc7432",
	name: "deleteMemberAccount",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => deleteMemberAccount.__executeServer(opts));
var deleteMemberAccount = createServerFn({ method: "POST" }).validator((input) => object({ targetUserId: uuid }).parse(input)).handler(deleteMemberAccount_createServerFn_handler, async ({ data }) => {
	const { deleteMemberAccountByAdmin } = await import("./admin.server-N6-UcjTW.mjs");
	return deleteMemberAccountByAdmin(data);
});
var getMyTelegramStatus_createServerFn_handler = createServerRpc({
	id: "116ffb08a1f9ee1a155bdc9d93f914f698aa4a7065bf81a7074ea35a73c4a769",
	name: "getMyTelegramStatus",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => getMyTelegramStatus.__executeServer(opts));
var getMyTelegramStatus = createServerFn({ method: "GET" }).handler(getMyTelegramStatus_createServerFn_handler, async () => {
	const { getMyTelegramOverview } = await import("./admin.server-N6-UcjTW.mjs");
	return getMyTelegramOverview();
});
var createTelegramLinkCode_createServerFn_handler = createServerRpc({
	id: "e8b501676a8c87c7ae3cf29fc20bb0665a0932f7cf013580560cfd4e55bb6f0d",
	name: "createTelegramLinkCode",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => createTelegramLinkCode.__executeServer(opts));
var createTelegramLinkCode = createServerFn({ method: "POST" }).handler(createTelegramLinkCode_createServerFn_handler, async () => {
	const { createMyTelegramLinkToken } = await import("./admin.server-N6-UcjTW.mjs");
	return createMyTelegramLinkToken();
});
var unlinkTelegramAccount_createServerFn_handler = createServerRpc({
	id: "3915924c762ab52af9d9e9ce9c534666e726092c4a6bb8dfbc9e254b559bb0cb",
	name: "unlinkTelegramAccount",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => unlinkTelegramAccount.__executeServer(opts));
var unlinkTelegramAccount = createServerFn({ method: "POST" }).handler(unlinkTelegramAccount_createServerFn_handler, async () => {
	const { unlinkMyTelegram } = await import("./admin.server-N6-UcjTW.mjs");
	return unlinkMyTelegram();
});
var recordWithdrawal_createServerFn_handler = createServerRpc({
	id: "15be74181b29ab44ed922c765ec5ee370a65f85fa428437c2989ca9986255914",
	name: "recordWithdrawal",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => recordWithdrawal.__executeServer(opts));
var recordWithdrawal = createServerFn({ method: "POST" }).validator((input) => object({
	amountEtb: number().positive().max(1e7),
	reason: string().trim().min(2).max(240)
}).parse(input)).handler(recordWithdrawal_createServerFn_handler, async ({ data }) => {
	const { recordAssociationWithdrawal } = await import("./admin.server-N6-UcjTW.mjs");
	return recordAssociationWithdrawal(data);
});
var deleteWithdrawal_createServerFn_handler = createServerRpc({
	id: "ac7b1d7e89265f3e0288b5b8ffc8461a62ff81e7720ad56262b080699f0b933f",
	name: "deleteWithdrawal",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => deleteWithdrawal.__executeServer(opts));
var deleteWithdrawal = createServerFn({ method: "POST" }).validator((input) => object({ withdrawalId: uuid }).parse(input)).handler(deleteWithdrawal_createServerFn_handler, async ({ data }) => {
	const { deleteAssociationWithdrawal } = await import("./admin.server-N6-UcjTW.mjs");
	return deleteAssociationWithdrawal(data);
});
var addBannerImage_createServerFn_handler = createServerRpc({
	id: "75d719d38bd5369688618d728c2ff9e403452071788f896b616a2cc527f53475",
	name: "addBannerImage",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => addBannerImage.__executeServer(opts));
var addBannerImage = createServerFn({ method: "POST" }).validator((input) => object({
	imageRef: string().trim().min(1).max(2048),
	caption: string().trim().max(140).nullable().optional()
}).parse(input)).handler(addBannerImage_createServerFn_handler, async ({ data }) => {
	const { addAdminBannerImage } = await import("./admin.server-N6-UcjTW.mjs");
	return addAdminBannerImage(data);
});
var deleteBannerImage_createServerFn_handler = createServerRpc({
	id: "a53565ea6cb820c7852497ad152fe8b8ee7637e1d68bd77f8923b67de45d2218",
	name: "deleteBannerImage",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => deleteBannerImage.__executeServer(opts));
var deleteBannerImage = createServerFn({ method: "POST" }).validator((input) => object({ bannerId: uuid }).parse(input)).handler(deleteBannerImage_createServerFn_handler, async ({ data }) => {
	const { deleteAdminBannerImage } = await import("./admin.server-N6-UcjTW.mjs");
	return deleteAdminBannerImage(data);
});
var moveBannerImage_createServerFn_handler = createServerRpc({
	id: "c466c80c2ef2ab4991848210cc6b34d43065f2d811e564022e0f4b1d05551a46",
	name: "moveBannerImage",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => moveBannerImage.__executeServer(opts));
var moveBannerImage = createServerFn({ method: "POST" }).validator((input) => object({
	bannerId: uuid,
	direction: _enum(["up", "down"])
}).parse(input)).handler(moveBannerImage_createServerFn_handler, async ({ data }) => {
	const { moveAdminBannerImage } = await import("./admin.server-N6-UcjTW.mjs");
	return moveAdminBannerImage(data);
});
var saveBannerInterval_createServerFn_handler = createServerRpc({
	id: "8b9106b61614218b7dcc2e05149b75c91cbf6d397de1696db54d2fe228ec9a47",
	name: "saveBannerInterval",
	filename: "../frontend/src/lib/admin.functions.ts"
}, (opts) => saveBannerInterval.__executeServer(opts));
var saveBannerInterval = createServerFn({ method: "POST" }).validator((input) => object({ intervalSeconds: number().int().min(2).max(60) }).parse(input)).handler(saveBannerInterval_createServerFn_handler, async ({ data }) => {
	const { saveAdminBannerInterval } = await import("./admin.server-N6-UcjTW.mjs");
	return saveAdminBannerInterval(data);
});
//#endregion
export { addBannerImage_createServerFn_handler, claimInitialAdmin_createServerFn_handler, createTelegramLinkCode_createServerFn_handler, deleteBannerImage_createServerFn_handler, deleteMemberAccount_createServerFn_handler, deleteWithdrawal_createServerFn_handler, getAdminDashboard_createServerFn_handler, getMyAdminAccess_createServerFn_handler, getMyTelegramStatus_createServerFn_handler, moveBannerImage_createServerFn_handler, recordWithdrawal_createServerFn_handler, resetMemberPassword_createServerFn_handler, runOutboxNow_createServerFn_handler, runRemindersNow_createServerFn_handler, saveBannerInterval_createServerFn_handler, savePaymentMethods_createServerFn_handler, saveSemesterConfig_createServerFn_handler, sendTestTelegramMessage_createServerFn_handler, syncTelegramWebhook_createServerFn_handler, unlinkTelegramAccount_createServerFn_handler, updateMemberAccount_createServerFn_handler, verifyPayment_createServerFn_handler };
