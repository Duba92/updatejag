import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { o as useLang, r as cn, t as Button } from "./i18n-CISbAbA0.mjs";
import { a as useCanGoBack, g as useRouter, p as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { mt as ArrowLeft } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/BackButton-DP1jPEMJ.js
var import_jsx_runtime = require_jsx_runtime();
function BackButton({ fallbackTo = "/", label, className }) {
	const router = useRouter();
	const canGoBack = useCanGoBack();
	const navigate = useNavigate();
	const { t } = useLang();
	const handleBack = () => {
		if (canGoBack && typeof window !== "undefined" && window.history.length > 1) router.history.back();
		else navigate({ to: fallbackTo });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		type: "button",
		variant: "ghost",
		size: "sm",
		onClick: handleBack,
		className: cn("-ml-2 mb-3 gap-1.5 px-2.5 text-muted-foreground hover:text-foreground", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label ?? t("nav.back") })]
	});
}
//#endregion
export { BackButton as t };
