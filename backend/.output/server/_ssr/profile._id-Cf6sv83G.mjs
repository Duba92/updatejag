import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as translateAcademicYear, o as useLang, r as cn, t as Button } from "./i18n-CISbAbA0.mjs";
import { f as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { z as GraduationCap } from "../_libs/lucide-react.mjs";
import { t as BackButton } from "./BackButton-DP1jPEMJ.mjs";
import { h as resolveMediaUrl, v as supabase } from "./media-yKS8aMPn.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as useAuth } from "./auth-CDt9Ijb3.mjs";
import { i as bookmarksQuery, s as myDraftsQuery, u as postsQuery } from "./youtube-CIWwIE5_.mjs";
import { t as UserAvatar } from "./UserAvatar-BOmJA7MI.mjs";
import { t as PostCard } from "./PostCard-Bh87dBP_.mjs";
import { t as Route } from "./profile._id-DVmE8npn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile._id-Cf6sv83G.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Profile() {
	const { id } = Route.useParams();
	const { user } = useAuth();
	const { t, lang } = useLang();
	const isMe = user?.id === id;
	const [tab, setTab] = (0, import_react.useState)("posts");
	const { data: profile, isLoading } = useQuery({
		queryKey: ["profile", id],
		queryFn: async () => {
			const { data } = await supabase.from("profiles").select("*").eq("id", id).maybeSingle();
			return data ? {
				...data,
				avatar: await resolveMediaUrl(data.avatar_url)
			} : null;
		}
	});
	const { data: posts = [] } = useQuery(postsQuery({
		authorId: id,
		limit: 100
	}));
	const { data: saved = [] } = useQuery({
		...bookmarksQuery(id),
		enabled: isMe
	});
	const { data: drafts = [] } = useQuery({
		...myDraftsQuery(id),
		enabled: isMe
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mt-10 h-60 max-w-4xl animate-pulse rounded-3xl bg-muted" });
	if (!profile) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, { fallbackTo: "/" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-20 text-center text-muted-foreground",
			children: t("profile.notFound")
		})]
	});
	const list = tab === "photos" ? posts.filter((p) => p.images.length) : tab === "saved" ? saved : tab === "drafts" ? drafts : posts;
	const tabs = [
		{
			id: "posts",
			label: t("profile.tab.posts")
		},
		{
			id: "photos",
			label: t("profile.tab.photos")
		},
		...isMe ? [{
			id: "saved",
			label: t("profile.tab.saved")
		}, {
			id: "drafts",
			label: t("profile.tab.drafts")
		}] : []
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, { fallbackTo: "/" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-6 rounded-[2rem] bg-secondary p-6 md:flex-row md:items-center md:p-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserAvatar, {
						name: profile.full_name || "Student",
						src: profile.avatar,
						className: "h-24 w-24 text-2xl"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-3xl font-extrabold",
								children: profile.full_name || "JAG student"
							}),
							(profile.university || profile.department || profile.academic_year) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 flex items-center gap-2 text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-4 w-4" }), [
									profile.department,
									profile.university,
									profile.academic_year ? translateAcademicYear(profile.academic_year, lang) : null
								].filter(Boolean).join(" · ")]
							}),
							profile.bio && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-2xl",
								children: profile.bio
							}),
							profile.interests.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: profile.interests.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-background px-3 py-1 text-xs font-medium",
									children: i
								}, i))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex gap-6 text-sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: posts.length }),
									" ",
									t("profile.posts")
								] })
							})
						]
					}),
					isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/settings",
							children: t("profile.edit")
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 flex gap-2 overflow-x-auto",
				children: tabs.map((tabItem) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setTab(tabItem.id),
					className: cn("shrink-0 rounded-full px-4 py-2 text-sm font-semibold", tab === tabItem.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"),
					children: tabItem.label
				}, tabItem.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
				children: list.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post: p }, p.id))
			}),
			!list.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 rounded-3xl border border-dashed p-12 text-center text-muted-foreground",
				children: t("profile.empty")
			})
		]
	});
}
//#endregion
export { Profile as component };
