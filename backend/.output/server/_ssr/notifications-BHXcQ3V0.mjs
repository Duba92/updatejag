import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { i as useLang } from "./i18n-Qhqxv8gE.mjs";
import { st as Bell } from "../_libs/lucide-react.mjs";
import { d as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useServerFn } from "./useServerFn-CFBSDb1o.mjs";
import { t as cn } from "./createSsrRpc-BWXbm156.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as getMyNotifications, f as markMyNotificationsRead, m as resolveMediaUrl } from "./media-CTxs-I1X.mjs";
import { s as useAuth } from "./auth-B2x2Gjzf.mjs";
import { t as UserAvatar } from "./UserAvatar-DCJo6NIG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notifications-BHXcQ3V0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/frontend/src/routes/_authenticated/notifications.tsx?tsr-split=component";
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
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "mx-auto max-w-2xl px-4 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
			className: "text-3xl font-extrabold",
			children: t("notifications.title")
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 62,
			columnNumber: 7
		}, this), isLoading ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "mt-6 h-40 animate-pulse rounded-3xl bg-muted" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 63,
			columnNumber: 20
		}, this) : !data?.length ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mt-8 rounded-3xl border border-dashed p-14 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bell, { className: "mx-auto h-10 w-10 text-muted-foreground" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 64,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-3 font-display text-lg font-bold",
					children: t("notifications.emptyTitle")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 65,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "text-sm text-muted-foreground",
					children: t("notifications.emptyDesc")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 68,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 63,
			columnNumber: 103
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
			className: "mt-6 divide-y rounded-3xl border bg-card",
			children: data.map((n) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
				className: cn("flex items-center gap-3 p-4", !n.read && "bg-accent/50"),
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(UserAvatar, {
						name: n.actor?.full_name || "Student",
						src: n.avatar
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 73,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "flex-1 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
								to: "/profile/$id",
								params: { id: n.actor_id },
								className: "font-semibold",
								children: n.actor?.full_name || "A student"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 75,
								columnNumber: 17
							}, this),
							" ",
							actionText(n.type),
							n.post && /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [
								" ",
								"·",
								" ",
								/* @__PURE__ */ (void 0)(Link, {
									to: "/posts/$id",
									params: { id: n.post.id },
									className: "text-brand",
									children: n.post.title
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 84,
									columnNumber: 21
								}, this)
							] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 81,
								columnNumber: 28
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 74,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "text-xs text-muted-foreground",
						children: new Date(n.created_at).toLocaleDateString()
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 91,
						columnNumber: 15
					}, this)
				]
			}, n.id, true, {
				fileName: _jsxFileName,
				lineNumber: 72,
				columnNumber: 26
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 71,
			columnNumber: 18
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 61,
		columnNumber: 10
	}, this);
}
//#endregion
export { Notifications as component };
