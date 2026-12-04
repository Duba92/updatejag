import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { i as useLang, t as LanguageProvider } from "./i18n-Qhqxv8gE.mjs";
import { A as KeyRound, C as LogOut, G as Compass, P as House, Q as ChevronRight, a as User, d as ShieldCheck, et as Check, h as Search, l as SquarePen, p as Settings, q as Circle, st as Bell } from "../_libs/lucide-react.mjs";
import { _ as redirect, c as lazyRouteComponent, d as Link, f as useNavigate, h as useRouter, i as HeadContent, l as createFileRoute, o as createRouter, r as Scripts, s as Outlet, u as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useServerFn } from "./useServerFn-CFBSDb1o.mjs";
import { t as cn } from "./createSsrRpc-BWXbm156.mjs";
import { t as Button } from "./button-D99KYvl3.mjs";
import { t as Input } from "./input-CHNUU2oE.mjs";
import { t as Label } from "./label-BucpE7AM.mjs";
import { a as getMyAdminAccess } from "./admin.functions-CKA-BjIc.mjs";
import { i as QueryClientProvider, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
import { l as getMyUnreadCount } from "./media-CTxs-I1X.mjs";
import { c as useMyProfile, n as changeMyPassword, o as signOutAppUser, r as getCurrentAppUser, s as useAuth, t as AuthProvider } from "./auth-B2x2Gjzf.mjs";
import { t as Route$10 } from "./create-Cved5DqE.mjs";
import { t as Route$11 } from "./experiences-Di1y0rdT.mjs";
import { t as UserAvatar } from "./UserAvatar-DCJo6NIG.mjs";
import { t as Route$12 } from "./explore-ChhH91RF.mjs";
import { t as Route$13 } from "./posts._id-DdnPtCrK.mjs";
import { t as Route$14 } from "./profile._id-CWcBTnvO.mjs";
import { a as DropdownMenuItemIndicator, c as DropdownMenuRadioItem$1, d as DropdownMenuSubTrigger$1, f as DropdownMenuTrigger$1, i as DropdownMenuItem$1, l as DropdownMenuSeparator$1, n as DropdownMenuCheckboxItem$1, o as DropdownMenuLabel$1, r as DropdownMenuContent$1, s as DropdownMenuPortal, t as DropdownMenu$1, u as DropdownMenuSubContent$1 } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DvL0OVK8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var styles_default = "/assets/styles-gE-y8Ues.css";
var favicon_default = "/assets/favicon-B9ohvQz6.png";
var _jsxFileName$4 = "/app/applet/frontend/src/components/ui/sonner.tsx";
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	}, void 0, false, {
		fileName: _jsxFileName$4,
		lineNumber: 7,
		columnNumber: 5
	}, void 0);
};
var _jsxFileName$3 = "/app/applet/frontend/src/components/ui/dropdown-menu.tsx";
var DropdownMenu = DropdownMenu$1;
var DropdownMenuTrigger = DropdownMenuTrigger$1;
var DropdownMenuSubTrigger = import_react.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenuSubTrigger$1, {
	ref,
	className: cn("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronRight, { className: "ml-auto" }, void 0, false, {
		fileName: _jsxFileName$3,
		lineNumber: 37,
		columnNumber: 5
	}, void 0)]
}, void 0, true, {
	fileName: _jsxFileName$3,
	lineNumber: 27,
	columnNumber: 3
}, void 0));
DropdownMenuSubTrigger.displayName = DropdownMenuSubTrigger$1.displayName;
var DropdownMenuSubContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenuSubContent$1, {
	ref,
	className: cn("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}, void 0, false, {
	fileName: _jsxFileName$3,
	lineNumber: 47,
	columnNumber: 3
}, void 0));
DropdownMenuSubContent.displayName = DropdownMenuSubContent$1.displayName;
var DropdownMenuContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenuPortal, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenuContent$1, {
	ref,
	sideOffset,
	className: cn("z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}, void 0, false, {
	fileName: _jsxFileName$3,
	lineNumber: 64,
	columnNumber: 5
}, void 0) }, void 0, false, {
	fileName: _jsxFileName$3,
	lineNumber: 63,
	columnNumber: 3
}, void 0));
DropdownMenuContent.displayName = DropdownMenuContent$1.displayName;
var DropdownMenuItem = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenuItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0", inset && "pl-8", className),
	...props
}, void 0, false, {
	fileName: _jsxFileName$3,
	lineNumber: 84,
	columnNumber: 3
}, void 0));
DropdownMenuItem.displayName = DropdownMenuItem$1.displayName;
var DropdownMenuCheckboxItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenuCheckboxItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, { className: "h-4 w-4" }, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 110,
			columnNumber: 9
		}, void 0) }, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 109,
			columnNumber: 7
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName$3,
		lineNumber: 108,
		columnNumber: 5
	}, void 0), children]
}, void 0, true, {
	fileName: _jsxFileName$3,
	lineNumber: 100,
	columnNumber: 3
}, void 0));
DropdownMenuCheckboxItem.displayName = DropdownMenuCheckboxItem$1.displayName;
var DropdownMenuRadioItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenuRadioItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Circle, { className: "h-2 w-2 fill-current" }, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 133,
			columnNumber: 9
		}, void 0) }, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 132,
			columnNumber: 7
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName$3,
		lineNumber: 131,
		columnNumber: 5
	}, void 0), children]
}, void 0, true, {
	fileName: _jsxFileName$3,
	lineNumber: 123,
	columnNumber: 3
}, void 0));
DropdownMenuRadioItem.displayName = DropdownMenuRadioItem$1.displayName;
var DropdownMenuLabel = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenuLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
	...props
}, void 0, false, {
	fileName: _jsxFileName$3,
	lineNumber: 147,
	columnNumber: 3
}, void 0));
DropdownMenuLabel.displayName = DropdownMenuLabel$1.displayName;
var DropdownMenuSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenuSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}, void 0, false, {
	fileName: _jsxFileName$3,
	lineNumber: 163,
	columnNumber: 3
}, void 0));
DropdownMenuSeparator.displayName = DropdownMenuSeparator$1.displayName;
var DropdownMenuShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: cn("ml-auto text-xs tracking-widest opacity-60", className),
		...props
	}, void 0, false, {
		fileName: _jsxFileName$3,
		lineNumber: 176,
		columnNumber: 5
	}, void 0);
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
var jag_logo_default = "/assets/jag-logo-m6MwTK-r.jpg";
var _jsxFileName$2 = "/app/applet/frontend/src/components/jag/Logo.tsx";
function Logo({ className, inverted }) {
	const { t } = useLang();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
		to: "/",
		className: cn("inline-flex min-w-0 items-center gap-2.5", className),
		"aria-label": "JAG home",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
			src: jag_logo_default,
			alt: "JAG Students Association logo",
			width: 40,
			height: 40,
			className: "h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-background"
		}, void 0, false, {
			fileName: _jsxFileName$2,
			lineNumber: 21,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "min-w-0 leading-tight",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: cn("block font-display text-xl font-extrabold", inverted ? "text-primary-foreground" : "text-primary"),
				children: t("brand.short")
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 29,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: cn("hidden truncate text-[10px] font-medium sm:block", inverted ? "text-primary-foreground/70" : "text-muted-foreground"),
				children: t("brand.full")
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 37,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$2,
			lineNumber: 28,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$2,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
var _jsxFileName$1 = "/app/applet/frontend/src/components/jag/SiteChrome.tsx";
function useUnread() {
	const { user } = useAuth();
	const loadUnread = useServerFn(getMyUnreadCount);
	return useQuery({
		queryKey: ["unread", user?.id],
		enabled: !!user,
		queryFn: loadUnread,
		refetchInterval: 3e4
	}).data ?? 0;
}
function useAdminMenuVisible() {
	const { user } = useAuth();
	const loadAccess = useServerFn(getMyAdminAccess);
	const q = useQuery({
		queryKey: ["admin-access", user?.id],
		enabled: !!user,
		queryFn: loadAccess
	});
	return Boolean(q.data?.isAdmin || q.data && !q.data.hasAnyAdmin);
}
var NAV = [
	{
		to: "/",
		key: "nav.home"
	},
	{
		to: "/explore",
		key: "nav.explore"
	},
	{
		to: "/experiences",
		key: "nav.experiences"
	}
];
function LangToggle({ className }) {
	const { lang, setLang } = useLang();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
		onClick: () => setLang(lang === "om" ? "en" : "om"),
		className: cn("rounded-full border px-2.5 py-1 text-[11px] font-bold text-muted-foreground hover:text-foreground", className),
		"aria-label": "Switch language / Jijjiiri afaan",
		children: lang === "om" ? "EN" : "OM"
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 65,
		columnNumber: 5
	}, this);
}
function SiteHeader() {
	const { user, ready, refresh } = useAuth();
	const { data: me } = useMyProfile();
	const { t } = useLang();
	const unread = useUnread();
	const showAdmin = useAdminMenuVisible();
	const navigate = useNavigate();
	const signOut = useServerFn(signOutAppUser);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("header", {
		className: "sticky top-0 z-40 border-b bg-background/85 backdrop-blur",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto grid h-14 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 md:h-16 lg:flex lg:gap-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Logo, {}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 89,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
					className: "hidden shrink-0 items-center gap-1 lg:flex",
					children: NAV.map((n) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
						to: n.to,
						activeOptions: { exact: true },
						className: "rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground",
						activeProps: { className: "bg-accent text-accent-foreground" },
						children: t(n.key)
					}, n.to, false, {
						fileName: _jsxFileName$1,
						lineNumber: 92,
						columnNumber: 13
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 90,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "ml-auto flex shrink-0 items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LangToggle, {}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 104,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
							variant: "ghost",
							size: "icon",
							"aria-label": t("nav.search"),
							onClick: () => navigate({
								to: "/explore",
								search: {
									q: "",
									tab: "all",
									sort: "latest"
								}
							}),
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Search, {}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 116,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 105,
							columnNumber: 11
						}, this),
						ready && user ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
								to: "/notifications",
								"aria-label": t("nav.notifications"),
								className: "relative hidden h-9 w-9 place-items-center rounded-md hover:bg-accent md:grid",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bell, { className: "h-4 w-4" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 125,
									columnNumber: 17
								}, this), unread > 0 && /* @__PURE__ */ (void 0)("span", {
									className: "absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-brand-foreground",
									children: unread
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 127,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 120,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								variant: "brand",
								size: "sm",
								asChild: true,
								className: "hidden md:inline-flex",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
									to: "/create",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SquarePen, {}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 139,
											columnNumber: 19
										}, this),
										" ",
										t("nav.createPost")
									]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 138,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 132,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenuTrigger, {
								"aria-label": t("nav.account"),
								className: "rounded-full",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(UserAvatar, {
									name: me?.full_name || "Me",
									src: me?.avatar
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 147,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 143,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenuContent, {
								align: "end",
								className: "w-48",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenuItem, {
										onClick: () => navigate({
											to: "/profile/$id",
											params: { id: user.id }
										}),
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(User, {}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 155,
												columnNumber: 21
											}, this),
											" ",
											t("nav.myProfile")
										]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 150,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenuItem, {
										onClick: () => navigate({ to: "/settings" }),
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Settings, {}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 160,
												columnNumber: 21
											}, this),
											" ",
											t("nav.editProfile")
										]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 157,
										columnNumber: 19
									}, this),
									showAdmin && /* @__PURE__ */ (void 0)(DropdownMenuItem, {
										onClick: () => navigate({ to: "/admin" }),
										children: [
											/* @__PURE__ */ (void 0)(ShieldCheck, {}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 166,
												columnNumber: 23
											}, this),
											" ",
											t("nav.admin")
										]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 163,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenuSeparator, {}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 169,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DropdownMenuItem, {
										onClick: async () => {
											try {
												await signOut();
												await refresh();
												navigate({ to: "/" });
											} catch (error) {
												toast.error(error instanceof Error ? error.message : "Sign-out failed.");
											}
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LogOut, {}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 185,
												columnNumber: 21
											}, this),
											" ",
											t("nav.logout")
										]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 170,
										columnNumber: 19
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 149,
								columnNumber: 17
							}, this)] }, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 142,
								columnNumber: 15
							}, this)
						] }, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 119,
							columnNumber: 13
						}, this) : ready ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
							variant: "brand",
							size: "sm",
							asChild: true,
							className: "hidden md:inline-flex",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
								to: "/auth",
								children: t("nav.loginSignup")
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 197,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 191,
							columnNumber: 13
						}, this) : null
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 103,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 88,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 87,
		columnNumber: 5
	}, this);
}
function BottomNav() {
	const { user } = useAuth();
	const { t } = useLang();
	const unread = useUnread();
	const item = "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-semibold text-muted-foreground active:scale-95 transition";
	const active = { className: "text-brand" };
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
		className: "fixed inset-x-0 bottom-0 z-40 flex border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
				to: "/",
				activeOptions: { exact: true },
				className: item,
				activeProps: active,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(House, { className: "h-5 w-5" }, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 221,
					columnNumber: 9
				}, this), t("nav.home")]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 215,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
				to: "/explore",
				search: {
					q: "",
					tab: "all",
					sort: "latest"
				},
				className: item,
				activeProps: active,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Compass, { className: "h-5 w-5" }, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 230,
					columnNumber: 9
				}, this), t("nav.explore")]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 224,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
				to: "/create",
				className: item,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "-mt-5 grid h-12 w-12 place-items-center rounded-full bg-brand text-brand-foreground shadow-lift",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SquarePen, { className: "h-5 w-5" }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 235,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 234,
					columnNumber: 9
				}, this), t("nav.create")]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 233,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
				to: "/notifications",
				className: `${item} relative`,
				activeProps: active,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bell, { className: "h-5 w-5" }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 244,
						columnNumber: 9
					}, this),
					t("nav.alerts"),
					unread > 0 && /* @__PURE__ */ (void 0)("span", { className: "absolute right-[30%] top-1 h-2 w-2 rounded-full bg-brand" }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 247,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 239,
				columnNumber: 7
			}, this),
			user ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
				to: "/profile/$id",
				params: { id: user.id },
				className: item,
				activeProps: active,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(User, { className: "h-5 w-5" }, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 257,
					columnNumber: 11
				}, this), t("nav.profile")]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 251,
				columnNumber: 9
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
				to: "/auth",
				className: item,
				activeProps: active,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(User, { className: "h-5 w-5" }, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 262,
					columnNumber: 11
				}, this), t("nav.login")]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 261,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 214,
		columnNumber: 5
	}, this);
}
function SiteFooter() {
	const { t } = useLang();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("footer", {
		className: "mt-24 bg-primary pb-24 text-primary-foreground md:pb-0",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Logo, { inverted: true }, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 276,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-4 max-w-xs text-sm text-primary-foreground/75",
					children: t("footer.desc")
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 277,
					columnNumber: 11
				}, this)] }, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 275,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "font-semibold",
						children: "JAG"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 282,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
						className: "mt-3 space-y-2 text-primary-foreground/75",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
								to: "/about",
								className: "hover:text-primary-foreground",
								children: t("footer.about")
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 285,
								columnNumber: 15
							}, this) }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 284,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
								to: "/about",
								hash: "guidelines",
								className: "hover:text-primary-foreground",
								children: t("footer.guidelines")
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 290,
								columnNumber: 15
							}, this) }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 289,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
								to: "/about",
								hash: "privacy",
								className: "hover:text-primary-foreground",
								children: t("footer.privacy")
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 299,
								columnNumber: 15
							}, this) }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 298,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 283,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 281,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "font-semibold",
						children: t("footer.contact")
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 310,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-3 text-primary-foreground/75",
						children: "hello@jag.community"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 311,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 309,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 274,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "border-t border-primary-foreground/10 py-5 text-center text-xs text-primary-foreground/60",
			children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" ",
				t("footer.copyright")
			]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 314,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 273,
		columnNumber: 5
	}, this);
}
var _jsxFileName = "/app/applet/frontend/src/routes/__root.tsx";
function NotFoundComponent() {
	const { t } = useLang();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 32,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: t("error.notFound")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 33,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: t("error.notFoundDesc")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 36,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: t("error.goHome")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 40,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 39,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 31,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 30,
		columnNumber: 5
	}, this);
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	const { t } = useLang();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: t("error.failedLoad")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 60,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: t("error.notFoundDesc")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 63,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: t("error.tryAgain")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 67,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: t("error.goHome")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 76,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 66,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 59,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 58,
		columnNumber: 5
	}, this);
}
function ForcePasswordChangeGate() {
	const { user, refresh } = useAuth();
	const { t } = useLang();
	const updatePassword = useServerFn(changeMyPassword);
	const signOut = useServerFn(signOutAppUser);
	const [currentPassword, setCurrentPassword] = (0, import_react.useState)("");
	const [newPassword, setNewPassword] = (0, import_react.useState)("");
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const [formError, setFormError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	if (!user?.mustChangePassword) return null;
	const submit = async (e) => {
		e.preventDefault();
		setFormError("");
		if (newPassword.length < 8) {
			setFormError(t("pw.tooShort"));
			return;
		}
		if (newPassword !== confirmPassword) {
			setFormError(t("pw.mismatch"));
			return;
		}
		setBusy(true);
		try {
			await updatePassword({ data: {
				currentPassword,
				newPassword
			} });
			setCurrentPassword("");
			setNewPassword("");
			setConfirmPassword("");
			toast.success(t("pw.updated"));
			await refresh();
		} catch (err) {
			setFormError(err instanceof Error ? err.message : "Could not update password.");
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "force-pw-title",
		className: "fixed inset-0 z-[70] flex items-center justify-center bg-background/95 p-4 backdrop-blur-sm",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "w-full max-w-md rounded-3xl border bg-card p-6 shadow-lift sm:p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand/10 text-brand",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(KeyRound, { className: "h-5 w-5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 140,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 139,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
						id: "force-pw-title",
						className: "text-lg font-extrabold",
						children: t("pw.forceTitle")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 143,
						columnNumber: 13
					}, this) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 142,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 138,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-3 text-sm text-muted-foreground",
					children: t("pw.forceDesc")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 148,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
					onSubmit: submit,
					className: "mt-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
							htmlFor: "force-cur-pw",
							children: t("pw.current")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 154,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
							id: "force-cur-pw",
							type: "password",
							required: true,
							autoComplete: "current-password",
							value: currentPassword,
							onChange: (e) => setCurrentPassword(e.target.value)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 155,
							columnNumber: 13
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 153,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
							htmlFor: "force-new-pw",
							children: t("pw.new")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 165,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
							id: "force-new-pw",
							type: "password",
							required: true,
							minLength: 8,
							maxLength: 128,
							autoComplete: "new-password",
							value: newPassword,
							onChange: (e) => setNewPassword(e.target.value)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 166,
							columnNumber: 13
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 164,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
							htmlFor: "force-confirm-pw",
							children: t("pw.confirm")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 178,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
							id: "force-confirm-pw",
							type: "password",
							required: true,
							minLength: 8,
							maxLength: 128,
							autoComplete: "new-password",
							value: confirmPassword,
							onChange: (e) => setConfirmPassword(e.target.value)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 179,
							columnNumber: 13
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 177,
							columnNumber: 11
						}, this),
						formError && /* @__PURE__ */ (void 0)("p", {
							role: "alert",
							className: "text-sm text-destructive",
							children: formError
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 192,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
							type: "submit",
							variant: "brand",
							className: "w-full",
							disabled: busy,
							children: busy ? t("pw.saving") : t("pw.submit")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 197,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
							type: "button",
							variant: "ghost",
							size: "sm",
							className: "w-full",
							disabled: busy,
							onClick: async () => {
								await signOut();
								await refresh();
							},
							children: t("nav.logout")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 205,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 152,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 137,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 131,
		columnNumber: 5
	}, this);
}
var Route$9 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "JAG Students Association — Your Experience Can Guide Someone" },
			{
				name: "description",
				content: "JAG iddoo barattoonni Yuunivarsiitii Haramayaa muuxannoo dhugaa, qajeelfama, suuraa fi viidiyoo walif qoodanii wal gargaaran."
			},
			{
				property: "og:title",
				content: "JAG — Muuxannoon Kee Nama Tokkoof Qajeelfama Ta'a"
			},
			{
				property: "og:description",
				content: "Muuxannoo dhugaa barattootaa, dhaloota itti aanuuf qoodame."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: favicon_default,
				type: "image/png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("html", {
		lang: "om",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("head", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HeadContent, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 279,
			columnNumber: 9
		}, this) }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 278,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Scripts, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 283,
			columnNumber: 9
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 281,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 277,
		columnNumber: 5
	}, this);
}
function RootComponent() {
	const { queryClient } = Route$9.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AuthProvider, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LanguageProvider, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex min-h-screen flex-col font-sans",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SiteHeader, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 298,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
					className: "flex-1",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Outlet, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 300,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 299,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SiteFooter, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 302,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BottomNav, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 303,
					columnNumber: 13
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 297,
			columnNumber: 11
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ForcePasswordChangeGate, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 305,
			columnNumber: 11
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 296,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Toaster$1, {
			richColors: true,
			position: "top-center"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 307,
			columnNumber: 9
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 295,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 293,
		columnNumber: 5
	}, this);
}
var $$splitComponentImporter$6 = () => import("./routes-CwX_adk5.mjs");
var Route$8 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "JAG Students Association — Your Experience Can Guide Someone" },
		{
			name: "description",
			content: "Muuxannoo dhugaa, qajeelfama, suuraa fi viidiyoo barattoota Yuunivarsiitii Haramayaa."
		},
		{
			property: "og:title",
			content: "JAG — Muuxannoon Kee Nama Tokkoof Qajeelfama Ta'a"
		},
		{
			property: "og:description",
			content: "Muuxannoo dhugaa barattoota yuunivarsiitii, dhaloota itti aanuuf qoodaman."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./route-BdFOafwE.mjs");
var Route$7 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: async () => {
		if (!await getCurrentAppUser()) throw redirect({ to: "/auth" });
	},
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./about-gAr6E3Q5.mjs");
var Route$6 = createFileRoute("/about")({
	head: () => ({ meta: [
		{ title: "About JAG — Jatani Ali History & Students Association" },
		{
			name: "description",
			content: "The complete history, educational advice, and leadership model of Major Jatani Ali Tandhu for members of JAG Students Association."
		},
		{
			property: "og:title",
			content: "About JAG — History of Jatani Ali"
		},
		{
			property: "og:description",
			content: "Learn the full story of Major Jatani Ali Tandhu and his call to educate our children: Ilmaan teessani barsiifadhaa!"
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./auth-DBLnrqy1.mjs");
var Route$5 = createFileRoute("/auth")({
	head: () => ({ meta: [
		{ title: "Join JAG — Sign in with your phone" },
		{
			name: "description",
			content: "Sign in or create your JAG account with your phone number and password. For Haramaya University students."
		},
		{
			property: "og:title",
			content: "Join JAG"
		},
		{
			property: "og:description",
			content: "Share your experience. Guide someone."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./admin-CO_yG6hm.mjs");
var Route$4 = createFileRoute("/_authenticated/admin")({
	head: () => ({ meta: [{ title: "Association Admin — JAG" }, {
		name: "description",
		content: "Manage JAG semesters, contribution verifications, and Telegram notifications."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./notifications-BHXcQ3V0.mjs");
var Route$3 = createFileRoute("/_authenticated/notifications")({
	head: () => ({ meta: [
		{ title: "Notifications — JAG" },
		{
			name: "description",
			content: "Your JAG notifications."
		},
		{
			property: "og:title",
			content: "Notifications — JAG"
		},
		{
			property: "og:description",
			content: "Your JAG notifications."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./settings-PpZ5PgSX.mjs");
var Route$2 = createFileRoute("/_authenticated/settings")({
	head: () => ({ meta: [
		{ title: "Your profile — JAG" },
		{
			name: "description",
			content: "Edit your JAG student profile."
		},
		{
			property: "og:title",
			content: "Your profile — JAG"
		},
		{
			property: "og:description",
			content: "Edit your JAG student profile."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var Route$1 = createFileRoute("/api/telegram/cron")({ server: { handlers: {
	GET: async ({ request }) => {
		const { handleTelegramCronRequest } = await import("./telegram-cron.server-BmS_c3Dp.mjs");
		return handleTelegramCronRequest(request);
	},
	POST: async ({ request }) => {
		const { handleTelegramCronRequest } = await import("./telegram-cron.server-BmS_c3Dp.mjs");
		return handleTelegramCronRequest(request);
	}
} } });
var Route = createFileRoute("/api/telegram/webhook")({ server: { handlers: { POST: async ({ request }) => {
	const { handleTelegramWebhookRequest } = await import("./telegram-bot.server-Ha4kdz82.mjs");
	return handleTelegramWebhookRequest(request);
} } } });
var IndexRoute = Route$8.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$9
});
var AuthenticatedRouteRoute = Route$7.update({
	id: "/_authenticated",
	getParentRoute: () => Route$9
});
var AboutRoute = Route$6.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$9
});
var AuthRoute = Route$5.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$9
});
var ExperiencesRoute = Route$11.update({
	id: "/experiences",
	path: "/experiences",
	getParentRoute: () => Route$9
});
var ExploreRoute = Route$12.update({
	id: "/explore",
	path: "/explore",
	getParentRoute: () => Route$9
});
var AuthenticatedAdminRoute = Route$4.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedCreateRoute = Route$10.update({
	id: "/create",
	path: "/create",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedNotificationsRoute = Route$3.update({
	id: "/notifications",
	path: "/notifications",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedSettingsRoute = Route$2.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => AuthenticatedRouteRoute
});
var PostsIdRoute = Route$13.update({
	id: "/posts/$id",
	path: "/posts/$id",
	getParentRoute: () => Route$9
});
var ProfileIdRoute = Route$14.update({
	id: "/profile/$id",
	path: "/profile/$id",
	getParentRoute: () => Route$9
});
var ApiTelegramCronRoute = Route$1.update({
	id: "/api/telegram/cron",
	path: "/api/telegram/cron",
	getParentRoute: () => Route$9
});
var ApiTelegramWebhookRoute = Route.update({
	id: "/api/telegram/webhook",
	path: "/api/telegram/webhook",
	getParentRoute: () => Route$9
});
var AuthenticatedRouteRouteChildren = {
	AuthenticatedAdminRoute,
	AuthenticatedCreateRoute,
	AuthenticatedNotificationsRoute,
	AuthenticatedSettingsRoute
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren),
	AboutRoute,
	AuthRoute,
	ExperiencesRoute,
	ExploreRoute,
	PostsIdRoute,
	ProfileIdRoute,
	ApiTelegramCronRoute,
	ApiTelegramWebhookRoute
};
var routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
