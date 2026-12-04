import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { i as useLang, r as translateCategory } from "./i18n-Qhqxv8gE.mjs";
import { F as Heart, M as Image, S as MessageCircle, Y as CirclePlay, z as Eye } from "../_libs/lucide-react.mjs";
import { d as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as youtubeThumb, n as authorSchool, s as plainText, t as authorName } from "./youtube-B9TTbTcK.mjs";
import { t as UserAvatar } from "./UserAvatar-DCJo6NIG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PostCard-qIwFMQfk.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/frontend/src/components/jag/PostCard.tsx";
function PostCard({ post }) {
	const { lang } = useLang();
	const cover = post.images[0]?.url ?? (post.youtube_id ? youtubeThumb(post.youtube_id) : void 0);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
		to: "/posts/$id",
		params: { id: post.id },
		className: "group flex flex-col overflow-hidden rounded-3xl border bg-card shadow-card transition hover:-translate-y-1 hover:shadow-lift",
		children: [cover && /* @__PURE__ */ (void 0)("div", {
			className: "relative aspect-[16/9] overflow-hidden bg-muted md:aspect-[16/10]",
			children: [/* @__PURE__ */ (void 0)("img", {
				src: cover,
				alt: "",
				loading: "lazy",
				className: "h-full w-full object-cover object-[center_20%] transition duration-500 group-hover:scale-105"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 11
			}, this), post.youtube_id && !post.images.length && /* @__PURE__ */ (void 0)(CirclePlay, { className: "absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 text-primary-foreground drop-shadow" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 34,
				columnNumber: 13
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 26,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex flex-1 flex-col p-4 md:p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex flex-wrap items-center gap-2 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "rounded-full bg-accent px-2.5 py-1 font-semibold text-accent-foreground",
						children: translateCategory(post.category, lang)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 40,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "ml-auto flex gap-1.5 text-muted-foreground",
						children: [post.images.length > 0 && /* @__PURE__ */ (void 0)(Image, {
							className: "h-3.5 w-3.5",
							"aria-label": "Photos"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 45,
							columnNumber: 15
						}, this), post.youtube_id && /* @__PURE__ */ (void 0)(CirclePlay, {
							className: "h-3.5 w-3.5",
							"aria-label": "Video"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 48,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 43,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 39,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
					className: "mt-2.5 line-clamp-2 text-[1.05rem] md:text-lg font-bold leading-snug group-hover:text-brand",
					children: post.title
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 52,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-2 line-clamp-2 text-sm text-muted-foreground",
					children: plainText(post.body)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 55,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-auto flex min-w-0 items-center gap-2 pt-3 md:pt-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(UserAvatar, {
							name: authorName(post),
							src: post.author?.avatar,
							className: "h-7 w-7"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 59,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "min-w-0 flex-1 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "truncate font-semibold",
								children: authorName(post)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 65,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "truncate text-muted-foreground",
								children: authorSchool(post)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 66,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 64,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "flex shrink-0 items-center gap-3 text-xs text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Heart, { className: "h-3.5 w-3.5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 72,
										columnNumber: 15
									}, this), post.likeCount]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 71,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MessageCircle, { className: "h-3.5 w-3.5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 76,
										columnNumber: 15
									}, this), post.commentCount]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 75,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "hidden items-center gap-1 sm:flex",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Eye, { className: "h-3.5 w-3.5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 80,
										columnNumber: 15
									}, this), post.view_count]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 79,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 70,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 58,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 38,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 20,
		columnNumber: 5
	}, this);
}
function PostCardSkeleton() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "overflow-hidden rounded-3xl border bg-card",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "aspect-[16/10] animate-pulse bg-muted" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 93,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "space-y-3 p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-4 w-24 animate-pulse rounded bg-muted" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 95,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-5 w-4/5 animate-pulse rounded bg-muted" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 96,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-4 w-full animate-pulse rounded bg-muted" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 97,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 94,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 92,
		columnNumber: 5
	}, this);
}
//#endregion
export { PostCardSkeleton as n, PostCard as t };
