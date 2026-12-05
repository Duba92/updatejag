import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as LanguageProvider, o as useLang, r as cn, t as Button } from "./i18n-CISbAbA0.mjs";
import { c as Outlet, d as createRootRouteWithContext, f as Link, g as useRouter, i as HeadContent, l as lazyRouteComponent, p as useNavigate, r as Scripts, s as createRouter, u as createFileRoute, v as redirect } from "../_libs/@tanstack/react-router+[...].mjs";
import { $ as ChevronRight, A as KeyRound, C as LogOut, F as House, K as Compass, a as User, d as ShieldCheck, h as Search, l as SquarePen, lt as Bell, nt as Check, p as Settings, q as Circle } from "../_libs/lucide-react.mjs";
import { t as useServerFn } from "./useServerFn-CFBSDb1o.mjs";
import { t as Input } from "./input-DwZ1GQLb.mjs";
import { t as Label } from "./label-Bc8uF687.mjs";
import { l as getMyUnreadCount } from "./media-yKS8aMPn.mjs";
import { c as getMyAdminAccess } from "./admin.functions-B98JBmbg.mjs";
import { i as QueryClientProvider, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
import { c as useMyProfile, n as changeMyPassword, o as signOutAppUser, r as getCurrentAppUser, s as useAuth, t as AuthProvider } from "./auth-CDt9Ijb3.mjs";
import { t as Route$11 } from "./create-CVQGG1BT.mjs";
import { t as Route$12 } from "./experiences-CpkDM0cK.mjs";
import { t as UserAvatar } from "./UserAvatar-BOmJA7MI.mjs";
import { t as Route$13 } from "./explore-D_62cbHw.mjs";
import { t as Route$14 } from "./posts._id-DH6XTq7d.mjs";
import { t as Route$15 } from "./profile._id-DVmE8npn.mjs";
import { a as DropdownMenuItemIndicator, c as DropdownMenuRadioItem$1, d as DropdownMenuSubTrigger$1, f as DropdownMenuTrigger$1, i as DropdownMenuItem$1, l as DropdownMenuSeparator$1, n as DropdownMenuCheckboxItem$1, o as DropdownMenuLabel$1, r as DropdownMenuContent$1, s as DropdownMenuPortal, t as DropdownMenu$1, u as DropdownMenuSubContent$1 } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-pFj_MADr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-e_Jp9I_B.css";
var favicon_default = "/assets/favicon-B9ohvQz6.png";
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
var DropdownMenu = DropdownMenu$1;
var DropdownMenuTrigger = DropdownMenuTrigger$1;
var DropdownMenuSubTrigger = import_react.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuSubTrigger$1, {
	ref,
	className: cn("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto" })]
}));
DropdownMenuSubTrigger.displayName = DropdownMenuSubTrigger$1.displayName;
var DropdownMenuSubContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSubContent$1, {
	ref,
	className: cn("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}));
DropdownMenuSubContent.displayName = DropdownMenuSubContent$1.displayName;
var DropdownMenuContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuContent$1, {
	ref,
	sideOffset,
	className: cn("z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}) }));
DropdownMenuContent.displayName = DropdownMenuContent$1.displayName;
var DropdownMenuItem = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0", inset && "pl-8", className),
	...props
}));
DropdownMenuItem.displayName = DropdownMenuItem$1.displayName;
var DropdownMenuCheckboxItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuCheckboxItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), children]
}));
DropdownMenuCheckboxItem.displayName = DropdownMenuCheckboxItem$1.displayName;
var DropdownMenuRadioItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuRadioItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-2 w-2 fill-current" }) })
	}), children]
}));
DropdownMenuRadioItem.displayName = DropdownMenuRadioItem$1.displayName;
var DropdownMenuLabel = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
	...props
}));
DropdownMenuLabel.displayName = DropdownMenuLabel$1.displayName;
var DropdownMenuSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
DropdownMenuSeparator.displayName = DropdownMenuSeparator$1.displayName;
var DropdownMenuShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest opacity-60", className),
		...props
	});
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
var jag_logo_default = "/assets/jag-logo-m6MwTK-r.jpg";
function Logo({ className, inverted }) {
	const { t } = useLang();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		className: cn("inline-flex min-w-0 items-center gap-2.5", className),
		"aria-label": "JAG home",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: jag_logo_default,
			alt: "JAG Students Association logo",
			width: 40,
			height: 40,
			className: "h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-background"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0 leading-tight",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("block font-display text-xl font-extrabold", inverted ? "text-primary-foreground" : "text-primary"),
				children: t("brand.short")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("hidden truncate text-[10px] font-medium sm:block", inverted ? "text-primary-foreground/70" : "text-muted-foreground"),
				children: t("brand.full")
			})]
		})]
	});
}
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		onClick: () => setLang(lang === "om" ? "en" : "om"),
		className: cn("rounded-full border px-2.5 py-1 text-[11px] font-bold text-muted-foreground hover:text-foreground", className),
		"aria-label": "Switch language / Jijjiiri afaan",
		children: lang === "om" ? "EN" : "OM"
	});
}
function SiteHeader() {
	const { user, ready, refresh } = useAuth();
	const { data: me } = useMyProfile();
	const { t } = useLang();
	const unread = useUnread();
	const showAdmin = useAdminMenuVisible();
	const navigate = useNavigate();
	const signOut = useServerFn(signOutAppUser);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-40 border-b bg-background/85 backdrop-blur",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid h-14 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 md:h-16 lg:flex lg:gap-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden shrink-0 items-center gap-1 lg:flex",
					children: NAV.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: n.to,
						activeOptions: { exact: true },
						className: "rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground",
						activeProps: { className: "bg-accent text-accent-foreground" },
						children: t(n.key)
					}, n.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ml-auto flex shrink-0 items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LangToggle, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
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
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {})
						}),
						ready && user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/notifications",
								"aria-label": t("nav.notifications"),
								className: "relative hidden h-9 w-9 place-items-center rounded-md hover:bg-accent md:grid",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-4 w-4" }), unread > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-brand-foreground",
									children: unread
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "brand",
								size: "sm",
								asChild: true,
								className: "hidden md:inline-flex",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/create",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePen, {}),
										" ",
										t("nav.createPost")
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
								"aria-label": t("nav.account"),
								className: "rounded-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserAvatar, {
									name: me?.full_name || "Me",
									src: me?.avatar
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
								align: "end",
								className: "w-48",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
										onClick: () => navigate({
											to: "/profile/$id",
											params: { id: user.id }
										}),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {}),
											" ",
											t("nav.myProfile")
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
										onClick: () => navigate({ to: "/settings" }),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {}),
											" ",
											t("nav.editProfile")
										]
									}),
									showAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
										onClick: () => navigate({ to: "/admin" }),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {}),
											" ",
											t("nav.admin")
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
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
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}),
											" ",
											t("nav.logout")
										]
									})
								]
							})] })
						] }) : ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "brand",
							size: "sm",
							asChild: true,
							className: "hidden md:inline-flex",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/auth",
								children: t("nav.loginSignup")
							})
						}) : null
					]
				})
			]
		})
	});
}
function BottomNav() {
	const { user } = useAuth();
	const { t } = useLang();
	const unread = useUnread();
	const item = "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-semibold text-muted-foreground active:scale-95 transition";
	const active = { className: "text-brand" };
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		className: "fixed inset-x-0 bottom-0 z-40 flex border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				activeOptions: { exact: true },
				className: item,
				activeProps: active,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "h-5 w-5" }), t("nav.home")]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/explore",
				search: {
					q: "",
					tab: "all",
					sort: "latest"
				},
				className: item,
				activeProps: active,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "h-5 w-5" }), t("nav.explore")]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/create",
				className: item,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "-mt-5 grid h-12 w-12 place-items-center rounded-full bg-brand text-brand-foreground shadow-lift",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePen, { className: "h-5 w-5" })
				}), t("nav.create")]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/notifications",
				className: `${item} relative`,
				activeProps: active,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-5 w-5" }),
					t("nav.alerts"),
					unread > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute right-[30%] top-1 h-2 w-2 rounded-full bg-brand" })
				]
			}),
			user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/profile/$id",
				params: { id: user.id },
				className: item,
				activeProps: active,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-5 w-5" }), t("nav.profile")]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/auth",
				className: item,
				activeProps: active,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-5 w-5" }), t("nav.login")]
			})
		]
	});
}
function SiteFooter() {
	const { t } = useLang();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "mt-24 bg-primary pb-24 text-primary-foreground md:pb-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { inverted: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xs text-sm text-primary-foreground/75",
					children: t("footer.desc")
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: "JAG"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-3 space-y-2 text-primary-foreground/75",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/about",
								className: "hover:text-primary-foreground",
								children: t("footer.about")
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/about",
								hash: "guidelines",
								className: "hover:text-primary-foreground",
								children: t("footer.guidelines")
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/about",
								hash: "privacy",
								className: "hover:text-primary-foreground",
								children: t("footer.privacy")
							}) })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: t("footer.contact")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-primary-foreground/75",
						children: "hello@jag.community"
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border-t border-primary-foreground/10 py-5 text-center text-xs text-primary-foreground/60",
			children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" ",
				t("footer.copyright")
			]
		})]
	});
}
function NotFoundComponent() {
	const { t } = useLang();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: t("error.notFound")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: t("error.notFoundDesc")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: t("error.goHome")
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	const { t } = useLang();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: t("error.failedLoad")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: t("error.notFoundDesc")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: t("error.tryAgain")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: t("error.goHome")
					})]
				})
			]
		})
	});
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
		if (newPassword.length < 4) {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "force-pw-title",
		className: "fixed inset-0 z-[70] flex items-center justify-center bg-background/95 p-4 backdrop-blur-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-3xl border bg-card p-6 shadow-lift sm:p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand/10 text-brand",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "force-pw-title",
						className: "text-lg font-extrabold",
						children: t("pw.forceTitle")
					}) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted-foreground",
					children: t("pw.forceDesc")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					className: "mt-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "force-cur-pw",
							children: t("pw.current")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "force-cur-pw",
							type: "password",
							required: true,
							autoComplete: "current-password",
							value: currentPassword,
							onChange: (e) => setCurrentPassword(e.target.value)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "force-new-pw",
							children: t("pw.new")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "force-new-pw",
							type: "password",
							required: true,
							minLength: 4,
							maxLength: 128,
							autoComplete: "new-password",
							value: newPassword,
							onChange: (e) => setNewPassword(e.target.value)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "force-confirm-pw",
							children: t("pw.confirm")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "force-confirm-pw",
							type: "password",
							required: true,
							minLength: 4,
							maxLength: 128,
							autoComplete: "new-password",
							value: confirmPassword,
							onChange: (e) => setConfirmPassword(e.target.value)
						})] }),
						formError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "text-sm text-destructive",
							children: formError
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							variant: "brand",
							className: "w-full",
							disabled: busy,
							children: busy ? t("pw.saving") : t("pw.submit")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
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
						})
					]
				})
			]
		})
	});
}
var Route$10 = createRootRouteWithContext()({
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "om",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$10.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LanguageProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-screen flex-col font-sans",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "flex-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomNav, {})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ForcePasswordChangeGate, {})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			richColors: true,
			position: "top-center"
		})] })
	});
}
var $$splitComponentImporter$7 = () => import("./routes-nbWFkjtw.mjs");
var Route$9 = createFileRoute("/")({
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
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./route-B3ZkSTyW.mjs");
var Route$8 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: async () => {
		if (!await getCurrentAppUser()) throw redirect({ to: "/auth" });
	},
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./about-BelVtPpT.mjs");
var Route$7 = createFileRoute("/about")({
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
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./auth-B5j7pU4P.mjs");
var Route$6 = createFileRoute("/auth")({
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
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./admin-D-ll5rZD.mjs");
var Route$5 = createFileRoute("/_authenticated/admin")({
	head: () => ({ meta: [{ title: "Association Admin — JAG" }, {
		name: "description",
		content: "Manage JAG semesters, contribution verifications, and Telegram notifications."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./notifications-dI5qjwA9.mjs");
var Route$4 = createFileRoute("/_authenticated/notifications")({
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
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./settings-76FdomR8.mjs");
var Route$3 = createFileRoute("/_authenticated/settings")({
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
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./withdraw-CJHQC6Hx.mjs");
var Route$2 = createFileRoute("/_authenticated/withdraw")({
	head: () => ({ meta: [{ title: "Withdraw — JAG Admin" }, {
		name: "description",
		content: "Withdraw funds with a reason and export withdrawal history."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var Route$1 = createFileRoute("/api/telegram/cron")({ server: { handlers: {
	GET: async ({ request }) => {
		const { handleTelegramCronRequest } = await import("./telegram-cron.server-ewPxNr4g.mjs");
		return handleTelegramCronRequest(request);
	},
	POST: async ({ request }) => {
		const { handleTelegramCronRequest } = await import("./telegram-cron.server-ewPxNr4g.mjs");
		return handleTelegramCronRequest(request);
	}
} } });
var Route = createFileRoute("/api/telegram/webhook")({ server: { handlers: { POST: async ({ request }) => {
	const { handleTelegramWebhookRequest } = await import("./telegram-bot.server-CfEZhwSA.mjs");
	return handleTelegramWebhookRequest(request);
} } } });
var IndexRoute = Route$9.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$10
});
var AuthenticatedRouteRoute = Route$8.update({
	id: "/_authenticated",
	getParentRoute: () => Route$10
});
var AboutRoute = Route$7.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$10
});
var AuthRoute = Route$6.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$10
});
var ExperiencesRoute = Route$12.update({
	id: "/experiences",
	path: "/experiences",
	getParentRoute: () => Route$10
});
var ExploreRoute = Route$13.update({
	id: "/explore",
	path: "/explore",
	getParentRoute: () => Route$10
});
var AuthenticatedAdminRoute = Route$5.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedCreateRoute = Route$11.update({
	id: "/create",
	path: "/create",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedNotificationsRoute = Route$4.update({
	id: "/notifications",
	path: "/notifications",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedSettingsRoute = Route$3.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedWithdrawRoute = Route$2.update({
	id: "/withdraw",
	path: "/withdraw",
	getParentRoute: () => AuthenticatedRouteRoute
});
var PostsIdRoute = Route$14.update({
	id: "/posts/$id",
	path: "/posts/$id",
	getParentRoute: () => Route$10
});
var ProfileIdRoute = Route$15.update({
	id: "/profile/$id",
	path: "/profile/$id",
	getParentRoute: () => Route$10
});
var ApiTelegramCronRoute = Route$1.update({
	id: "/api/telegram/cron",
	path: "/api/telegram/cron",
	getParentRoute: () => Route$10
});
var ApiTelegramWebhookRoute = Route.update({
	id: "/api/telegram/webhook",
	path: "/api/telegram/webhook",
	getParentRoute: () => Route$10
});
var AuthenticatedRouteRouteChildren = {
	AuthenticatedAdminRoute,
	AuthenticatedCreateRoute,
	AuthenticatedNotificationsRoute,
	AuthenticatedSettingsRoute,
	AuthenticatedWithdrawRoute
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
var routeTree = Route$10._addFileChildren(rootRouteChildren)._addFileTypes();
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
