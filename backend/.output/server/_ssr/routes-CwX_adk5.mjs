import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { i as useLang, r as translateCategory } from "./i18n-Qhqxv8gE.mjs";
import { I as HeartHandshake, U as CreditCard, V as ExternalLink, W as Copy, at as BookOpen, b as PenLine, n as X, u as Sprout, ut as ArrowRight } from "../_libs/lucide-react.mjs";
import { r as POST_CATEGORIES } from "./constants-BTsVmUlN.mjs";
import { d as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useServerFn } from "./useServerFn-CFBSDb1o.mjs";
import { t as Button } from "./button-D99KYvl3.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { _ as supabase, d as getPublicDonationInfo } from "./media-CTxs-I1X.mjs";
import { s as useAuth } from "./auth-B2x2Gjzf.mjs";
import { l as postsQuery } from "./youtube-B9TTbTcK.mjs";
import { t as YouTubeEmbed } from "./YouTubeEmbed-BQBt9l-_.mjs";
import { n as PostCardSkeleton, t as PostCard } from "./PostCard-qIwFMQfk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CwX_adk5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var jag_students_banner_default = "/assets/jag-students-banner-D85LiiNM.png";
var _jsxFileName = "/app/applet/frontend/src/routes/index.tsx?tsr-split=component";
function Section({ title, link, children }) {
	const { t } = useLang();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		className: "mx-auto mt-10 max-w-6xl px-4 md:mt-16",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 md:mb-6",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
				className: "min-w-0 text-xl font-bold md:text-3xl",
				children: title
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 31,
				columnNumber: 9
			}, this), link && /* @__PURE__ */ (void 0)(Link, {
				to: "/explore",
				search: {
					q: "",
					tab: "all",
					sort: "latest"
				},
				className: "flex shrink-0 items-center gap-1 text-sm font-semibold text-brand",
				children: [
					t("section.seeAll"),
					" ",
					/* @__PURE__ */ (void 0)(ArrowRight, { className: "h-4 w-4" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 37,
						columnNumber: 35
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 32,
				columnNumber: 18
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 30,
			columnNumber: 7
		}, this), children]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 29,
		columnNumber: 10
	}, this);
}
function Index() {
	const { t, lang } = useLang();
	const { user, ready } = useAuth();
	const [donateOpen, setDonateOpen] = (0, import_react.useState)(false);
	const loadDonationInfo = useServerFn(getPublicDonationInfo);
	const { data: donationInfo, isLoading: donationLoading } = useQuery({
		queryKey: ["public-donation-info"],
		queryFn: () => loadDonationInfo(),
		enabled: donateOpen
	});
	const { data: posts, isLoading } = useQuery(postsQuery({ limit: 30 }));
	const { data: stats } = useQuery({
		queryKey: ["stats"],
		queryFn: async () => {
			const [p, s] = await Promise.all([supabase.from("posts").select("id", {
				count: "exact",
				head: true
			}).eq("status", "published"), supabase.from("profiles").select("id", {
				count: "exact",
				head: true
			})]);
			return {
				posts: p.count ?? 0,
				students: s.count ?? 0
			};
		}
	});
	const featured = posts?.filter((p) => p.featured) ?? [];
	const latest = posts?.slice(0, 6) ?? [];
	const videos = posts?.filter((p) => p.youtube_id).slice(0, 2) ?? [];
	const trending = [...posts ?? []].sort((a, b) => b.view_count + b.likeCount * 5 - (a.view_count + a.likeCount * 5)).slice(0, 5);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
			className: "overflow-hidden bg-banner text-banner-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "relative h-[260px] w-full overflow-hidden sm:h-[330px] md:h-[390px] lg:h-[430px]",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
					src: jag_students_banner_default,
					alt: "Haramaya University students together on campus",
					fetchPriority: "high",
					className: "h-full w-full object-cover object-[center_30%] md:object-[center_34%]"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 93,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "banner-scrim pointer-events-none absolute inset-0" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 94,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 92,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mx-auto max-w-6xl px-4 pb-8 pt-2 sm:px-6 md:pb-12 md:pt-4",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "grid gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-end md:gap-10 animate-rise",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
								className: "text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl",
								children: t("brand.heroTitle")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 99,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-3 max-w-xl font-display text-xl font-semibold leading-snug md:text-2xl",
								children: t("hero.tagline")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 102,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-3 max-w-xl text-sm leading-relaxed text-banner-foreground/85 md:text-base",
								children: t("hero.desc")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 105,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 98,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "grid min-w-0 gap-2 sm:max-w-sm md:ml-auto md:w-full",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
									variant: "hero",
									size: "lg",
									className: "h-11 rounded-md",
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
										to: "/experiences",
										children: [
											t("hero.explore"),
											" ",
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowRight, {}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 113,
												columnNumber: 41
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 112,
										columnNumber: 19
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 111,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
									variant: "brand",
									size: "lg",
									className: "h-11 rounded-md",
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
										to: "/create",
										children: t("hero.share")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 117,
										columnNumber: 19
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 116,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
									type: "button",
									variant: "outline",
									size: "lg",
									className: "h-11 rounded-md border-banner-foreground/40 bg-banner/30 text-banner-foreground hover:bg-banner-foreground/15 hover:text-banner-foreground",
									onClick: () => setDonateOpen(true),
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CreditCard, {}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 120,
											columnNumber: 19
										}, this),
										" ",
										t("hero.donate")
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 119,
									columnNumber: 17
								}, this),
								ready && !user && /* @__PURE__ */ (void 0)(Link, {
									to: "/auth",
									className: "justify-self-center py-2 text-sm font-semibold underline underline-offset-4",
									children: t("hero.join")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 122,
									columnNumber: 36
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 110,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-4 grid max-w-sm grid-cols-2 gap-4 border-t border-banner-foreground/25 pt-4 text-xs md:ml-auto md:w-full",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "font-display text-2xl font-bold",
									children: stats?.posts ?? "—"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 128,
									columnNumber: 19
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-banner-foreground/80",
									children: t("stats.posts")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 131,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 127,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "font-display text-2xl font-bold",
									children: stats?.students ?? "—"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 136,
									columnNumber: 19
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-banner-foreground/80",
									children: t("stats.students")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 139,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 135,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 126,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 109,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 97,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 96,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 91,
			columnNumber: 7
		}, this),
		donateOpen && /* @__PURE__ */ (void 0)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "donate-modal-title",
			className: "fixed inset-0 z-[60] flex items-center justify-center bg-foreground/70 p-4 backdrop-blur-sm",
			onClick: () => setDonateOpen(false),
			children: /* @__PURE__ */ (void 0)("div", {
				className: "w-full max-w-lg rounded-3xl border bg-card p-6 text-card-foreground shadow-lift sm:p-8",
				onClick: (e) => e.stopPropagation(),
				children: [
					/* @__PURE__ */ (void 0)("div", {
						className: "flex items-start justify-between gap-4",
						children: [/* @__PURE__ */ (void 0)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (void 0)("span", {
								className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand",
								children: /* @__PURE__ */ (void 0)(CreditCard, { className: "h-5 w-5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 154,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 153,
								columnNumber: 17
							}, this), /* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)("h2", {
								id: "donate-modal-title",
								className: "text-lg font-extrabold",
								children: t("donate.title")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 157,
								columnNumber: 19
							}, this), /* @__PURE__ */ (void 0)("p", {
								className: "text-xs text-muted-foreground",
								children: t("donate.subtitle")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 160,
								columnNumber: 19
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 156,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 152,
							columnNumber: 15
						}, this), /* @__PURE__ */ (void 0)("button", {
							type: "button",
							"aria-label": t("donate.close"),
							onClick: () => setDonateOpen(false),
							className: "rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground",
							children: /* @__PURE__ */ (void 0)(X, { className: "h-5 w-5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 166,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 165,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 151,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (void 0)("div", {
						className: "mt-5",
						children: donationLoading ? /* @__PURE__ */ (void 0)("div", { className: "h-36 animate-pulse rounded-2xl bg-muted" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 171,
							columnNumber: 34
						}, this) : !donationInfo ? /* @__PURE__ */ (void 0)("p", {
							className: "rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground",
							children: t("donate.notConfigured")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 171,
							columnNumber: 112
						}, this) : /* @__PURE__ */ (void 0)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (void 0)("div", {
									className: "grid gap-3 rounded-2xl border bg-background p-4 text-sm sm:grid-cols-2",
									children: [/* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)("p", {
										className: "text-xs font-semibold text-muted-foreground",
										children: t("donate.semester")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 176,
										columnNumber: 23
									}, this), /* @__PURE__ */ (void 0)("p", {
										className: "mt-0.5 font-bold",
										children: donationInfo.semesterName
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 179,
										columnNumber: 23
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 175,
										columnNumber: 21
									}, this), /* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)("p", {
										className: "text-xs font-semibold text-muted-foreground",
										children: t("donate.amount")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 184,
										columnNumber: 23
									}, this), /* @__PURE__ */ (void 0)("p", {
										className: "mt-0.5 font-bold text-brand",
										children: [donationInfo.contributionAmountEtb, " ETB"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 187,
										columnNumber: 23
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 183,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 174,
									columnNumber: 19
								}, this),
								donationInfo.paymentMethods.length > 0 ? /* @__PURE__ */ (void 0)("div", {
									className: "space-y-2.5",
									children: [/* @__PURE__ */ (void 0)("p", {
										className: "text-xs font-semibold text-muted-foreground",
										children: t("donate.account")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 194,
										columnNumber: 23
									}, this), donationInfo.paymentMethods.map((method, idx) => /* @__PURE__ */ (void 0)("div", {
										className: "rounded-2xl border bg-background p-4",
										children: /* @__PURE__ */ (void 0)("div", {
											className: "flex items-start justify-between gap-2",
											children: [/* @__PURE__ */ (void 0)("div", {
												className: "min-w-0",
												children: [
													/* @__PURE__ */ (void 0)("p", {
														className: "text-xs font-bold uppercase tracking-wide text-brand",
														children: method.methodName
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 200,
														columnNumber: 31
													}, this),
													/* @__PURE__ */ (void 0)("p", {
														className: "mt-1 select-all break-all text-sm font-bold",
														children: method.accountNumber
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 203,
														columnNumber: 31
													}, this),
													method.accountHolder && /* @__PURE__ */ (void 0)("p", {
														className: "mt-0.5 text-xs text-muted-foreground",
														children: method.accountHolder
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 206,
														columnNumber: 56
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 199,
												columnNumber: 29
											}, this), /* @__PURE__ */ (void 0)("button", {
												type: "button",
												onClick: async () => {
													await navigator.clipboard.writeText(method.accountNumber);
													toast.success(t("donate.copied"));
												},
												className: "inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold text-brand hover:bg-secondary",
												children: [/* @__PURE__ */ (void 0)(Copy, { className: "h-3.5 w-3.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 214,
													columnNumber: 31
												}, this), t("donate.copyAccount")]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 210,
												columnNumber: 29
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 198,
											columnNumber: 27
										}, this)
									}, `${method.methodName}-${method.accountNumber}-${idx}`, false, {
										fileName: _jsxFileName,
										lineNumber: 197,
										columnNumber: 73
									}, this))]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 193,
									columnNumber: 61
								}, this) : /* @__PURE__ */ (void 0)("div", {
									className: "rounded-2xl border bg-background p-4",
									children: [/* @__PURE__ */ (void 0)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (void 0)("p", {
											className: "text-xs font-semibold text-muted-foreground",
											children: t("donate.account")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 221,
											columnNumber: 25
										}, this), /* @__PURE__ */ (void 0)("button", {
											type: "button",
											onClick: async () => {
												await navigator.clipboard.writeText(donationInfo.paymentAccountInfo ?? "");
												toast.success(t("donate.copied"));
											},
											className: "inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline",
											children: [/* @__PURE__ */ (void 0)(Copy, { className: "h-3.5 w-3.5" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 228,
												columnNumber: 27
											}, this), t("donate.copyAccount")]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 224,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 220,
										columnNumber: 23
									}, this), /* @__PURE__ */ (void 0)("p", {
										className: "mt-1 select-all whitespace-pre-wrap text-sm font-bold",
										children: donationInfo.paymentAccountInfo
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 232,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 219,
									columnNumber: 30
								}, this),
								donationInfo.paymentInstructions && /* @__PURE__ */ (void 0)("div", {
									className: "rounded-2xl border bg-background p-4",
									children: [/* @__PURE__ */ (void 0)("p", {
										className: "text-xs font-semibold text-muted-foreground",
										children: t("donate.instructions")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 238,
										columnNumber: 23
									}, this), /* @__PURE__ */ (void 0)("p", {
										className: "mt-1 whitespace-pre-wrap text-sm leading-relaxed",
										children: donationInfo.paymentInstructions
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 241,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 237,
									columnNumber: 56
								}, this),
								/* @__PURE__ */ (void 0)("div", {
									className: "rounded-2xl bg-secondary p-4 text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (void 0)("p", { children: t("donate.telegramHint") }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 247,
										columnNumber: 21
									}, this), donationInfo.botUsername && /* @__PURE__ */ (void 0)("a", {
										href: `https://t.me/${donationInfo.botUsername}`,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "mt-2 inline-flex items-center gap-1 font-bold text-brand hover:underline",
										children: [
											t("donate.openBot"),
											" (@",
											donationInfo.botUsername,
											")",
											/* @__PURE__ */ (void 0)(ExternalLink, { className: "h-3.5 w-3.5" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 250,
												columnNumber: 25
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 248,
										columnNumber: 50
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 246,
									columnNumber: 19
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 173,
							columnNumber: 24
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 170,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (void 0)("div", {
						className: "mt-5 flex justify-end",
						children: /* @__PURE__ */ (void 0)(Button, {
							type: "button",
							variant: "outline",
							onClick: () => setDonateOpen(false),
							children: t("donate.close")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 257,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 256,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 150,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 149,
			columnNumber: 22
		}, this),
		featured.length > 0 && /* @__PURE__ */ (void 0)(Section, {
			title: t("section.featured"),
			link: true,
			children: /* @__PURE__ */ (void 0)("div", {
				className: "grid gap-6 md:grid-cols-2",
				children: featured.slice(0, 2).map((p) => /* @__PURE__ */ (void 0)(PostCard, { post: p }, p.id, false, {
					fileName: _jsxFileName,
					lineNumber: 266,
					columnNumber: 44
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 265,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 264,
			columnNumber: 31
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Section, {
			title: t("section.latest"),
			link: true,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3",
				children: isLoading ? Array.from({ length: 3 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PostCardSkeleton, {}, i, false, {
					fileName: _jsxFileName,
					lineNumber: 274,
					columnNumber: 26
				}, this)) : latest.map((p) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PostCard, { post: p }, p.id, false, {
					fileName: _jsxFileName,
					lineNumber: 274,
					columnNumber: 74
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 271,
				columnNumber: 9
			}, this), !isLoading && !latest.length && /* @__PURE__ */ (void 0)("p", {
				className: "rounded-3xl border border-dashed p-10 text-center text-muted-foreground",
				children: t("empty.posts")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 276,
				columnNumber: 42
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 270,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
			className: "mx-auto mt-20 max-w-6xl px-4",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "rounded-[2rem] bg-secondary p-6 md:p-12",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
					className: "text-2xl font-bold md:text-3xl",
					children: t("how.title")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 283,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-6 grid grid-cols-2 gap-5 md:mt-8 lg:grid-cols-4",
					children: [
						{
							i: PenLine,
							tk: "how.step1.t",
							dk: "how.step1.d"
						},
						{
							i: BookOpen,
							tk: "how.step2.t",
							dk: "how.step2.d"
						},
						{
							i: HeartHandshake,
							tk: "how.step3.t",
							dk: "how.step3.d"
						},
						{
							i: Sprout,
							tk: "how.step4.t",
							dk: "how.step4.d"
						}
					].map(({ i: Icon, tk, dk }, n) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Icon, { className: "h-5 w-5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 307,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 306,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-4 text-xs font-bold text-brand",
							children: [
								t("how.step"),
								" ",
								n + 1
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 309,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "font-display text-base font-bold leading-snug md:text-lg",
							children: t(tk)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 312,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-1 hidden text-sm text-muted-foreground sm:block",
							children: t(dk)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 315,
							columnNumber: 17
						}, this)
					] }, tk, true, {
						fileName: _jsxFileName,
						lineNumber: 305,
						columnNumber: 20
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 284,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 282,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 281,
			columnNumber: 7
		}, this),
		videos[0]?.youtube_id && /* @__PURE__ */ (void 0)(Section, {
			title: t("section.watch"),
			children: /* @__PURE__ */ (void 0)("div", {
				className: "max-w-3xl",
				children: [/* @__PURE__ */ (void 0)(YouTubeEmbed, {
					id: videos[0].youtube_id,
					title: videos[0].title
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 325,
					columnNumber: 13
				}, this), /* @__PURE__ */ (void 0)(Link, {
					to: "/posts/$id",
					params: { id: videos[0].id },
					className: "mt-2 block font-semibold hover:text-brand",
					children: videos[0].title
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 326,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 324,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 323,
			columnNumber: 33
		}, this),
		trending.length > 0 && /* @__PURE__ */ (void 0)(Section, {
			title: t("section.trending"),
			children: /* @__PURE__ */ (void 0)("ol", {
				className: "divide-y rounded-3xl border bg-card",
				children: trending.map((p, i) => /* @__PURE__ */ (void 0)("li", { children: /* @__PURE__ */ (void 0)(Link, {
					to: "/posts/$id",
					params: { id: p.id },
					className: "flex items-center gap-4 p-4 hover:bg-secondary",
					children: [
						/* @__PURE__ */ (void 0)("span", {
							className: "font-display text-2xl font-extrabold text-brand/40",
							children: String(i + 1).padStart(2, "0")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 340,
							columnNumber: 19
						}, this),
						/* @__PURE__ */ (void 0)("span", {
							className: "flex-1 font-semibold",
							children: p.title
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 343,
							columnNumber: 19
						}, this),
						/* @__PURE__ */ (void 0)("span", {
							className: "hidden text-xs text-muted-foreground sm:block",
							children: translateCategory(p.category, lang)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 344,
							columnNumber: 19
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 337,
					columnNumber: 17
				}, this) }, p.id, false, {
					fileName: _jsxFileName,
					lineNumber: 336,
					columnNumber: 37
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 335,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 334,
			columnNumber: 31
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Section, {
			title: t("section.categories"),
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0",
				children: POST_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
					to: "/experiences",
					search: { category: c },
					className: "shrink-0 rounded-full border bg-card px-4 py-2.5 text-sm font-medium hover:border-brand hover:text-brand",
					children: translateCategory(c, lang)
				}, c, false, {
					fileName: _jsxFileName,
					lineNumber: 354,
					columnNumber: 37
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 353,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 352,
			columnNumber: 7
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 90,
		columnNumber: 10
	}, this);
}
//#endregion
export { Index as component };
