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
	"/assets/PostCard-DKpIpNRH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e30-7/bYl5c4omyrKC62jLV4cpdaGTw\"",
		"mtime": "2026-12-05T05:46:10.132Z",
		"size": 3632,
		"path": "../public/assets/PostCard-DKpIpNRH.js"
	},
	"/assets/admin-pKOjbGFt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c24c-nXJAhkfuqflHelwLPsOnQB8dLR4\"",
		"mtime": "2026-12-05T05:46:10.133Z",
		"size": 49740,
		"path": "../public/assets/admin-pKOjbGFt.js"
	},
	"/assets/about-DvfLTbMZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2597-xw0+WK4uuphlv/gVmQUpgLmYXxw\"",
		"mtime": "2026-12-05T05:46:10.133Z",
		"size": 9623,
		"path": "../public/assets/about-DvfLTbMZ.js"
	},
	"/assets/button-DiwsY0sb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1494-XrDgQkgMY4ih9ZYVzYvfvhcF7IQ\"",
		"mtime": "2026-12-05T05:46:10.133Z",
		"size": 5268,
		"path": "../public/assets/button-DiwsY0sb.js"
	},
	"/assets/constants-D5PJRIct.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"385-JVk4d30sQW6LfDSSAgeak4pFVFg\"",
		"mtime": "2026-12-05T05:46:10.133Z",
		"size": 901,
		"path": "../public/assets/constants-D5PJRIct.js"
	},
	"/assets/auth-thwSkXiB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1179-DoszQrkVHCNZzpaxM8lr55al0C4\"",
		"mtime": "2026-12-05T05:46:10.133Z",
		"size": 4473,
		"path": "../public/assets/auth-thwSkXiB.js"
	},
	"/assets/create-CBpvM56X.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"65645-Vjij/jUqMGkPbNhydaXSf7i0zfk\"",
		"mtime": "2026-12-05T05:46:10.134Z",
		"size": 415301,
		"path": "../public/assets/create-CBpvM56X.js"
	},
	"/assets/credit-card-BWO2zI6G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17a-9tRGcZyGrLID0LrG9SPN6nCajHg\"",
		"mtime": "2026-12-05T05:46:10.134Z",
		"size": 378,
		"path": "../public/assets/credit-card-BWO2zI6G.js"
	},
	"/assets/explore-BPCCfajO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e4e-Y+hFM/zWH4ffAO63yVaYH7ZusQ4\"",
		"mtime": "2026-12-05T05:46:10.135Z",
		"size": 3662,
		"path": "../public/assets/explore-BPCCfajO.js"
	},
	"/assets/experiences-BHbJ3YFc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"733-ElagyvZ3E3kEAKmtWHBYU82jS2g\"",
		"mtime": "2026-12-05T05:46:10.135Z",
		"size": 1843,
		"path": "../public/assets/experiences-BHbJ3YFc.js"
	},
	"/assets/YouTubeEmbed-CqmbOIKq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"68c-NJ0dbXAvy+f4VOEpvFhgIuP9srs\"",
		"mtime": "2026-12-05T05:46:10.133Z",
		"size": 1676,
		"path": "../public/assets/YouTubeEmbed-CqmbOIKq.js"
	},
	"/assets/eye-AT5ssSOh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f4-rnPHwpPkEem9YCJ3HIiLn+phmcY\"",
		"mtime": "2026-12-05T05:46:10.135Z",
		"size": 244,
		"path": "../public/assets/eye-AT5ssSOh.js"
	},
	"/assets/graduation-cap-DsvPrN9U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"140-R2mkrXGL36fZQ2FXsVCAwFxsDYE\"",
		"mtime": "2026-12-05T05:46:10.135Z",
		"size": 320,
		"path": "../public/assets/graduation-cap-DsvPrN9U.js"
	},
	"/assets/heart-CcInQ4XS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-wYYe+x8b0KZn9WD/m53vihWgSEo\"",
		"mtime": "2026-12-05T05:46:10.135Z",
		"size": 246,
		"path": "../public/assets/heart-CcInQ4XS.js"
	},
	"/assets/favicon-B9ohvQz6.png": {
		"type": "image/png",
		"etag": "\"1d58-POnLgLGxuCTs5jB8GA1vH1nsAGE\"",
		"mtime": "2026-12-05T05:46:10.139Z",
		"size": 7512,
		"path": "../public/assets/favicon-B9ohvQz6.png"
	},
	"/assets/i18n-CCUicVh0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b514-LTd3F3e5I2wQ97Psitn9eN0g7nk\"",
		"mtime": "2026-12-05T05:46:10.136Z",
		"size": 46356,
		"path": "../public/assets/i18n-CCUicVh0.js"
	},
	"/assets/jag-logo-m6MwTK-r.jpg": {
		"type": "image/jpeg",
		"etag": "\"1683b-xy+6fiR/dI1QvAKafFDiWIRuZdo\"",
		"mtime": "2026-12-05T05:46:10.139Z",
		"size": 92219,
		"path": "../public/assets/jag-logo-m6MwTK-r.jpg"
	},
	"/assets/html2canvas-CshxQvNN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30b8d-nt1FVLhcCKhaGHjxZjLX/QCcQ60\"",
		"mtime": "2026-12-05T05:46:10.135Z",
		"size": 199565,
		"path": "../public/assets/html2canvas-CshxQvNN.js"
	},
	"/assets/index-CwymwWmE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"63cd9-qFIlui2uWZJBdlDa6jcJ9dhqHYI\"",
		"mtime": "2026-12-05T05:46:10.132Z",
		"size": 408793,
		"path": "../public/assets/index-CwymwWmE.js"
	},
	"/assets/jag-students-banner-D85LiiNM.png": {
		"type": "image/png",
		"etag": "\"44e76-sU7lLVjWa5ReltNpCYHCsZkKXL8\"",
		"mtime": "2026-12-05T05:46:10.139Z",
		"size": 282230,
		"path": "../public/assets/jag-students-banner-D85LiiNM.png"
	},
	"/assets/external-link-Bos9wpuA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef-hkygceWblE+rM5UTtO5oQzLdydU\"",
		"mtime": "2026-12-05T05:46:10.135Z",
		"size": 239,
		"path": "../public/assets/external-link-Bos9wpuA.js"
	},
	"/assets/dist-yrCHLXWV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"91e8-GalwFlVUdySIgkycnKbNm7HbJR4\"",
		"mtime": "2026-12-05T05:46:10.134Z",
		"size": 37352,
		"path": "../public/assets/dist-yrCHLXWV.js"
	},
	"/assets/index.es-Dt7Jqjbg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24fce-ZSK9XzVXPtMgZ03XuH6xuAuzBE4\"",
		"mtime": "2026-12-05T05:46:10.136Z",
		"size": 151502,
		"path": "../public/assets/index.es-Dt7Jqjbg.js"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-05T05:46:13.013Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/jspdf.es.min-BR0wW1Ig.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"61973-y4z9gZmNzrumnd2MXw/jnp4U4+4\"",
		"mtime": "2026-12-05T05:46:10.136Z",
		"size": 399731,
		"path": "../public/assets/jspdf.es.min-BR0wW1Ig.js"
	},
	"/assets/jspdf.plugin.autotable-BHAWveyI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7674-BtcBIaspIE6mIy7NEm+VYToOhc0\"",
		"mtime": "2026-12-05T05:46:10.136Z",
		"size": 30324,
		"path": "../public/assets/jspdf.plugin.autotable-BHAWveyI.js"
	},
	"/assets/jsx-runtime-Y-6Mj8fl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2033-YoXjzgwfF7LCLuAL0myFEkcnLuw\"",
		"mtime": "2026-12-05T05:46:10.136Z",
		"size": 8243,
		"path": "../public/assets/jsx-runtime-Y-6Mj8fl.js"
	},
	"/assets/lazyRouteComponent-Dwf_LsTe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"104c-Kscmga0GGWBp5QixIFPzqrdNtlo\"",
		"mtime": "2026-12-05T05:46:10.136Z",
		"size": 4172,
		"path": "../public/assets/lazyRouteComponent-Dwf_LsTe.js"
	},
	"/assets/link-2-DidY4DLK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"163-tsCgxUbtstenOf/plP95fbfw6ds\"",
		"mtime": "2026-12-05T05:46:10.137Z",
		"size": 355,
		"path": "../public/assets/link-2-DidY4DLK.js"
	},
	"/assets/link-5mD5r0uG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2473-VxiNJ/wYtMOMG5xytdA8zxCeEt8\"",
		"mtime": "2026-12-05T05:46:10.137Z",
		"size": 9331,
		"path": "../public/assets/link-5mD5r0uG.js"
	},
	"/assets/matchContext-D4vOoz1g.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ce-m1RqgAd8/fWge7/pXx7VcWlxUqA\"",
		"mtime": "2026-12-05T05:46:10.137Z",
		"size": 206,
		"path": "../public/assets/matchContext-D4vOoz1g.js"
	},
	"/assets/media-BSFMWh3_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37260-6Zt78XWpB3ouSdO2euwaKHYLzeI\"",
		"mtime": "2026-12-05T05:46:10.137Z",
		"size": 225888,
		"path": "../public/assets/media-BSFMWh3_.js"
	},
	"/assets/message-circle-CoLXKC1N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e5-VV2O4TRY3e36g9wKfjk41PF4/BE\"",
		"mtime": "2026-12-05T05:46:10.137Z",
		"size": 229,
		"path": "../public/assets/message-circle-CoLXKC1N.js"
	},
	"/assets/profile._id-C8V_DX6s.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ccc-coZ5tRfmMiFNPOUe8bTSA/+cQfg\"",
		"mtime": "2026-12-05T05:46:10.138Z",
		"size": 3276,
		"path": "../public/assets/profile._id-C8V_DX6s.js"
	},
	"/assets/purify.es-jg6xvWd7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7749-0xb9BxGemlO2vi/1y2T50bKiZCA\"",
		"mtime": "2026-12-05T05:46:10.138Z",
		"size": 30537,
		"path": "../public/assets/purify.es-jg6xvWd7.js"
	},
	"/assets/quote-CyisMzIU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"179-rvqJCX5vKLiGZAns4rGwn/qhT1c\"",
		"mtime": "2026-12-05T05:46:10.138Z",
		"size": 377,
		"path": "../public/assets/quote-CyisMzIU.js"
	},
	"/assets/rolldown-runtime-CNC7AqOf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36f-poL7VEo+W3rlEpE8cNtjWDVI11g\"",
		"mtime": "2026-12-05T05:46:10.138Z",
		"size": 879,
		"path": "../public/assets/rolldown-runtime-CNC7AqOf.js"
	},
	"/assets/route-BlfJHLVB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-Kg8WOtIbsj8ah1d032jCQmb0Yvo\"",
		"mtime": "2026-12-05T05:46:10.138Z",
		"size": 141,
		"path": "../public/assets/route-BlfJHLVB.js"
	},
	"/assets/routes-B-qHm-eY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2deb-PdbzlJc/O58xRiv/9G9YIfx7D8Q\"",
		"mtime": "2026-12-05T05:46:10.138Z",
		"size": 11755,
		"path": "../public/assets/routes-B-qHm-eY.js"
	},
	"/assets/settings-DmZ6dhOS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b64-3UF+no5jRhUEmEZlinubFlSawBA\"",
		"mtime": "2026-12-05T05:46:10.138Z",
		"size": 11108,
		"path": "../public/assets/settings-DmZ6dhOS.js"
	},
	"/assets/sprout-DT7W9IDD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"396-icF333uTIXr0XukEmcRhccKeqdc\"",
		"mtime": "2026-12-05T05:46:10.138Z",
		"size": 918,
		"path": "../public/assets/sprout-DT7W9IDD.js"
	},
	"/assets/styles-C3lrfSBL.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"df9d-+rN261rbKVQBCDJSSpopCOrDfuM\"",
		"mtime": "2026-12-05T05:46:10.139Z",
		"size": 57245,
		"path": "../public/assets/styles-C3lrfSBL.css"
	},
	"/assets/textarea-D-8PzuL-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"233-xQegSjq/Cp9GKDsE9tHajvyWIlo\"",
		"mtime": "2026-12-05T05:46:10.138Z",
		"size": 563,
		"path": "../public/assets/textarea-D-8PzuL-.js"
	},
	"/assets/trash-2-gJl7NuOX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21b-iwvY4wGoLaupaN0Mh89vV5sY1/U\"",
		"mtime": "2026-12-05T05:46:10.138Z",
		"size": 539,
		"path": "../public/assets/trash-2-gJl7NuOX.js"
	},
	"/assets/preload-helper-Czpn1I53.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ac-sE+5KsaRXTMfwOfrOATQajMSGV4\"",
		"mtime": "2026-12-05T05:46:10.137Z",
		"size": 1196,
		"path": "../public/assets/preload-helper-Czpn1I53.js"
	},
	"/assets/posts._id-BKSnBfKm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2fe62-1DdVoVxvUlO5074Fek2NGK3ZQJE\"",
		"mtime": "2026-12-05T05:46:10.137Z",
		"size": 196194,
		"path": "../public/assets/posts._id-BKSnBfKm.js"
	},
	"/assets/notifications-Dt5lsC4m.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9d5-cH5Oth5+Qjyf00U5YY9zssCI4YM\"",
		"mtime": "2026-12-05T05:46:10.137Z",
		"size": 2517,
		"path": "../public/assets/notifications-Dt5lsC4m.js"
	},
	"/assets/useRouter-B6TaAikg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f2-N7yjUBiFtISwyozNtQk7HxWaW0Y\"",
		"mtime": "2026-12-05T05:46:10.138Z",
		"size": 242,
		"path": "../public/assets/useRouter-B6TaAikg.js"
	},
	"/assets/useNavigate-C3q-Xn9I.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"110-ZDMvPvNQa8sGai1JPo6ughazr/w\"",
		"mtime": "2026-12-05T05:46:10.138Z",
		"size": 272,
		"path": "../public/assets/useNavigate-C3q-Xn9I.js"
	},
	"/assets/typeof-B5XbjTb1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f-yPXEOGyFHb1Ws7OoWyWNEEBz4mQ\"",
		"mtime": "2026-12-05T05:46:10.138Z",
		"size": 271,
		"path": "../public/assets/typeof-B5XbjTb1.js"
	},
	"/assets/useSelector-BtLhq0Qq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"86d-pLhZ7t/+GVkNO0CFEx6lL+9xCUA\"",
		"mtime": "2026-12-05T05:46:10.138Z",
		"size": 2157,
		"path": "../public/assets/useSelector-BtLhq0Qq.js"
	},
	"/assets/useServerFn-xtGrwkgi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c1-Ox/QBbWho25CeNv7TZzjMtpTxlY\"",
		"mtime": "2026-12-05T05:46:10.138Z",
		"size": 449,
		"path": "../public/assets/useServerFn-xtGrwkgi.js"
	},
	"/assets/utils-plUUEMax.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"168ad-2UnIUVE77QNbgulfa8hyXTEE1bs\"",
		"mtime": "2026-12-05T05:46:10.139Z",
		"size": 92333,
		"path": "../public/assets/utils-plUUEMax.js"
	},
	"/assets/users-CXdA3iF6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"126-C6IA3553SGhRyVDFqPwCSdpto60\"",
		"mtime": "2026-12-05T05:46:10.138Z",
		"size": 294,
		"path": "../public/assets/users-CXdA3iF6.js"
	},
	"/assets/youtube-CGSxoeme.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8cd-HYTIWHv0cfW7UJLyPIqW0eJdWfk\"",
		"mtime": "2026-12-05T05:46:10.139Z",
		"size": 2253,
		"path": "../public/assets/youtube-CGSxoeme.js"
	},
	"/assets/duba/Commemorative_Portrait_of_Kumaalaa_Jaatanii_Alii_Tandhuu_6c5c5401.png": {
		"type": "image/png",
		"etag": "\"27d0b4-D+6HQHtX9zPMcfIrDOY+HCh8uoI\"",
		"mtime": "2026-12-05T05:46:13.015Z",
		"size": 2609332,
		"path": "../public/assets/duba/Commemorative_Portrait_of_Kumaalaa_Jaatanii_Alii_Tandhuu_6c5c5401.png"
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
