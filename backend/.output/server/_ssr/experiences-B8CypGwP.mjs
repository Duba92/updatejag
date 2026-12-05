import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as translateCategory, o as useLang, r as cn } from "./i18n-CISbAbA0.mjs";
import { f as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as BackButton } from "./BackButton-DP1jPEMJ.mjs";
import { r as POST_CATEGORIES } from "./constants-BTsVmUlN.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { u as postsQuery } from "./youtube-CIWwIE5_.mjs";
import { t as Route } from "./experiences-CpkDM0cK.mjs";
import { n as PostCardSkeleton, t as PostCard } from "./PostCard-Bh87dBP_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/experiences-B8CypGwP.js
var import_jsx_runtime = require_jsx_runtime();
function Experiences() {
	const { category } = Route.useSearch();
	const { t, lang } = useLang();
	const { data, isLoading } = useQuery(postsQuery({
		category,
		limit: 60
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-6 md:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, { fallbackTo: "/" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-extrabold md:text-4xl",
				children: category ? translateCategory(category, lang) : t("experiences.title")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: t("experiences.subtitle")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-6 md:px-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/experiences",
					search: {},
					className: cn("shrink-0 rounded-full px-4 py-2 text-sm font-semibold", !category ? "bg-primary text-primary-foreground" : "bg-secondary"),
					children: t("experiences.all")
				}), POST_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/experiences",
					search: { category: c },
					className: cn("shrink-0 rounded-full px-4 py-2 text-sm font-semibold", category === c ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"),
					children: translateCategory(c, lang)
				}, c))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-4 sm:grid-cols-2 md:mt-8 md:gap-6 lg:grid-cols-3",
				children: isLoading ? Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCardSkeleton, {}, i)) : data?.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post: p }, p.id))
			}),
			!isLoading && !data?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 rounded-3xl border border-dashed p-14 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-xl font-bold",
					children: t("experiences.empty")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/create",
					className: "mt-2 inline-block font-semibold text-brand",
					children: t("experiences.shareFirst")
				})]
			})
		]
	});
}
//#endregion
export { Experiences as component };
