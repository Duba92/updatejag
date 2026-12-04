import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { i as useLang } from "./i18n-Qhqxv8gE.mjs";
import { B as EyeOff, z as Eye } from "../_libs/lucide-react.mjs";
import { f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useServerFn } from "./useServerFn-CFBSDb1o.mjs";
import { t as Button } from "./button-D99KYvl3.mjs";
import { t as Input } from "./input-CHNUU2oE.mjs";
import { t as Label } from "./label-BucpE7AM.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as signupCredentials, t as phoneCredentials } from "./phone-auth-CzeNUhvB.mjs";
import { _ as supabase } from "./media-CTxs-I1X.mjs";
import { a as signInAppUser, i as registerAppUser, s as useAuth } from "./auth-B2x2Gjzf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-DBLnrqy1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/frontend/src/routes/auth.tsx?tsr-split=component";
function AuthPage() {
	const { user, ready, error: authError, refresh } = useAuth();
	const { t } = useLang();
	const navigate = useNavigate();
	const register = useServerFn(registerAppUser);
	const signIn = useServerFn(signInAppUser);
	const [phone, setPhone] = (0, import_react.useState)("");
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [mode, setMode] = (0, import_react.useState)("signup");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [formError, setFormError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!ready || !user) return;
		let active = true;
		const loadProfile = async () => {
			try {
				const { data, error } = await supabase.from("profiles").select("onboarded").eq("id", user.id).maybeSingle();
				if (!active) return;
				if (error) {
					setFormError("We couldn't load your profile. Please try again.");
					return;
				}
				navigate({ to: data?.onboarded ? "/" : "/settings" });
			} catch (error) {
				if (active) setFormError(error instanceof Error ? error.message : "We couldn't load your profile. Please try again.");
			}
		};
		loadProfile();
		return () => {
			active = false;
		};
	}, [
		ready,
		user,
		navigate
	]);
	const submit = async (e) => {
		e.preventDefault();
		setBusy(true);
		setFormError("");
		try {
			if (mode === "signup") {
				const creds = signupCredentials(fullName, phone, password);
				await register({ data: {
					fullName: creds.fullName,
					phone: creds.phone,
					password
				} });
				toast.success(t("auth.welcomeToast"));
			} else await signIn({ data: phoneCredentials(phone, password) });
			await refresh();
		} catch (error) {
			const message = error instanceof Error ? error.message : "Please try again.";
			setFormError(message);
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "grid min-h-[80vh] place-items-center px-4 pb-28 pt-4 md:pb-12 md:pt-12",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "w-full min-w-0 max-w-sm py-2 sm:py-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
					className: "text-2xl font-extrabold",
					children: mode === "signup" ? t("auth.join") : t("auth.signinTitle")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 90,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: t("auth.subtitle")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 93,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
					onSubmit: submit,
					className: "mt-4 space-y-3",
					children: [
						mode === "signup" && /* @__PURE__ */ (void 0)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (void 0)(Label, {
								htmlFor: "full-name",
								children: t("auth.fullName")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 98,
								columnNumber: 15
							}, this), /* @__PURE__ */ (void 0)(Input, {
								id: "full-name",
								autoComplete: "name",
								required: true,
								maxLength: 80,
								value: fullName,
								onChange: (e) => setFullName(e.target.value),
								className: "h-12"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 99,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 97,
							columnNumber: 33
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
							htmlFor: "phone",
							children: t("auth.phone")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 101,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
							id: "phone",
							type: "tel",
							inputMode: "tel",
							autoComplete: "tel",
							required: true,
							placeholder: "09 1234 5678",
							value: phone,
							onChange: (e) => setPhone(e.target.value),
							className: "h-12"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 102,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
							htmlFor: "password",
							children: t("auth.password")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 103,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
								id: "password",
								type: showPassword ? "text" : "password",
								autoComplete: mode === "signup" ? "new-password" : "current-password",
								required: true,
								minLength: mode === "signup" ? 8 : void 0,
								maxLength: 128,
								value: password,
								onChange: (e) => setPassword(e.target.value),
								className: "h-12 pr-12"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 105,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								type: "button",
								variant: "ghost",
								size: "icon",
								className: "absolute right-1 top-1.5",
								"aria-label": showPassword ? t("auth.hidePassword") : t("auth.showPassword"),
								onClick: () => setShowPassword(!showPassword),
								children: showPassword ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(EyeOff, {}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 107,
									columnNumber: 31
								}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Eye, {}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 107,
									columnNumber: 44
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 106,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 104,
							columnNumber: 11
						}, this),
						formError && /* @__PURE__ */ (void 0)("p", {
							role: "alert",
							className: "text-sm text-destructive",
							children: formError
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 110,
							columnNumber: 25
						}, this),
						authError && /* @__PURE__ */ (void 0)("p", {
							role: "alert",
							className: "text-sm text-destructive",
							children: authError
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 113,
							columnNumber: 25
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
							type: "submit",
							variant: "brand",
							className: "h-12 w-full rounded-md",
							disabled: busy,
							children: busy ? t("auth.pleaseWait") : mode === "signup" ? t("auth.createAccount") : t("auth.signin")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 116,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
							type: "button",
							variant: "link",
							className: "h-auto w-full whitespace-normal py-2",
							disabled: busy,
							onClick: () => {
								setMode(mode === "signup" ? "signin" : "signup");
								setFormError("");
								setPassword("");
							},
							children: mode === "signup" ? t("auth.haveAccount") : t("auth.newToJag")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 119,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 96,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 89,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 88,
		columnNumber: 10
	}, this);
}
//#endregion
export { AuthPage as component };
