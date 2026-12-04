import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { V as ExternalLink, v as Play } from "../_libs/lucide-react.mjs";
import { d as youtubeThumb, f as youtubeWatchUrl, u as youtubeEmbedUrl } from "./youtube-B9TTbTcK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/YouTubeEmbed-BQBt9l-_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/frontend/src/components/jag/YouTubeEmbed.tsx";
function YouTubeEmbed({ id, title }) {
	const [on, setOn] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative aspect-video overflow-hidden rounded-2xl bg-primary",
		children: on ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("iframe", {
			src: `${youtubeEmbedUrl(id)}&autoplay=1`,
			title: title ?? "YouTube video",
			className: "absolute inset-0 h-full w-full",
			allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
			allowFullScreen: true
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 17,
			columnNumber: 11
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
			type: "button",
			onClick: () => setOn(true),
			className: "group absolute inset-0",
			"aria-label": "Play video",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
				src: youtubeThumb(id),
				alt: "",
				loading: "lazy",
				className: "h-full w-full object-cover"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 31,
				columnNumber: 13
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "absolute inset-0 grid place-items-center bg-primary/30",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "grid h-16 w-16 place-items-center rounded-full bg-brand text-brand-foreground shadow-lift transition group-hover:scale-110",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Play, { className: "ml-1 h-7 w-7" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 39,
						columnNumber: 17
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 38,
					columnNumber: 15
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 37,
				columnNumber: 13
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 25,
			columnNumber: 11
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 15,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
		href: youtubeWatchUrl(id),
		target: "_blank",
		rel: "noopener noreferrer",
		className: "mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-brand",
		children: ["Open on YouTube ", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ExternalLink, { className: "h-3 w-3" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 51,
			columnNumber: 25
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 45,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 14,
		columnNumber: 5
	}, this);
}
//#endregion
export { YouTubeEmbed as t };
