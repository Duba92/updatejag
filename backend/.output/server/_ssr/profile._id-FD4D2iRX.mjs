import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { i as useLang, n as translateAcademicYear } from "./i18n-Qhqxv8gE.mjs";
import { R as GraduationCap } from "../_libs/lucide-react.mjs";
import { d as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./createSsrRpc-BWXbm156.mjs";
import { t as Button } from "./button-D99KYvl3.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { _ as supabase, m as resolveMediaUrl } from "./media-CTxs-I1X.mjs";
import { s as useAuth } from "./auth-B2x2Gjzf.mjs";
import { l as postsQuery, o as myDraftsQuery, r as bookmarksQuery } from "./youtube-B9TTbTcK.mjs";
import { t as UserAvatar } from "./UserAvatar-DCJo6NIG.mjs";
import { t as PostCard } from "./PostCard-qIwFMQfk.mjs";
import { t as Route } from "./profile._id-CWcBTnvO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile._id-FD4D2iRX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/frontend/src/routes/profile.$id.tsx?tsr-split=component";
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
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "mx-auto mt-10 h-60 max-w-4xl animate-pulse rounded-3xl bg-muted" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 61,
		columnNumber: 25
	}, this);
	if (!profile) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
		className: "py-24 text-center text-muted-foreground",
		children: t("profile.notFound")
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 62,
		columnNumber: 24
	}, this);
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
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "mx-auto max-w-6xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex flex-col gap-6 rounded-[2rem] bg-secondary p-6 md:flex-row md:items-center md:p-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(UserAvatar, {
						name: profile.full_name || "Student",
						src: profile.avatar,
						className: "h-24 w-24 text-2xl"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 81,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
								className: "text-3xl font-extrabold",
								children: profile.full_name || "JAG student"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 83,
								columnNumber: 11
							}, this),
							(profile.university || profile.department || profile.academic_year) && /* @__PURE__ */ (void 0)("p", {
								className: "mt-1 flex items-center gap-2 text-muted-foreground",
								children: [/* @__PURE__ */ (void 0)(GraduationCap, { className: "h-4 w-4" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 87,
									columnNumber: 15
								}, this), [
									profile.department,
									profile.university,
									profile.academic_year ? translateAcademicYear(profile.academic_year, lang) : null
								].filter(Boolean).join(" · ")]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 86,
								columnNumber: 83
							}, this),
							profile.bio && /* @__PURE__ */ (void 0)("p", {
								className: "mt-3 max-w-2xl",
								children: profile.bio
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 90,
								columnNumber: 27
							}, this),
							profile.interests.length > 0 && /* @__PURE__ */ (void 0)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: profile.interests.map((i) => /* @__PURE__ */ (void 0)("span", {
									className: "rounded-full bg-background px-3 py-1 text-xs font-medium",
									children: i
								}, i, false, {
									fileName: _jsxFileName,
									lineNumber: 92,
									columnNumber: 43
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 91,
								columnNumber: 44
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-4 flex gap-6 text-sm",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("b", { children: posts.length }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 98,
										columnNumber: 15
									}, this),
									" ",
									t("profile.posts")
								] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 97,
									columnNumber: 13
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 96,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 82,
						columnNumber: 9
					}, this),
					isMe && /* @__PURE__ */ (void 0)(Button, {
						variant: "outline",
						asChild: true,
						children: /* @__PURE__ */ (void 0)(Link, {
							to: "/settings",
							children: t("profile.edit")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 103,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 102,
						columnNumber: 18
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 80,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-8 flex gap-2 overflow-x-auto",
				children: tabs.map((tabItem) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
					onClick: () => setTab(tabItem.id),
					className: cn("shrink-0 rounded-full px-4 py-2 text-sm font-semibold", tab === tabItem.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"),
					children: tabItem.label
				}, tabItem.id, false, {
					fileName: _jsxFileName,
					lineNumber: 107,
					columnNumber: 30
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 106,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
				children: list.map((p) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PostCard, { post: p }, p.id, false, {
					fileName: _jsxFileName,
					lineNumber: 112,
					columnNumber: 24
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 111,
				columnNumber: 7
			}, this),
			!list.length && /* @__PURE__ */ (void 0)("p", {
				className: "mt-6 rounded-3xl border border-dashed p-12 text-center text-muted-foreground",
				children: t("profile.empty")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 114,
				columnNumber: 24
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 79,
		columnNumber: 10
	}, this);
}
//#endregion
export { Profile as component };
