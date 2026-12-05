import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as translateCategory, o as useLang, r as cn, t as Button } from "./i18n-CISbAbA0.mjs";
import { f as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { $ as ChevronRight, G as Copy, H as ExternalLink, L as HeartHandshake, W as CreditCard, b as PenLine, et as ChevronLeft, n as X, pt as ArrowRight, st as BookOpen, u as Sprout } from "../_libs/lucide-react.mjs";
import { r as POST_CATEGORIES } from "./constants-BTsVmUlN.mjs";
import { t as useServerFn } from "./useServerFn-CFBSDb1o.mjs";
import { d as getPublicBanners, f as getPublicDonationInfo, v as supabase } from "./media-yKS8aMPn.mjs";
import { r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { s as useAuth } from "./auth-CDt9Ijb3.mjs";
import { u as postsQuery } from "./youtube-CIWwIE5_.mjs";
import { t as YouTubeEmbed } from "./YouTubeEmbed-D38yd9ZZ.mjs";
import { n as PostCardSkeleton, t as PostCard } from "./PostCard-Bh87dBP_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-nbWFkjtw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var jag_students_banner_default = "/assets/jag-students-banner-D85LiiNM.png";
function Section({ title, link, children }) {
	const { t } = useLang();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto mt-10 max-w-6xl px-4 md:mt-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 md:mb-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "min-w-0 text-xl font-bold md:text-3xl",
				children: title
			}), link && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })
				]
			})]
		}), children]
	});
}
function Index() {
	const { t, lang } = useLang();
	const { user, ready } = useAuth();
	const [donateOpen, setDonateOpen] = (0, import_react.useState)(false);
	const [bannerIndex, setBannerIndex] = (0, import_react.useState)(0);
	const [bannerPaused, setBannerPaused] = (0, import_react.useState)(false);
	const loadDonationInfo = useServerFn(getPublicDonationInfo);
	const loadPublicBanners = useServerFn(getPublicBanners);
	const { data: bannerData } = useQuery({
		queryKey: ["public-banners"],
		queryFn: () => loadPublicBanners(),
		staleTime: 3e4
	});
	const bannerSlides = bannerData?.banners && bannerData.banners.length > 0 ? bannerData.banners : [{
		id: "default-hero",
		imageUrl: jag_students_banner_default,
		caption: "Haramaya University students together on campus",
		position: 0
	}];
	const slideCount = bannerSlides.length;
	const activeSlideIndex = slideCount > 0 ? bannerIndex % slideCount : 0;
	const bannerIntervalMs = Math.max(2, bannerData?.intervalSeconds ?? 5) * 1e3;
	(0, import_react.useEffect)(() => {
		if (slideCount <= 1 || bannerPaused) return;
		const timer = window.setInterval(() => {
			setBannerIndex((prev) => (prev + 1) % slideCount);
		}, bannerIntervalMs);
		return () => window.clearInterval(timer);
	}, [
		slideCount,
		bannerPaused,
		bannerIntervalMs
	]);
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "overflow-hidden bg-banner text-banner-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "group relative h-[260px] w-full overflow-hidden sm:h-[330px] md:h-[390px] lg:h-[430px]",
				onMouseEnter: () => setBannerPaused(true),
				onMouseLeave: () => setBannerPaused(false),
				children: [
					bannerSlides.map((slide, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: slide.imageUrl,
						alt: slide.caption || `JAG banner ${idx + 1}`,
						fetchPriority: idx === 0 ? "high" : void 0,
						className: cn("absolute inset-0 h-full w-full object-cover object-[center_30%] transition-opacity duration-700 ease-in-out md:object-[center_34%]", idx === activeSlideIndex ? "opacity-100" : "pointer-events-none opacity-0")
					}, slide.id)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "banner-scrim pointer-events-none absolute inset-0 z-10" }),
					slideCount > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Previous banner",
							onClick: () => setBannerIndex((prev) => (prev - 1 + slideCount) % slideCount),
							className: "absolute left-3 top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-background/60 text-foreground opacity-80 backdrop-blur-sm transition hover:bg-background/85 group-hover:opacity-100 sm:opacity-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Next banner",
							onClick: () => setBannerIndex((prev) => (prev + 1) % slideCount),
							className: "absolute right-3 top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-background/60 text-foreground opacity-80 backdrop-blur-sm transition hover:bg-background/85 group-hover:opacity-100 sm:opacity-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-background/50 px-2.5 py-1 backdrop-blur-sm",
							children: bannerSlides.map((slide, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": `Show banner ${idx + 1}`,
								onClick: () => setBannerIndex(idx),
								className: cn("h-2 rounded-full transition-all", idx === activeSlideIndex ? "w-5 bg-primary-foreground" : "w-2 bg-primary-foreground/50 hover:bg-primary-foreground/80")
							}, slide.id))
						})
					] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-6xl px-4 pb-8 pt-2 sm:px-6 md:pb-12 md:pt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-end md:gap-10 animate-rise",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl",
								children: t("brand.heroTitle")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-xl font-display text-xl font-semibold leading-snug md:text-2xl",
								children: t("hero.tagline")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-xl text-sm leading-relaxed text-banner-foreground/85 md:text-base",
								children: t("hero.desc")
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid min-w-0 gap-2 sm:max-w-sm md:ml-auto md:w-full",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "hero",
									size: "lg",
									className: "h-11 rounded-md",
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/experiences",
										children: [
											t("hero.explore"),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "brand",
									size: "lg",
									className: "h-11 rounded-md",
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/create",
										children: t("hero.share")
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									variant: "outline",
									size: "lg",
									className: "h-11 rounded-md border-banner-foreground/40 bg-banner/30 text-banner-foreground hover:bg-banner-foreground/15 hover:text-banner-foreground",
									onClick: () => setDonateOpen(true),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, {}),
										" ",
										t("hero.donate")
									]
								}),
								ready && !user && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/auth",
									className: "justify-self-center py-2 text-sm font-semibold underline underline-offset-4",
									children: t("hero.join")
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid max-w-sm grid-cols-2 gap-4 border-t border-banner-foreground/25 pt-4 text-xs md:ml-auto md:w-full",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-2xl font-bold",
									children: stats?.posts ?? "—"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-banner-foreground/80",
									children: t("stats.posts")
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-2xl font-bold",
									children: stats?.students ?? "—"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-banner-foreground/80",
									children: t("stats.students")
								})]
							})]
						})]
					})]
				})
			})]
		}),
		donateOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "donate-modal-title",
			className: "fixed inset-0 z-[60] flex items-center justify-center bg-foreground/70 p-4 backdrop-blur-sm",
			onClick: () => setDonateOpen(false),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-lg rounded-3xl border bg-card p-6 text-card-foreground shadow-lift sm:p-8",
				onClick: (e) => e.stopPropagation(),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "donate-modal-title",
								className: "text-lg font-extrabold",
								children: t("donate.title")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: t("donate.subtitle")
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": t("donate.close"),
							onClick: () => setDonateOpen(false),
							className: "rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5",
						children: donationLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-36 animate-pulse rounded-2xl bg-muted" }) : !donationInfo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground",
							children: t("donate.notConfigured")
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [donationInfo.paymentMethods.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-muted-foreground",
									children: t("donate.account")
								}), donationInfo.paymentMethods.map((method, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-2xl border bg-background p-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-bold uppercase tracking-wide text-brand",
													children: method.methodName
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-1 select-all break-all text-sm font-bold",
													children: method.accountNumber
												}),
												method.accountHolder && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-0.5 text-xs text-muted-foreground",
													children: method.accountHolder
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: async () => {
												await navigator.clipboard.writeText(method.accountNumber);
												toast.success(t("donate.copied"));
											},
											className: "inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold text-brand hover:bg-secondary",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), t("donate.copyAccount")]
										})]
									})
								}, `${method.methodName}-${method.accountNumber}-${idx}`))]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border bg-background p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-muted-foreground",
										children: t("donate.account")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: async () => {
											await navigator.clipboard.writeText(donationInfo.paymentAccountInfo ?? "");
											toast.success(t("donate.copied"));
										},
										className: "inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), t("donate.copyAccount")]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 select-all whitespace-pre-wrap text-sm font-bold",
									children: donationInfo.paymentAccountInfo
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-secondary p-4 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("donate.telegramHint") }), donationInfo.botUsername && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: `https://t.me/${donationInfo.botUsername}`,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "mt-2 inline-flex items-center gap-1 font-bold text-brand hover:underline",
									children: [
										t("donate.openBot"),
										" (@",
										donationInfo.botUsername,
										")",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" })
									]
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 flex justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							onClick: () => setDonateOpen(false),
							children: t("donate.close")
						})
					})
				]
			})
		}),
		featured.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: t("section.featured"),
			link: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 md:grid-cols-2",
				children: featured.slice(0, 2).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post: p }, p.id))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: t("section.latest"),
			link: true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3",
				children: isLoading ? Array.from({ length: 3 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCardSkeleton, {}, i)) : latest.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post: p }, p.id))
			}), !isLoading && !latest.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-3xl border border-dashed p-10 text-center text-muted-foreground",
				children: t("empty.posts")
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto mt-20 max-w-6xl px-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-[2rem] bg-secondary p-6 md:p-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-bold md:text-3xl",
					children: t("how.title")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
					].map(({ i: Icon, tk, dk }, n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-xs font-bold text-brand",
							children: [
								t("how.step"),
								" ",
								n + 1
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-base font-bold leading-snug md:text-lg",
							children: t(tk)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 hidden text-sm text-muted-foreground sm:block",
							children: t(dk)
						})
					] }, tk))
				})]
			})
		}),
		videos[0]?.youtube_id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: t("section.watch"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-3xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YouTubeEmbed, {
					id: videos[0].youtube_id,
					title: videos[0].title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/posts/$id",
					params: { id: videos[0].id },
					className: "mt-2 block font-semibold hover:text-brand",
					children: videos[0].title
				})]
			})
		}),
		trending.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: t("section.trending"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "divide-y rounded-3xl border bg-card",
				children: trending.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/posts/$id",
					params: { id: p.id },
					className: "flex items-center gap-4 p-4 hover:bg-secondary",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-2xl font-extrabold text-brand/40",
							children: String(i + 1).padStart(2, "0")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex-1 font-semibold",
							children: p.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden text-xs text-muted-foreground sm:block",
							children: translateCategory(p.category, lang)
						})
					]
				}) }, p.id))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: t("section.categories"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0",
				children: POST_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/experiences",
					search: { category: c },
					className: "shrink-0 rounded-full border bg-card px-4 py-2.5 text-sm font-medium hover:border-brand hover:text-brand",
					children: translateCategory(c, lang)
				}, c))
			})
		})
	] });
}
//#endregion
export { Index as component };
