import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as translateCategory, o as useLang, r as cn } from "./i18n-CISbAbA0.mjs";
import { p as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as Search } from "../_libs/lucide-react.mjs";
import { t as BackButton } from "./BackButton-DP1jPEMJ.mjs";
import { r as POST_CATEGORIES } from "./constants-BTsVmUlN.mjs";
import { t as Input } from "./input-DwZ1GQLb.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { u as postsQuery } from "./youtube-CIWwIE5_.mjs";
import { n as PostCardSkeleton, t as PostCard } from "./PostCard-Bh87dBP_.mjs";
import { t as Route } from "./explore-D_62cbHw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/explore-BloQ0xhA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-6 md:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, { fallbackTo: "/" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-extrabold md:text-4xl",
				children: t("explore.title")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mt-4 md:mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: text,
					onChange: (e) => setText(e.target.value),
					placeholder: t("explore.placeholder"),
					type: "search",
					enterKeyHint: "search",
					className: "h-12 rounded-2xl pl-12 text-base md:h-14"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:mt-6 md:px-0",
				children: TABS.map((tabItem) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => navigate({ search: (p) => ({
						...p,
						tab: tabItem.id
					}) }),
					className: cn("shrink-0 rounded-full px-4 py-2 text-sm font-semibold", s.tab === tabItem.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"),
					children: t(tabItem.key)
				}, tabItem.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap items-center gap-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						"aria-label": "Sort",
						value: s.sort,
						onChange: (e) => navigate({ search: (p) => ({
							...p,
							sort: e.target.value
						}) }),
						className: "h-9 rounded-full border bg-background px-3",
						children: SORTS.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: o.id,
							children: t(o.key)
						}, o.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						"aria-label": t("create.categoryLabel"),
						value: s.category ?? "",
						onChange: (e) => navigate({ search: (p) => ({
							...p,
							category: e.target.value || void 0
						}) }),
						className: "h-9 rounded-full border bg-background px-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: t("explore.allCategories")
						}), POST_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: c,
							children: translateCategory(c, lang)
						}, c))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-muted-foreground",
						children: [
							list.length,
							" ",
							t("explore.results")
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-4 sm:grid-cols-2 md:mt-8 md:gap-6 lg:grid-cols-3",
				children: isLoading ? Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCardSkeleton, {}, i)) : list.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post: p }, p.id))
			}),
			!isLoading && !list.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 rounded-3xl border border-dashed p-14 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-xl font-bold",
					children: t("explore.emptyTitle")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-muted-foreground",
					children: t("explore.emptyDesc")
				})]
			})
		]
	});
}
//#endregion
export { Explore as component };
