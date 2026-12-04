import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as useLang } from "./i18n-CaKe98ZP.mjs";
import { G as Compass, I as HeartHandshake, R as GraduationCap, at as BookOpen, d as ShieldCheck, g as Quote, i as Users, k as Landmark, lt as Award, rt as Building2, u as Sprout, w as Lock } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-8QmmpTl_.js
var import_jsx_runtime = require_jsx_runtime();
function About() {
	const { t } = useLang();
	const facts = [
		{
			label: t("about.factOriginLabel"),
			value: t("about.factOriginValue")
		},
		{
			label: t("about.factEraLabel"),
			value: t("about.factEraValue")
		},
		{
			label: t("about.factEduLabel"),
			value: t("about.factEduValue")
		},
		{
			label: t("about.factRoleLabel"),
			value: t("about.factRoleValue")
		}
	];
	const timeline = [
		{
			period: t("about.stage1Period"),
			title: t("about.stage1Title"),
			body: t("about.stage1Body")
		},
		{
			period: t("about.stage2Period"),
			title: t("about.stage2Title"),
			body: t("about.stage2Body")
		},
		{
			period: t("about.stage3Period"),
			title: t("about.stage3Title"),
			body: t("about.stage3Body")
		},
		{
			period: t("about.stage4Period"),
			title: t("about.stage4Title"),
			body: t("about.stage4Body")
		},
		{
			period: t("about.stage5Period"),
			title: t("about.stage5Title"),
			body: t("about.stage5Body")
		}
	];
	const pillars = [
		{
			icon: GraduationCap,
			title: t("about.pillar1Title"),
			desc: t("about.pillar1Desc")
		},
		{
			icon: Building2,
			title: t("about.pillar2Title"),
			desc: t("about.pillar2Desc")
		},
		{
			icon: Landmark,
			title: t("about.pillar3Title"),
			desc: t("about.pillar3Desc")
		}
	];
	const memberModel = [
		{
			icon: Award,
			title: t("about.model1Title"),
			desc: t("about.model1Desc")
		},
		{
			icon: Users,
			title: t("about.model2Title"),
			desc: t("about.model2Desc")
		},
		{
			icon: HeartHandshake,
			title: t("about.model3Title"),
			desc: t("about.model3Desc")
		},
		{
			icon: Compass,
			title: t("about.model4Title"),
			desc: t("about.model4Desc")
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl space-y-12 px-4 py-12 md:py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "grid gap-8 md:grid-cols-[minmax(0,1fr)_280px] md:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold uppercase tracking-wider text-brand",
							children: t("about.eyebrow")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-3xl font-extrabold tracking-tight sm:text-4xl",
							children: t("about.title")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-base leading-relaxed text-muted-foreground sm:text-lg",
							children: t("about.intro")
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "mx-auto w-full max-w-[280px] overflow-hidden rounded-2xl border bg-card p-2 shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/assets/aistudio/Commemorative_Portrait_of_Kumaalaa_Jaatanii_Alii_Tandhuu_6c5c5401.png",
						alt: t("about.portraitAlt"),
						className: "h-auto w-full rounded-xl object-contain"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
						className: "px-2 pb-1.5 pt-2.5 text-center text-xs font-medium leading-snug text-muted-foreground",
						children: t("about.portraitCaption")
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
				children: facts.map((fact) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border bg-card p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
						children: fact.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm font-bold text-foreground",
						children: fact.value
					})]
				}, fact.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
				className: "rounded-xl border border-brand/25 bg-accent/50 p-6 sm:p-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, { className: "mt-1 h-6 w-6 shrink-0 text-brand" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-xl font-bold text-foreground sm:text-2xl",
								children: t("about.quote")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm leading-relaxed text-muted-foreground sm:text-base",
								children: t("about.quoteContext")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
								className: "text-sm font-semibold text-brand",
								children: ["— ", t("about.quoteAttribution")]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-brand",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-bold text-foreground",
							children: t("about.historyTitle")
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "leading-relaxed text-muted-foreground",
						children: t("about.historyLead")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative space-y-6 border-l-2 border-brand/30 pl-6",
					children: timeline.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "relative rounded-xl border bg-card p-5 shadow-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 border-background bg-brand" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold uppercase tracking-wider text-brand",
								children: item.period
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-1 text-lg font-bold text-foreground",
								children: item.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base",
								children: item.body
							})
						]
					}, item.title))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-brand",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-bold text-foreground",
							children: t("about.adviceTitle")
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "leading-relaxed text-muted-foreground",
						children: t("about.adviceIntro")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 md:grid-cols-3",
					children: pillars.map(({ icon: Icon, title, desc }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col rounded-xl border bg-card p-5 shadow-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-3 grid h-10 w-10 place-items-center rounded-lg bg-accent text-brand",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-bold text-foreground",
								children: title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted-foreground",
								children: desc
							})
						]
					}, title))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-brand",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-bold text-foreground",
								children: t("about.modelTitle")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "leading-relaxed text-muted-foreground",
							children: t("about.modelLead")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: memberModel.map(({ icon: Icon, title, desc }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border bg-card p-5 shadow-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-3 flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent text-brand",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-base font-bold text-foreground",
									children: title
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm leading-relaxed text-muted-foreground",
								children: desc
							})]
						}, title))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl border bg-banner p-6 text-banner-foreground sm:p-7",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprout, { className: "mt-0.5 h-6 w-6 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-lg font-bold",
									children: t("about.jagConnectionTitle")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm leading-relaxed text-banner-foreground/90 sm:text-base",
									children: t("about.jagConnectionBody")
								})]
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6 border-t pt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					id: "guidelines",
					className: "rounded-xl border bg-card p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-center gap-2 text-brand",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-bold text-foreground",
							children: t("about.guidelines")
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("about.g1") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("about.g2") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("about.g3") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("about.g4") })
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					id: "privacy",
					className: "rounded-xl border bg-card p-6 sm:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center gap-2 text-brand",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl font-bold text-foreground",
								children: t("about.privacy")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-relaxed text-muted-foreground sm:text-base",
							children: t("about.privacyLead")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 grid gap-4 sm:grid-cols-2",
							children: [
								{
									title: t("about.privacySec1Title"),
									body: t("about.privacySec1Body")
								},
								{
									title: t("about.privacySec2Title"),
									body: t("about.privacySec2Body")
								},
								{
									title: t("about.privacySec3Title"),
									body: t("about.privacySec3Body")
								},
								{
									title: t("about.privacySec4Title"),
									body: t("about.privacySec4Body")
								}
							].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border bg-background p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-bold text-foreground",
									children: item.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-sm leading-relaxed text-muted-foreground",
									children: item.body
								})]
							}, item.title))
						})
					]
				})]
			})
		]
	});
}
//#endregion
export { About as component };
