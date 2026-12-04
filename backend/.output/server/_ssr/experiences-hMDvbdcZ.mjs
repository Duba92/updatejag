import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { i as useLang, r as translateCategory } from "./i18n-Qhqxv8gE.mjs";
import { r as POST_CATEGORIES } from "./constants-BTsVmUlN.mjs";
import { d as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./createSsrRpc-BWXbm156.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { l as postsQuery } from "./youtube-B9TTbTcK.mjs";
import { t as Route } from "./experiences-Di1y0rdT.mjs";
import { n as PostCardSkeleton, t as PostCard } from "./PostCard-qIwFMQfk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/experiences-hMDvbdcZ.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/frontend/src/routes/experiences.tsx?tsr-split=component";
function Experiences() {
	const { category } = Route.useSearch();
	const { t, lang } = useLang();
	const { data, isLoading } = useQuery(postsQuery({
		category,
		limit: 60
	}));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "mx-auto max-w-6xl px-4 py-6 md:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
				className: "text-2xl font-extrabold md:text-4xl",
				children: category ? translateCategory(category, lang) : t("experiences.title")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-2 text-muted-foreground",
				children: t("experiences.subtitle")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 28,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-6 md:px-0",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
					to: "/experiences",
					search: {},
					className: cn("shrink-0 rounded-full px-4 py-2 text-sm font-semibold", !category ? "bg-primary text-primary-foreground" : "bg-secondary"),
					children: t("experiences.all")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 30,
					columnNumber: 9
				}, this), POST_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
					to: "/experiences",
					search: { category: c },
					className: cn("shrink-0 rounded-full px-4 py-2 text-sm font-semibold", category === c ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"),
					children: translateCategory(c, lang)
				}, c, false, {
					fileName: _jsxFileName,
					lineNumber: 33,
					columnNumber: 35
				}, this))]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 29,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-6 grid gap-4 sm:grid-cols-2 md:mt-8 md:gap-6 lg:grid-cols-3",
				children: isLoading ? Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PostCardSkeleton, {}, i, false, {
					fileName: _jsxFileName,
					lineNumber: 42,
					columnNumber: 24
				}, this)) : data?.map((p) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PostCard, { post: p }, p.id, false, {
					fileName: _jsxFileName,
					lineNumber: 42,
					columnNumber: 71
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 39,
				columnNumber: 7
			}, this),
			!isLoading && !data?.length && /* @__PURE__ */ (void 0)("div", {
				className: "mt-8 rounded-3xl border border-dashed p-14 text-center",
				children: [/* @__PURE__ */ (void 0)("p", {
					className: "font-display text-xl font-bold",
					children: t("experiences.empty")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 45,
					columnNumber: 11
				}, this), /* @__PURE__ */ (void 0)(Link, {
					to: "/create",
					className: "mt-2 inline-block font-semibold text-brand",
					children: t("experiences.shareFirst")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 48,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 44,
				columnNumber: 39
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 24,
		columnNumber: 10
	}, this);
}
//#endregion
export { Experiences as component };
