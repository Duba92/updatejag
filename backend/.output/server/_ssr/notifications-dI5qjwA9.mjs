import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { o as useLang, r as cn } from "./i18n-CISbAbA0.mjs";
import { f as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { lt as Bell } from "../_libs/lucide-react.mjs";
import { t as BackButton } from "./BackButton-DP1jPEMJ.mjs";
import { t as useServerFn } from "./useServerFn-CFBSDb1o.mjs";
import { c as getMyNotifications, h as resolveMediaUrl, p as markMyNotificationsRead } from "./media-yKS8aMPn.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { s as useAuth } from "./auth-CDt9Ijb3.mjs";
import { t as UserAvatar } from "./UserAvatar-BOmJA7MI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notifications-dI5qjwA9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Notifications() {
	const { user } = useAuth();
	const { t } = useLang();
	const qc = useQueryClient();
	const loadNotifications = useServerFn(getMyNotifications);
	const markRead = useServerFn(markMyNotificationsRead);
	const actionText = (type) => {
		if (type === "like") return t("notifications.like");
		if (type === "comment") return t("notifications.comment");
		if (type === "reply") return t("notifications.reply");
		return type;
	};
	const { data, isLoading } = useQuery({
		queryKey: ["notifications", user?.id],
		enabled: !!user,
		refetchInterval: 3e4,
		queryFn: async () => {
			const notifications = await loadNotifications();
			return Promise.all(notifications.map(async (n) => ({
				...n,
				avatar: await resolveMediaUrl(n.actor?.avatar_url)
			})));
		}
	});
	(0, import_react.useEffect)(() => {
		if (!data?.some((n) => !n.read)) return;
		const timer = setTimeout(async () => {
			try {
				await markRead();
				qc.invalidateQueries({ queryKey: ["unread"] });
				qc.invalidateQueries({ queryKey: ["notifications"] });
			} catch (error) {
				toast.error(error instanceof Error ? error.message : "Notifications could not be marked as read.");
			}
		}, 1500);
		return () => clearTimeout(timer);
	}, [
		data,
		user,
		qc,
		markRead
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-2xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, { fallbackTo: "/" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-extrabold",
				children: t("notifications.title")
			}),
			isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 h-40 animate-pulse rounded-3xl bg-muted" }) : !data?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 rounded-3xl border border-dashed p-14 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "mx-auto h-10 w-10 text-muted-foreground" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 font-display text-lg font-bold",
						children: t("notifications.emptyTitle")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: t("notifications.emptyDesc")
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 divide-y rounded-3xl border bg-card",
				children: data.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: cn("flex items-center gap-3 p-4", !n.read && "bg-accent/50"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserAvatar, {
							name: n.actor?.full_name || "Student",
							src: n.avatar
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex-1 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/profile/$id",
									params: { id: n.actor_id },
									className: "font-semibold",
									children: n.actor?.full_name || "A student"
								}),
								" ",
								actionText(n.type),
								n.post && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									" ",
									"·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/posts/$id",
										params: { id: n.post.id },
										className: "text-brand",
										children: n.post.title
									})
								] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted-foreground",
							children: new Date(n.created_at).toLocaleDateString()
						})
					]
				}, n.id))
			})
		]
	});
}
//#endregion
export { Notifications as component };
