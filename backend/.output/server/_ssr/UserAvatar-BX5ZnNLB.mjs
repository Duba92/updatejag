import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as cn } from "./createSsrRpc-CQJlrJs0.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/UserAvatar-BX5ZnNLB.js
var import_jsx_runtime = require_jsx_runtime();
function UserAvatar({ name, src, className }) {
	const initials = name.split(" ").map((w) => w[0]).filter(Boolean).slice(0, 2).join("").toUpperCase() || "J";
	return src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src,
		alt: "",
		loading: "lazy",
		className: cn("h-9 w-9 shrink-0 rounded-full object-cover object-[center_20%]", className)
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": true,
		className: cn("grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-accent-foreground", className),
		children: initials
	});
}
//#endregion
export { UserAvatar as t };
