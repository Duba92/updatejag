globalThis.__nitro_main__ = import.meta.url;
import { n as serve, t as NodeResponse } from "./_libs/srvx.mjs";
import { i as toEventHandler, n as defineHandler, o as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region ../node_modules/.bun/nitro@3.0.260603-beta+f606f4181762293a/node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-04T12:29:14.655Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/YouTubeEmbed-DFzYh9R0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"929-jbU3t5ebVCdIuf4FLPmZU6E6nhA\"",
		"mtime": "2026-12-04T12:29:12.521Z",
		"size": 2345,
		"path": "../public/assets/YouTubeEmbed-DFzYh9R0.js"
	},
	"/assets/PostCard-B2TbCwbO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1540-tZXy78g3sl6wDJ/IfO/3RFD07Zg\"",
		"mtime": "2026-12-04T12:29:12.521Z",
		"size": 5440,
		"path": "../public/assets/PostCard-B2TbCwbO.js"
	},
	"/assets/about-DmMwpr4y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"39ff-rWT/HB5vUBQ4Wprqc5gH7bdR+24\"",
		"mtime": "2026-12-04T12:29:12.521Z",
		"size": 14847,
		"path": "../public/assets/about-DmMwpr4y.js"
	},
	"/assets/auth-SbWizQUq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1686-0H/kkE0Bgq/MCDqykz8N2Rf9JfM\"",
		"mtime": "2026-12-04T12:29:12.521Z",
		"size": 5766,
		"path": "../public/assets/auth-SbWizQUq.js"
	},
	"/assets/button-DxpZzfeG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"150c-1lAPVG+UWlF4dWH3OlmDHYZGwq8\"",
		"mtime": "2026-12-04T12:29:12.521Z",
		"size": 5388,
		"path": "../public/assets/button-DxpZzfeG.js"
	},
	"/assets/constants-D5PJRIct.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"385-JVk4d30sQW6LfDSSAgeak4pFVFg\"",
		"mtime": "2026-12-04T12:29:12.521Z",
		"size": 901,
		"path": "../public/assets/constants-D5PJRIct.js"
	},
	"/assets/admin-DRUagVDS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1076a-f+syKBh9Irrgjrj/V0Du+8zeJbY\"",
		"mtime": "2026-12-04T12:29:12.521Z",
		"size": 67434,
		"path": "../public/assets/admin-DRUagVDS.js"
	},
	"/assets/credit-card-CAGvfgLO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17a-ss1+UgqLQkCgrcw7GDGqCI+tx3s\"",
		"mtime": "2026-12-04T12:29:12.521Z",
		"size": 378,
		"path": "../public/assets/credit-card-CAGvfgLO.js"
	},
	"/assets/experiences-o1mPIc5O.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a3e-nbqh5RM1PwAD6NdY0VpqExKoPBs\"",
		"mtime": "2026-12-04T12:29:12.521Z",
		"size": 2622,
		"path": "../public/assets/experiences-o1mPIc5O.js"
	},
	"/assets/explore-Bs68MinF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1332-fw6AtyDqx4sMZ+3tOOkDWBjhWqY\"",
		"mtime": "2026-12-04T12:29:12.522Z",
		"size": 4914,
		"path": "../public/assets/explore-Bs68MinF.js"
	},
	"/assets/external-link-GpCieez6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef-ev2dkMMoEIUmPXovqm/0QoBG1kA\"",
		"mtime": "2026-12-04T12:29:12.522Z",
		"size": 239,
		"path": "../public/assets/external-link-GpCieez6.js"
	},
	"/assets/eye-BkuXqv2u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f4-/O4eH/CxG6G1LgcsigGZ2ZeMsO0\"",
		"mtime": "2026-12-04T12:29:12.522Z",
		"size": 244,
		"path": "../public/assets/eye-BkuXqv2u.js"
	},
	"/assets/favicon-B9ohvQz6.png": {
		"type": "image/png",
		"etag": "\"1d58-POnLgLGxuCTs5jB8GA1vH1nsAGE\"",
		"mtime": "2026-12-04T12:29:12.525Z",
		"size": 7512,
		"path": "../public/assets/favicon-B9ohvQz6.png"
	},
	"/assets/i18n-aJbLROrG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b67b-o6z5TzD/AKpk2zIWD5xIVg07awI\"",
		"mtime": "2026-12-04T12:29:12.522Z",
		"size": 46715,
		"path": "../public/assets/i18n-aJbLROrG.js"
	},
	"/assets/heart-DnNhMicK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-2L4/POmLEOw/8nsB6yEL/H3vNIk\"",
		"mtime": "2026-12-04T12:29:12.522Z",
		"size": 246,
		"path": "../public/assets/heart-DnNhMicK.js"
	},
	"/assets/create-DC7R8GaI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"668a5-bmveLsPTm1ZvZ6ZXX6TLQ30sgpE\"",
		"mtime": "2026-12-04T12:29:12.521Z",
		"size": 420005,
		"path": "../public/assets/create-DC7R8GaI.js"
	},
	"/assets/dist-Bj5V0nxE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a84c-P5t8/ipC0Bx3JevppWxqi0/bSaY\"",
		"mtime": "2026-12-04T12:29:12.521Z",
		"size": 43084,
		"path": "../public/assets/dist-Bj5V0nxE.js"
	},
	"/assets/index.es-Dt7Jqjbg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24fce-ZSK9XzVXPtMgZ03XuH6xuAuzBE4\"",
		"mtime": "2026-12-04T12:29:12.522Z",
		"size": 151502,
		"path": "../public/assets/index.es-Dt7Jqjbg.js"
	},
	"/assets/graduation-cap-C0XQ7ICp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"140-9baJwOu1P0FtbYLYyBilDfqzzaY\"",
		"mtime": "2026-12-04T12:29:12.522Z",
		"size": 320,
		"path": "../public/assets/graduation-cap-C0XQ7ICp.js"
	},
	"/assets/html2canvas-CshxQvNN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30b8d-nt1FVLhcCKhaGHjxZjLX/QCcQ60\"",
		"mtime": "2026-12-04T12:29:12.522Z",
		"size": 199565,
		"path": "../public/assets/html2canvas-CshxQvNN.js"
	},
	"/assets/jag-logo-m6MwTK-r.jpg": {
		"type": "image/jpeg",
		"etag": "\"1683b-xy+6fiR/dI1QvAKafFDiWIRuZdo\"",
		"mtime": "2026-12-04T12:29:12.525Z",
		"size": 92219,
		"path": "../public/assets/jag-logo-m6MwTK-r.jpg"
	},
	"/assets/jag-students-banner-D85LiiNM.png": {
		"type": "image/png",
		"etag": "\"44e76-sU7lLVjWa5ReltNpCYHCsZkKXL8\"",
		"mtime": "2026-12-04T12:29:12.525Z",
		"size": 282230,
		"path": "../public/assets/jag-students-banner-D85LiiNM.png"
	},
	"/assets/jspdf.es.min-BR0wW1Ig.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"61973-y4z9gZmNzrumnd2MXw/jnp4U4+4\"",
		"mtime": "2026-12-04T12:29:12.522Z",
		"size": 399731,
		"path": "../public/assets/jspdf.es.min-BR0wW1Ig.js"
	},
	"/assets/index-BnxxejQg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"96c56-oD00bHShw4BaGgpN7utnkEQYC6c\"",
		"mtime": "2026-12-04T12:29:12.520Z",
		"size": 617558,
		"path": "../public/assets/index-BnxxejQg.js"
	},
	"/assets/lazyRouteComponent-CWu2YW-o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"125f-rWpat09a7WpSsNHSRo3d4wRwI0o\"",
		"mtime": "2026-12-04T12:29:12.523Z",
		"size": 4703,
		"path": "../public/assets/lazyRouteComponent-CWu2YW-o.js"
	},
	"/assets/link-2-CeyCPR6B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"163-oSpoJgkE3fpIVcnfFIv+cXaI9no\"",
		"mtime": "2026-12-04T12:29:12.523Z",
		"size": 355,
		"path": "../public/assets/link-2-CeyCPR6B.js"
	},
	"/assets/media-DBDy2Rn_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3712b-7g3XVYwqNE2GNnItTgksUGzPt78\"",
		"mtime": "2026-12-04T12:29:12.523Z",
		"size": 225579,
		"path": "../public/assets/media-DBDy2Rn_.js"
	},
	"/assets/jsx-dev-runtime-DSmYIEG5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6667-U/k+AomgI5zbu/w3P1bAzUQrY4s\"",
		"mtime": "2026-12-04T12:29:12.523Z",
		"size": 26215,
		"path": "../public/assets/jsx-dev-runtime-DSmYIEG5.js"
	},
	"/assets/link-YqvFOAwK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2692-HFv85pm8XYQI/XGcCiuLVxyImyI\"",
		"mtime": "2026-12-04T12:29:12.523Z",
		"size": 9874,
		"path": "../public/assets/link-YqvFOAwK.js"
	},
	"/assets/message-circle-DTsxFUSW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e5-3pTcC+Q1WGSILB8ubfPUDbHPPuU\"",
		"mtime": "2026-12-04T12:29:12.523Z",
		"size": 229,
		"path": "../public/assets/message-circle-DTsxFUSW.js"
	},
	"/assets/preload-helper-Czpn1I53.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ac-sE+5KsaRXTMfwOfrOATQajMSGV4\"",
		"mtime": "2026-12-04T12:29:12.523Z",
		"size": 1196,
		"path": "../public/assets/preload-helper-Czpn1I53.js"
	},
	"/assets/notifications-DWLEE3l7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db9-c4Nbp1mYR22HqHUFgPiJymGXIUA\"",
		"mtime": "2026-12-04T12:29:12.523Z",
		"size": 3513,
		"path": "../public/assets/notifications-DWLEE3l7.js"
	},
	"/assets/quote-BfHAvLD2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"179-OPXZ9dcBdZoO5kps0uGV22vIR0Y\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 377,
		"path": "../public/assets/quote-BfHAvLD2.js"
	},
	"/assets/rolldown-runtime-CNC7AqOf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36f-poL7VEo+W3rlEpE8cNtjWDVI11g\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 879,
		"path": "../public/assets/rolldown-runtime-CNC7AqOf.js"
	},
	"/assets/purify.es-jg6xvWd7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7749-0xb9BxGemlO2vi/1y2T50bKiZCA\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 30537,
		"path": "../public/assets/purify.es-jg6xvWd7.js"
	},
	"/assets/routes-CaZsJURr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c45-th/q4ZcpfJgbwpo1AQ0pCG/lzH4\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 19525,
		"path": "../public/assets/routes-CaZsJURr.js"
	},
	"/assets/settings-DmckJu2S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3f23-jnxPrg60dqNB/MTI5PSOUXo6rH4\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 16163,
		"path": "../public/assets/settings-DmckJu2S.js"
	},
	"/assets/sprout-D-O6ah3-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"396-DfTCMtGYAe28gJmpSnh8NN8G5LE\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 918,
		"path": "../public/assets/sprout-D-O6ah3-.js"
	},
	"/assets/styles-gE-y8Ues.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"dfbe-44XlmY5r1AGGT1hi5BbjPe8AIvo\"",
		"mtime": "2026-12-04T12:29:12.525Z",
		"size": 57278,
		"path": "../public/assets/styles-gE-y8Ues.css"
	},
	"/assets/matchContext-CSJuUmvQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d2-mCDJjlBBSkO73WStaXB6O0lfRJs\"",
		"mtime": "2026-12-04T12:29:12.523Z",
		"size": 210,
		"path": "../public/assets/matchContext-CSJuUmvQ.js"
	},
	"/assets/textarea-DjQRrTLH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ad-JCfcXqiFpLe6YJLz9snjQkhDeJc\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 685,
		"path": "../public/assets/textarea-DjQRrTLH.js"
	},
	"/assets/profile._id-Di4GF5wi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"123e-5KYEoxH/C4xAeyuKGx0Rzjfug3s\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 4670,
		"path": "../public/assets/profile._id-Di4GF5wi.js"
	},
	"/assets/route-BBN3ehpn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"120-rMbQIYK0rQytRHQqG5JfVa59KK4\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 288,
		"path": "../public/assets/route-BBN3ehpn.js"
	},
	"/assets/jspdf.plugin.autotable-BHAWveyI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7674-BtcBIaspIE6mIy7NEm+VYToOhc0\"",
		"mtime": "2026-12-04T12:29:12.523Z",
		"size": 30324,
		"path": "../public/assets/jspdf.plugin.autotable-BHAWveyI.js"
	},
	"/assets/typeof-B5XbjTb1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f-yPXEOGyFHb1Ws7OoWyWNEEBz4mQ\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 271,
		"path": "../public/assets/typeof-B5XbjTb1.js"
	},
	"/assets/trash-2-5wH6qF6z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21b-aI7dXHru17atbQrLE3uvqpgpQIM\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 539,
		"path": "../public/assets/trash-2-5wH6qF6z.js"
	},
	"/assets/useRouter-DfyHhEFL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"172b-BWaaetfwliXxuZcH4hvrHY89UfE\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 5931,
		"path": "../public/assets/useRouter-DfyHhEFL.js"
	},
	"/assets/useNavigate-pDa5KuPk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"114-Ltf4hfwmssAEoG92DFwRpoRYRHI\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 276,
		"path": "../public/assets/useNavigate-pDa5KuPk.js"
	},
	"/assets/posts._id-BA7_we1k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3176f-k7+xkPRzgQw6Pvb/IF9WNTA8xvE\"",
		"mtime": "2026-12-04T12:29:12.523Z",
		"size": 202607,
		"path": "../public/assets/posts._id-BA7_we1k.js"
	},
	"/assets/useServerFn-BAVhvYJ0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c5-WC74u9DVOnsumoK/im+i/9lV9pA\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 453,
		"path": "../public/assets/useServerFn-BAVhvYJ0.js"
	},
	"/assets/users-DndbJ1ev.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"126-9y35plIB5Acuf4ebWfQUxnBMSck\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 294,
		"path": "../public/assets/users-DndbJ1ev.js"
	},
	"/assets/useSelector--sIHpb9Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d13-Is1DaV5Vg40WJHVC8M9RvwLWfyE\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 3347,
		"path": "../public/assets/useSelector--sIHpb9Y.js"
	},
	"/assets/youtube-CE8bZnlT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"89c-dFDvigKPhawJCEWvcoxfqIHXr0I\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 2204,
		"path": "../public/assets/youtube-CE8bZnlT.js"
	},
	"/assets/utils-BjbZuUGp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"172ca-Oor5Ht8Ba5RdKJC8oeNDMdSMSic\"",
		"mtime": "2026-12-04T12:29:12.524Z",
		"size": 94922,
		"path": "../public/assets/utils-BjbZuUGp.js"
	},
	"/assets/aistudio/Commemorative_Portrait_of_Kumaalaa_Jaatanii_Alii_Tandhuu_6c5c5401.png": {
		"type": "image/png",
		"etag": "\"27d0b4-D+6HQHtX9zPMcfIrDOY+HCh8uoI\"",
		"mtime": "2026-12-04T12:29:14.657Z",
		"size": 2609332,
		"path": "../public/assets/aistudio/Commemorative_Portrait_of_Kumaalaa_Jaatanii_Alii_Tandhuu_6c5c5401.png"
	}
};
//#endregion
//#region #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
//#endregion
//#region ../node_modules/.bun/nitro@3.0.260603-beta+f606f4181762293a/node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_Veu0RM = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_Veu0RM
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
//#endregion
//#region ../node_modules/.bun/nitro@3.0.260603-beta+f606f4181762293a/node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region ../node_modules/.bun/nitro@3.0.260603-beta+f606f4181762293a/node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region ../node_modules/.bun/nitro@3.0.260603-beta+f606f4181762293a/node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
//#endregion
//#region #nitro/virtual/tracing
var tracingSrvxPlugins = [];
//#endregion
//#region ../node_modules/.bun/nitro@3.0.260603-beta+f606f4181762293a/node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
//#endregion
export { node_server_default as default };
