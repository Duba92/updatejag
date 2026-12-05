import { l as createServerFn } from "./createServerFn-KrrusCJ9.mjs";
import { t as createSsrRpc } from "./createSsrRpc-DbcV98Zi.mjs";
import { l as string, n as array, o as number, r as boolean, s as object, t as _enum } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.functions-B98JBmbg.js
var uuid = string().uuid();
var isoDate = string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format.");
var getMyAdminAccess = createServerFn({ method: "GET" }).handler(createSsrRpc("7d8b76304fc3d27b54920820369d2183f20aab0af196dc4bedcf25849339d262"));
var claimInitialAdmin = createServerFn({ method: "POST" }).validator((input) => object({ bootstrapSecret: string().trim().max(200).optional() }).parse(input ?? {})).handler(createSsrRpc("880ba9aeddb830a682f3511376b0da02ba68f06a315b35e2c417a6499d2fefc9"));
var getAdminDashboard = createServerFn({ method: "GET" }).handler(createSsrRpc("d9b61b6cf13e8f07bed50a813b56d6f566ae885058b7aff5b9e38a790af3912f"));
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
}).parse(input)).handler(createSsrRpc("0e63779e8d6228d141c43b13fa1fbdfccb692900dc9bdb741bfb73305d8c37bd"));
var savePaymentMethods = createServerFn({ method: "POST" }).validator((input) => object({
	methods: array(object({
		methodName: string().trim().min(2).max(80),
		accountNumber: string().trim().min(2).max(120),
		accountHolder: string().trim().max(120).nullable().optional()
	})).min(1).max(10),
	paymentInstructions: string().trim().max(2e3).optional(),
	contributionAmountEtb: number().positive().max(1e6).optional(),
	semesterId: uuid.optional()
}).parse(input)).handler(createSsrRpc("a7a51627db287afdf0286d867f3f7264a781bcbb469dda97c1a6e841e8e10bf7"));
var verifyPayment = createServerFn({ method: "POST" }).validator((input) => object({
	declarationId: uuid,
	action: _enum(["CONFIRM", "REJECT"]),
	note: string().trim().max(500).nullable().optional()
}).parse(input)).handler(createSsrRpc("05088adcf4579a4f5083a631b0574a3fe3b4d8995780ec529874835211e05f67"));
var runRemindersNow = createServerFn({ method: "POST" }).validator((input) => object({ bypassFrequencyCheck: boolean().optional() }).parse(input ?? {})).handler(createSsrRpc("ee9c206fb280e1924be51a06fa523143f7e3932966a58e97ca45a6a5c094b8a7"));
var runOutboxNow = createServerFn({ method: "POST" }).handler(createSsrRpc("78634f949d04242eb1863d18d614aa00881c50e3f179bd7be24064d0a6627edd"));
var syncTelegramWebhook = createServerFn({ method: "POST" }).handler(createSsrRpc("e8279be7b93733321f82d30c6d80fb719fcfc5ef56345528b40951cd502028f9"));
var sendTestTelegramMessage = createServerFn({ method: "POST" }).handler(createSsrRpc("84a15e47f38531dfc00608cc47b3276f42845db7cfad221eb2caf69f15f5d279"));
var resetMemberPassword = createServerFn({ method: "POST" }).validator((input) => object({
	targetUserId: uuid,
	temporaryPassword: string().trim().max(128).optional()
}).parse(input)).handler(createSsrRpc("a480be21274ecb027ba6539a1dde0f01d8f1cca1058941804613a278bb895ca2"));
var updateMemberAccount = createServerFn({ method: "POST" }).validator((input) => object({
	targetUserId: uuid,
	fullName: string().trim().min(2).max(80),
	phone: string().trim().max(30).nullable().optional(),
	university: string().trim().max(120),
	department: string().trim().max(120),
	academicYear: string().trim().max(80),
	newPassword: string().trim().max(128).nullable().optional()
}).parse(input)).handler(createSsrRpc("e0357755dcb0828c59a606cab70008f609de1ee43a18b1332eede2690aa48e12"));
var deleteMemberAccount = createServerFn({ method: "POST" }).validator((input) => object({ targetUserId: uuid }).parse(input)).handler(createSsrRpc("7a7ef81695171c25685f41016823409ac046553d98c82163795b1a28bffc7432"));
var getMyTelegramStatus = createServerFn({ method: "GET" }).handler(createSsrRpc("116ffb08a1f9ee1a155bdc9d93f914f698aa4a7065bf81a7074ea35a73c4a769"));
var createTelegramLinkCode = createServerFn({ method: "POST" }).handler(createSsrRpc("e8b501676a8c87c7ae3cf29fc20bb0665a0932f7cf013580560cfd4e55bb6f0d"));
var unlinkTelegramAccount = createServerFn({ method: "POST" }).handler(createSsrRpc("3915924c762ab52af9d9e9ce9c534666e726092c4a6bb8dfbc9e254b559bb0cb"));
var recordWithdrawal = createServerFn({ method: "POST" }).validator((input) => object({
	amountEtb: number().positive().max(1e7),
	reason: string().trim().min(2).max(240)
}).parse(input)).handler(createSsrRpc("15be74181b29ab44ed922c765ec5ee370a65f85fa428437c2989ca9986255914"));
var deleteWithdrawal = createServerFn({ method: "POST" }).validator((input) => object({ withdrawalId: uuid }).parse(input)).handler(createSsrRpc("ac7b1d7e89265f3e0288b5b8ffc8461a62ff81e7720ad56262b080699f0b933f"));
var addBannerImage = createServerFn({ method: "POST" }).validator((input) => object({
	imageRef: string().trim().min(1).max(2048),
	caption: string().trim().max(140).nullable().optional()
}).parse(input)).handler(createSsrRpc("75d719d38bd5369688618d728c2ff9e403452071788f896b616a2cc527f53475"));
var deleteBannerImage = createServerFn({ method: "POST" }).validator((input) => object({ bannerId: uuid }).parse(input)).handler(createSsrRpc("a53565ea6cb820c7852497ad152fe8b8ee7637e1d68bd77f8923b67de45d2218"));
var moveBannerImage = createServerFn({ method: "POST" }).validator((input) => object({
	bannerId: uuid,
	direction: _enum(["up", "down"])
}).parse(input)).handler(createSsrRpc("c466c80c2ef2ab4991848210cc6b34d43065f2d811e564022e0f4b1d05551a46"));
var saveBannerInterval = createServerFn({ method: "POST" }).validator((input) => object({ intervalSeconds: number().int().min(2).max(60) }).parse(input)).handler(createSsrRpc("8b9106b61614218b7dcc2e05149b75c91cbf6d397de1696db54d2fe228ec9a47"));
//#endregion
export { verifyPayment as S, saveSemesterConfig as _, deleteMemberAccount as a, unlinkTelegramAccount as b, getMyAdminAccess as c, recordWithdrawal as d, resetMemberPassword as f, savePaymentMethods as g, saveBannerInterval as h, deleteBannerImage as i, getMyTelegramStatus as l, runRemindersNow as m, claimInitialAdmin as n, deleteWithdrawal as o, runOutboxNow as p, createTelegramLinkCode as r, getAdminDashboard as s, addBannerImage as t, moveBannerImage as u, sendTestTelegramMessage as v, updateMemberAccount as x, syncTelegramWebhook as y };
