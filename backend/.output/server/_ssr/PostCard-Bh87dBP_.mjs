import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as translateCategory, o as useLang } from "./i18n-CISbAbA0.mjs";
import { f as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as Eye, I as Heart, M as Image, S as MessageCircle, Y as CirclePlay } from "../_libs/lucide-react.mjs";
import { c as plainText, f as youtubeThumb, n as authorName, r as authorSchool, t as authorDepartment } from "./youtube-CIWwIE5_.mjs";
import { t as UserAvatar } from "./UserAvatar-BOmJA7MI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PostCard-Bh87dBP_.js
var import_jsx_runtime = require_jsx_runtime();
function PostCard({ post }) {
	const { lang } = useLang();
	const cover = post.images[0]?.url ?? (post.youtube_id ? youtubeThumb(post.youtube_id) : void 0);
	const authorId = post.author?.id ?? post.author_id;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group flex flex-col overflow-hidden rounded-3xl border bg-card shadow-card transition hover:-translate-y-1 hover:shadow-lift",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/posts/$id",
			params: { id: post.id },
			className: "flex flex-1 flex-col",
			children: [cover && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative aspect-[16/9] overflow-hidden bg-muted md:aspect-[16/10]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: cover,
					alt: "",
					loading: "lazy",
					className: "h-full w-full object-cover object-[center_20%] transition duration-500 group-hover:scale-105"
				}), post.youtube_id && !post.images.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 text-primary-foreground drop-shadow" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-1 flex-col p-4 pb-0 md:p-5 md:pb-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full bg-accent px-2.5 py-1 font-semibold text-accent-foreground",
							children: translateCategory(post.category, lang)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "ml-auto flex gap-1.5 text-muted-foreground",
							children: [post.images.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {
								className: "h-3.5 w-3.5",
								"aria-label": "Photos"
							}), post.youtube_id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, {
								className: "h-3.5 w-3.5",
								"aria-label": "Video"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-2.5 line-clamp-2 text-[1.05rem] md:text-lg font-bold leading-snug group-hover:text-brand",
						children: post.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 line-clamp-2 text-sm text-muted-foreground",
						children: plainText(post.body)
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-auto flex min-w-0 items-center gap-2 px-4 pb-4 pt-3 md:px-5 md:pb-5 md:pt-4",
			children: [authorId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/profile/$id",
				params: { id: authorId },
				className: "group/author flex min-w-0 flex-1 items-center gap-2 rounded-md transition hover:text-brand",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserAvatar, {
					name: authorName(post),
					src: post.author?.avatar,
					className: "h-7 w-7"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate font-semibold group-hover/author:underline",
						children: authorName(post)
					}), (authorDepartment(post) || authorSchool(post)) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate text-muted-foreground",
						children: [authorDepartment(post), authorSchool(post)].filter(Boolean).join(" · ")
					})]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-1 items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserAvatar, {
					name: authorName(post),
					src: post.author?.avatar,
					className: "h-7 w-7"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate font-semibold",
						children: authorName(post)
					}), (authorDepartment(post) || authorSchool(post)) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate text-muted-foreground",
						children: [authorDepartment(post), authorSchool(post)].filter(Boolean).join(" · ")
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/posts/$id",
				params: { id: post.id },
				className: "flex shrink-0 items-center gap-3 text-xs text-muted-foreground hover:text-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "h-3.5 w-3.5" }), post.likeCount]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-3.5 w-3.5" }), post.commentCount]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "hidden items-center gap-1 sm:flex",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), post.view_count]
					})
				]
			})]
		})]
	});
}
function PostCardSkeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-hidden rounded-3xl border bg-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "aspect-[16/10] animate-pulse bg-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3 p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-24 animate-pulse rounded bg-muted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-5 w-4/5 animate-pulse rounded bg-muted" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-full animate-pulse rounded bg-muted" })
			]
		})]
	});
}
//#endregion
export { PostCardSkeleton as n, PostCard as t };
