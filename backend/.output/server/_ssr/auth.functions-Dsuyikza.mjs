import { l as createServerFn } from "./createServerFn-KrrusCJ9.mjs";
import { l as string, s as object } from "../_libs/zod.mjs";
import { t as createServerRpc } from "./createServerRpc-DR-7WL34.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth.functions-Dsuyikza.js
var signupSchema = object({
	fullName: string().trim().min(2).max(80),
	phone: string().regex(/^\+[1-9]\d{7,14}$/),
	university: string().trim().min(2).max(120).optional(),
	department: string().trim().min(2).max(120).optional(),
	password: string().min(4).max(128)
});
var signinSchema = object({
	phone: string().regex(/^\+[1-9]\d{7,14}$/),
	password: string().min(1).max(128)
});
var registerAppUser_createServerFn_handler = createServerRpc({
	id: "d91ed573e0ef87e10979c885f8ec1a0865b55359f87f74b1f3a981f37891bf4f",
	name: "registerAppUser",
	filename: "../frontend/src/lib/auth.functions.ts"
}, (opts) => registerAppUser.__executeServer(opts));
var registerAppUser = createServerFn({ method: "POST" }).validator((input) => signupSchema.parse(input)).handler(registerAppUser_createServerFn_handler, async ({ data }) => {
	const { createAppAccount } = await import("./app-auth.server-Bg-_-FAq.mjs");
	return createAppAccount(data);
});
var signInAppUser_createServerFn_handler = createServerRpc({
	id: "8072a802d06db735ec558909dbb375e9adf71abd8ab32ed8a564222460a8a8e0",
	name: "signInAppUser",
	filename: "../frontend/src/lib/auth.functions.ts"
}, (opts) => signInAppUser.__executeServer(opts));
var signInAppUser = createServerFn({ method: "POST" }).validator((input) => signinSchema.parse(input)).handler(signInAppUser_createServerFn_handler, async ({ data }) => {
	const { signInAppAccount } = await import("./app-auth.server-Bg-_-FAq.mjs");
	return signInAppAccount(data);
});
var getCurrentAppUser_createServerFn_handler = createServerRpc({
	id: "88befbcaa31bf9dc03ea2911641579f284cc30c69a0f39d06f81a00df3198e16",
	name: "getCurrentAppUser",
	filename: "../frontend/src/lib/auth.functions.ts"
}, (opts) => getCurrentAppUser.__executeServer(opts));
var getCurrentAppUser = createServerFn({ method: "GET" }).handler(getCurrentAppUser_createServerFn_handler, async () => {
	const { getAppSessionUser } = await import("./app-auth.server-Bg-_-FAq.mjs");
	return getAppSessionUser();
});
var signOutAppUser_createServerFn_handler = createServerRpc({
	id: "6267b8d30a0a4a2594ba09601843f6f163252368fd440a7dbd039233e9629195",
	name: "signOutAppUser",
	filename: "../frontend/src/lib/auth.functions.ts"
}, (opts) => signOutAppUser.__executeServer(opts));
var signOutAppUser = createServerFn({ method: "POST" }).handler(signOutAppUser_createServerFn_handler, async () => {
	const { signOutAppAccount } = await import("./app-auth.server-Bg-_-FAq.mjs");
	return signOutAppAccount();
});
var changeMyPassword_createServerFn_handler = createServerRpc({
	id: "572c13906831627d7a799b5130aa7b2afddbdd56c9c95a32ddcb08f8075526a2",
	name: "changeMyPassword",
	filename: "../frontend/src/lib/auth.functions.ts"
}, (opts) => changeMyPassword.__executeServer(opts));
var changeMyPassword = createServerFn({ method: "POST" }).validator((input) => object({
	currentPassword: string().min(1).max(128),
	newPassword: string().min(4).max(128)
}).parse(input)).handler(changeMyPassword_createServerFn_handler, async ({ data }) => {
	const { changeMyAppPassword } = await import("./app-auth.server-Bg-_-FAq.mjs");
	return changeMyAppPassword(data);
});
//#endregion
export { changeMyPassword_createServerFn_handler, getCurrentAppUser_createServerFn_handler, registerAppUser_createServerFn_handler, signInAppUser_createServerFn_handler, signOutAppUser_createServerFn_handler };
