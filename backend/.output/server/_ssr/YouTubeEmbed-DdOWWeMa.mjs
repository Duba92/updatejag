import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { V as ExternalLink, v as Play } from "../_libs/lucide-react.mjs";
import { d as youtubeEmbedUrl, f as youtubeThumb, p as youtubeWatchUrl } from "./youtube-BfMK0w4L.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/YouTubeEmbed-DdOWWeMa.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function YouTubeEmbed({ id, title }) {
	const [on, setOn] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "relative aspect-video overflow-hidden rounded-2xl bg-primary",
		children: on ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
			src: `${youtubeEmbedUrl(id)}&autoplay=1`,
			title: title ?? "YouTube video",
			className: "absolute inset-0 h-full w-full",
			allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
			allowFullScreen: true
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setOn(true),
			className: "group absolute inset-0",
			"aria-label": "Play video",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: youtubeThumb(id),
				alt: "",
				loading: "lazy",
				className: "h-full w-full object-cover"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute inset-0 grid place-items-center bg-primary/30",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid h-16 w-16 place-items-center rounded-full bg-brand text-brand-foreground shadow-lift transition group-hover:scale-110",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "ml-1 h-7 w-7" })
				})
			})]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: youtubeWatchUrl(id),
		target: "_blank",
		rel: "noopener noreferrer",
		className: "mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-brand",
		children: ["Open on YouTube ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
	})] });
}
//#endregion
export { YouTubeEmbed as t };
