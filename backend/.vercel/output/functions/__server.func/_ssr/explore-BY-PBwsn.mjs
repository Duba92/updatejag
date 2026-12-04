import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { i as useLang, r as translateCategory } from "./i18n-Qhqxv8gE.mjs";
import { h as Search } from "../_libs/lucide-react.mjs";
import { r as POST_CATEGORIES } from "./constants-BTsVmUlN.mjs";
import { f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./createSsrRpc-BWXbm156.mjs";
import { t as Input } from "./input-CHNUU2oE.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { l as postsQuery } from "./youtube-B9TTbTcK.mjs";
import { n as PostCardSkeleton, t as PostCard } from "./PostCard-qIwFMQfk.mjs";
import { t as Route } from "./explore-ChhH91RF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/explore-BY-PBwsn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/frontend/src/routes/explore.tsx?tsr-split=component";
var TABS = [
	{
		id: "all",
		key: "explore.tab.all"
	},
	{
		id: "experiences",
		key: "explore.tab.experiences"
	},
	{
		id: "photos",
		key: "explore.tab.photos"
	},
	{
		id: "videos",
		key: "explore.tab.videos"
	}
];
var SORTS = [
	{
		id: "latest",
		key: "explore.sort.latest"
	},
	{
		id: "popular",
		key: "explore.sort.popular"
	},
	{
		id: "liked",
		key: "explore.sort.liked"
	},
	{
		id: "viewed",
		key: "explore.sort.viewed"
	}
];
function Explore() {
	const s = Route.useSearch();
	const { t, lang } = useLang();
	const navigate = useNavigate({ from: "/explore" });
	const [text, setText] = (0, import_react.useState)(s.q);
	(0, import_react.useEffect)(() => {
		const timer = setTimeout(() => {
			if (text !== s.q) navigate({
				search: (p) => ({
					...p,
					q: text
				}),
				replace: true
			});
		}, 350);
		return () => clearTimeout(timer);
	}, [
		text,
		s.q,
		navigate
	]);
	const { data, isLoading } = useQuery(postsQuery({
		search: s.q || void 0,
		category: s.category,
		limit: 100
	}));
	let list = data ?? [];
	if (s.tab === "photos") list = list.filter((p) => p.images.length);
	if (s.tab === "videos") list = list.filter((p) => p.youtube_id);
	if (s.sort === "liked") list = [...list].sort((a, b) => b.likeCount - a.likeCount);
	if (s.sort === "viewed") list = [...list].sort((a, b) => b.view_count - a.view_count);
	if (s.sort === "popular") list = [...list].sort((a, b) => b.view_count + b.likeCount * 5 + b.commentCount * 3 - (a.view_count + a.likeCount * 5 + a.commentCount * 3));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "mx-auto max-w-6xl px-4 py-6 md:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
				className: "text-2xl font-extrabold md:text-4xl",
				children: t("explore.title")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 81,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "relative mt-4 md:mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Search, { className: "absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 85,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
					value: text,
					onChange: (e) => setText(e.target.value),
					placeholder: t("explore.placeholder"),
					type: "search",
					enterKeyHint: "search",
					className: "h-12 rounded-2xl pl-12 text-base md:h-14"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 86,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 84,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:mt-6 md:px-0",
				children: TABS.map((tabItem) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
					onClick: () => navigate({ search: (p) => ({
						...p,
						tab: tabItem.id
					}) }),
					className: cn("shrink-0 rounded-full px-4 py-2 text-sm font-semibold", s.tab === tabItem.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"),
					children: t(tabItem.key)
				}, tabItem.id, false, {
					fileName: _jsxFileName,
					lineNumber: 89,
					columnNumber: 30
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 88,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-4 flex flex-wrap items-center gap-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("select", {
						"aria-label": "Sort",
						value: s.sort,
						onChange: (e) => navigate({ search: (p) => ({
							...p,
							sort: e.target.value
						}) }),
						className: "h-9 rounded-full border bg-background px-3",
						children: SORTS.map((o) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
							value: o.id,
							children: t(o.key)
						}, o.id, false, {
							fileName: _jsxFileName,
							lineNumber: 105,
							columnNumber: 27
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 99,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("select", {
						"aria-label": t("create.categoryLabel"),
						value: s.category ?? "",
						onChange: (e) => navigate({ search: (p) => ({
							...p,
							category: e.target.value || void 0
						}) }),
						className: "h-9 rounded-full border bg-background px-3",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
							value: "",
							children: t("explore.allCategories")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 115,
							columnNumber: 11
						}, this), POST_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
							value: c,
							children: translateCategory(c, lang)
						}, c, false, {
							fileName: _jsxFileName,
							lineNumber: 116,
							columnNumber: 37
						}, this))]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 109,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "text-muted-foreground",
						children: [
							list.length,
							" ",
							t("explore.results")
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 120,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 98,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-6 grid gap-4 sm:grid-cols-2 md:mt-8 md:gap-6 lg:grid-cols-3",
				children: isLoading ? Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PostCardSkeleton, {}, i, false, {
					fileName: _jsxFileName,
					lineNumber: 127,
					columnNumber: 24
				}, this)) : list.map((p) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PostCard, { post: p }, p.id, false, {
					fileName: _jsxFileName,
					lineNumber: 127,
					columnNumber: 70
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 124,
				columnNumber: 7
			}, this),
			!isLoading && !list.length && /* @__PURE__ */ (void 0)("div", {
				className: "mt-8 rounded-3xl border border-dashed p-14 text-center",
				children: [/* @__PURE__ */ (void 0)("p", {
					className: "font-display text-xl font-bold",
					children: t("explore.emptyTitle")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 130,
					columnNumber: 11
				}, this), /* @__PURE__ */ (void 0)("p", {
					className: "mt-1 text-muted-foreground",
					children: t("explore.emptyDesc")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 133,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 129,
				columnNumber: 38
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 80,
		columnNumber: 10
	}, this);
}
//#endregion
export { Explore as component };
