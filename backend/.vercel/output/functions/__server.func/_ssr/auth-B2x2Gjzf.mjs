import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { t as useServerFn } from "./useServerFn-CFBSDb1o.mjs";
import { l as createServerFn } from "./createServerFn-KrrusCJ9.mjs";
import { n as createSsrRpc } from "./createSsrRpc-BWXbm156.mjs";
import { l as string, s as object } from "../_libs/zod.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { _ as supabase, m as resolveMediaUrl } from "./media-CTxs-I1X.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-B2x2Gjzf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var signupSchema = object({
	fullName: string().trim().min(2).max(80),
	phone: string().regex(/^\+[1-9]\d{7,14}$/),
	password: string().min(8).max(128)
});
var signinSchema = object({
	phone: string().regex(/^\+[1-9]\d{7,14}$/),
	password: string().min(1).max(128)
});
var registerAppUser = createServerFn({ method: "POST" }).validator((input) => signupSchema.parse(input)).handler(createSsrRpc("d91ed573e0ef87e10979c885f8ec1a0865b55359f87f74b1f3a981f37891bf4f"));
var signInAppUser = createServerFn({ method: "POST" }).validator((input) => signinSchema.parse(input)).handler(createSsrRpc("8072a802d06db735ec558909dbb375e9adf71abd8ab32ed8a564222460a8a8e0"));
var getCurrentAppUser = createServerFn({ method: "GET" }).handler(createSsrRpc("88befbcaa31bf9dc03ea2911641579f284cc30c69a0f39d06f81a00df3198e16"));
var signOutAppUser = createServerFn({ method: "POST" }).handler(createSsrRpc("6267b8d30a0a4a2594ba09601843f6f163252368fd440a7dbd039233e9629195"));
var changeMyPassword = createServerFn({ method: "POST" }).validator((input) => object({
	currentPassword: string().min(1).max(128),
	newPassword: string().min(8).max(128)
}).parse(input)).handler(createSsrRpc("572c13906831627d7a799b5130aa7b2afddbdd56c9c95a32ddcb08f8075526a2"));
var _jsxFileName = "/app/applet/frontend/src/lib/auth.tsx";
var Ctx = (0, import_react.createContext)({
	user: null,
	ready: false,
	error: null,
	refresh: async () => null
});
function AuthProvider({ children }) {
	const [state, setState] = (0, import_react.useState)({
		user: null,
		ready: false,
		error: null
	});
	const qc = useQueryClient();
	const loadUser = useServerFn(getCurrentAppUser);
	const refresh = (0, import_react.useCallback)(async () => {
		const user = await loadUser();
		setState({
			user,
			ready: true,
			error: null
		});
		qc.invalidateQueries();
		return user;
	}, [loadUser, qc]);
	(0, import_react.useEffect)(() => {
		let active = true;
		loadUser().then((user) => {
			if (active) setState({
				user,
				ready: true,
				error: null
			});
		}).catch((error) => {
			console.error("Could not verify the app session", error);
			if (active) setState({
				user: null,
				ready: true,
				error: error instanceof Error ? error.message : "Could not verify the app session."
			});
		});
		return () => {
			active = false;
		};
	}, [loadUser]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Ctx.Provider, {
		value: {
			...state,
			refresh
		},
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 71,
		columnNumber: 10
	}, this);
}
var useAuth = () => (0, import_react.useContext)(Ctx);
function useMyProfile() {
	const { user } = useAuth();
	return useQuery({
		queryKey: ["my-profile", user?.id],
		enabled: !!user,
		queryFn: async () => {
			const { data, error } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
			if (error) throw error;
			if (!data) return null;
			return {
				...data,
				avatar: await resolveMediaUrl(data.avatar_url)
			};
		}
	});
}
//#endregion
export { signInAppUser as a, useMyProfile as c, registerAppUser as i, changeMyPassword as n, signOutAppUser as o, getCurrentAppUser as r, useAuth as s, AuthProvider as t };
