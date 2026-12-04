import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { t as cn } from "./createSsrRpc-BWXbm156.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/UserAvatar-DCJo6NIG.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/frontend/src/components/jag/UserAvatar.tsx";
function UserAvatar({ name, src, className }) {
	const initials = name.split(" ").map((w) => w[0]).filter(Boolean).slice(0, 2).join("").toUpperCase() || "J";
	return src ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
		src,
		alt: "",
		loading: "lazy",
		className: cn("h-9 w-9 shrink-0 rounded-full object-cover object-[center_20%]", className)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 21,
		columnNumber: 5
	}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: cn("grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-accent-foreground", className),
		children: initials
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 31,
		columnNumber: 5
	}, this);
}
//#endregion
export { UserAvatar as t };
