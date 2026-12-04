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
		"mtime": "2026-12-04T09:52:29.256Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/PostCard-CnwdJuFK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"df7-xHFo0numxHtgRinZB0zh7scKhyg\"",
		"mtime": "2026-12-04T09:52:26.469Z",
		"size": 3575,
		"path": "../public/assets/PostCard-CnwdJuFK.js"
	},
	"/assets/auth-DtuK2vi6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1179-T/G0bxAvNioRv1Ke9FvGqNxMPgg\"",
		"mtime": "2026-12-04T09:52:26.469Z",
		"size": 4473,
		"path": "../public/assets/auth-DtuK2vi6.js"
	},
	"/assets/button-DiwsY0sb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1494-XrDgQkgMY4ih9ZYVzYvfvhcF7IQ\"",
		"mtime": "2026-12-04T09:52:26.469Z",
		"size": 5268,
		"path": "../public/assets/button-DiwsY0sb.js"
	},
	"/assets/about-evAAzQiN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"263e-P74ZOuiSwW7D6WUwy+lzfKcp/qM\"",
		"mtime": "2026-12-04T09:52:26.469Z",
		"size": 9790,
		"path": "../public/assets/about-evAAzQiN.js"
	},
	"/assets/admin-DZ5B1k7f.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ba7b-wI4Xt/XUsSBEn0Aln1aABlH8TFw\"",
		"mtime": "2026-12-04T09:52:26.469Z",
		"size": 47739,
		"path": "../public/assets/admin-DZ5B1k7f.js"
	},
	"/assets/YouTubeEmbed-C2-zB26A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"68c-UA9NShkxaZNml8QGIcsaz7orOjI\"",
		"mtime": "2026-12-04T09:52:26.469Z",
		"size": 1676,
		"path": "../public/assets/YouTubeEmbed-C2-zB26A.js"
	},
	"/assets/credit-card-HMVsyWru.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17a-W36xA7G0chnyi1kEhG9+yPpjTmU\"",
		"mtime": "2026-12-04T09:52:26.469Z",
		"size": 378,
		"path": "../public/assets/credit-card-HMVsyWru.js"
	},
	"/assets/experiences-B_I4x7Uz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"733-Gz7qN2RNpYDX7qZVqJ0syOnZnFI\"",
		"mtime": "2026-12-04T09:52:26.470Z",
		"size": 1843,
		"path": "../public/assets/experiences-B_I4x7Uz.js"
	},
	"/assets/explore-BD4CdMD1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e4e-gfyUeYTOcE/ig2q14kK11PgZ+ms\"",
		"mtime": "2026-12-04T09:52:26.470Z",
		"size": 3662,
		"path": "../public/assets/explore-BD4CdMD1.js"
	},
	"/assets/constants-D5PJRIct.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"385-JVk4d30sQW6LfDSSAgeak4pFVFg\"",
		"mtime": "2026-12-04T09:52:26.469Z",
		"size": 901,
		"path": "../public/assets/constants-D5PJRIct.js"
	},
	"/assets/external-link-B0A9zd92.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef-XjRi8l7myY/UawNEC54Yi1D4Nlw\"",
		"mtime": "2026-12-04T09:52:26.470Z",
		"size": 239,
		"path": "../public/assets/external-link-B0A9zd92.js"
	},
	"/assets/eye-Ck8mg2QF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f4-sKMFVdWTgKbd8SumXDcN45Y0VBA\"",
		"mtime": "2026-12-04T09:52:26.470Z",
		"size": 244,
		"path": "../public/assets/eye-Ck8mg2QF.js"
	},
	"/assets/create-CJt2aoNX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"65645-xa4bprsh4UFc7cT7ng7BFhi1Uoc\"",
		"mtime": "2026-12-04T09:52:26.469Z",
		"size": 415301,
		"path": "../public/assets/create-CJt2aoNX.js"
	},
	"/assets/graduation-cap-CDdj2_BR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"140-McQczrnMlu5SeQrq79bY0EIFyHo\"",
		"mtime": "2026-12-04T09:52:26.470Z",
		"size": 320,
		"path": "../public/assets/graduation-cap-CDdj2_BR.js"
	},
	"/assets/i18n-xGowh6oi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b7a7-2UlV2YG/uVLrqB7ZEjv9nGSRSwU\"",
		"mtime": "2026-12-04T09:52:26.470Z",
		"size": 47015,
		"path": "../public/assets/i18n-xGowh6oi.js"
	},
	"/assets/html2canvas-CshxQvNN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30b8d-nt1FVLhcCKhaGHjxZjLX/QCcQ60\"",
		"mtime": "2026-12-04T09:52:26.470Z",
		"size": 199565,
		"path": "../public/assets/html2canvas-CshxQvNN.js"
	},
	"/assets/index.es-Dt7Jqjbg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24fce-ZSK9XzVXPtMgZ03XuH6xuAuzBE4\"",
		"mtime": "2026-12-04T09:52:26.470Z",
		"size": 151502,
		"path": "../public/assets/index.es-Dt7Jqjbg.js"
	},
	"/assets/index-vNPnuuNl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6399f-7CCPwfbmUKoxrMYA7T9zPXVMIiY\"",
		"mtime": "2026-12-04T09:52:26.469Z",
		"size": 407967,
		"path": "../public/assets/index-vNPnuuNl.js"
	},
	"/assets/jag-students-banner-D85LiiNM.png": {
		"type": "image/png",
		"etag": "\"44e76-sU7lLVjWa5ReltNpCYHCsZkKXL8\"",
		"mtime": "2026-12-04T09:52:26.473Z",
		"size": 282230,
		"path": "../public/assets/jag-students-banner-D85LiiNM.png"
	},
	"/assets/dist-yrCHLXWV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"91e8-GalwFlVUdySIgkycnKbNm7HbJR4\"",
		"mtime": "2026-12-04T09:52:26.469Z",
		"size": 37352,
		"path": "../public/assets/dist-yrCHLXWV.js"
	},
	"/assets/favicon-B9ohvQz6.png": {
		"type": "image/png",
		"etag": "\"1d58-POnLgLGxuCTs5jB8GA1vH1nsAGE\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 7512,
		"path": "../public/assets/favicon-B9ohvQz6.png"
	},
	"/assets/heart-DB_K5ael.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-CFj9272iAG/zuCa396ivWFA1mIE\"",
		"mtime": "2026-12-04T09:52:26.470Z",
		"size": 246,
		"path": "../public/assets/heart-DB_K5ael.js"
	},
	"/assets/jag-logo-m6MwTK-r.jpg": {
		"type": "image/jpeg",
		"etag": "\"1683b-xy+6fiR/dI1QvAKafFDiWIRuZdo\"",
		"mtime": "2026-12-04T09:52:26.473Z",
		"size": 92219,
		"path": "../public/assets/jag-logo-m6MwTK-r.jpg"
	},
	"/assets/jspdf.es.min-BR0wW1Ig.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"61973-y4z9gZmNzrumnd2MXw/jnp4U4+4\"",
		"mtime": "2026-12-04T09:52:26.471Z",
		"size": 399731,
		"path": "../public/assets/jspdf.es.min-BR0wW1Ig.js"
	},
	"/assets/jspdf.plugin.autotable-BHAWveyI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7674-BtcBIaspIE6mIy7NEm+VYToOhc0\"",
		"mtime": "2026-12-04T09:52:26.471Z",
		"size": 30324,
		"path": "../public/assets/jspdf.plugin.autotable-BHAWveyI.js"
	},
	"/assets/jsx-runtime-Y-6Mj8fl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2033-YoXjzgwfF7LCLuAL0myFEkcnLuw\"",
		"mtime": "2026-12-04T09:52:26.471Z",
		"size": 8243,
		"path": "../public/assets/jsx-runtime-Y-6Mj8fl.js"
	},
	"/assets/lazyRouteComponent-Dwf_LsTe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"104c-Kscmga0GGWBp5QixIFPzqrdNtlo\"",
		"mtime": "2026-12-04T09:52:26.471Z",
		"size": 4172,
		"path": "../public/assets/lazyRouteComponent-Dwf_LsTe.js"
	},
	"/assets/link-2-Cgr8oQDx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"163-vxf/QiMQgsJZ7UYzSayQrmOQGRs\"",
		"mtime": "2026-12-04T09:52:26.471Z",
		"size": 355,
		"path": "../public/assets/link-2-Cgr8oQDx.js"
	},
	"/assets/matchContext-D4vOoz1g.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ce-m1RqgAd8/fWge7/pXx7VcWlxUqA\"",
		"mtime": "2026-12-04T09:52:26.471Z",
		"size": 206,
		"path": "../public/assets/matchContext-D4vOoz1g.js"
	},
	"/assets/link-5mD5r0uG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2473-VxiNJ/wYtMOMG5xytdA8zxCeEt8\"",
		"mtime": "2026-12-04T09:52:26.471Z",
		"size": 9331,
		"path": "../public/assets/link-5mD5r0uG.js"
	},
	"/assets/message-circle-6Bb6GiF4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e5-Ven2/pOryBNAjbMv9yh2YHkfhzs\"",
		"mtime": "2026-12-04T09:52:26.471Z",
		"size": 229,
		"path": "../public/assets/message-circle-6Bb6GiF4.js"
	},
	"/assets/notifications-6wz98WSH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9d5-xaZNyW3WzGwRo938BxrpUL6PA74\"",
		"mtime": "2026-12-04T09:52:26.471Z",
		"size": 2517,
		"path": "../public/assets/notifications-6wz98WSH.js"
	},
	"/assets/posts._id-uOQ3ptgP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2fe3c-Y8rvghFyhBGDK1cJ2Qqv+kVzSlE\"",
		"mtime": "2026-12-04T09:52:26.471Z",
		"size": 196156,
		"path": "../public/assets/posts._id-uOQ3ptgP.js"
	},
	"/assets/preload-helper-Czpn1I53.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ac-sE+5KsaRXTMfwOfrOATQajMSGV4\"",
		"mtime": "2026-12-04T09:52:26.471Z",
		"size": 1196,
		"path": "../public/assets/preload-helper-Czpn1I53.js"
	},
	"/assets/profile._id-CMCscxPa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ccc-pfYE3G47iM7wZ+cgMSVyXl+UFOo\"",
		"mtime": "2026-12-04T09:52:26.471Z",
		"size": 3276,
		"path": "../public/assets/profile._id-CMCscxPa.js"
	},
	"/assets/purify.es-jg6xvWd7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7749-0xb9BxGemlO2vi/1y2T50bKiZCA\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 30537,
		"path": "../public/assets/purify.es-jg6xvWd7.js"
	},
	"/assets/quote-Dfm5ONZj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"179-O2GivDZSt2hgx36KkqgNKyCvvJs\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 377,
		"path": "../public/assets/quote-Dfm5ONZj.js"
	},
	"/assets/media-D0DgQ635.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37265-jSVzmfWrcLwlFmnkO3DkE8u8B4U\"",
		"mtime": "2026-12-04T09:52:26.471Z",
		"size": 225893,
		"path": "../public/assets/media-D0DgQ635.js"
	},
	"/assets/rolldown-runtime-CNC7AqOf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36f-poL7VEo+W3rlEpE8cNtjWDVI11g\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 879,
		"path": "../public/assets/rolldown-runtime-CNC7AqOf.js"
	},
	"/assets/settings-BaUyO3NM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b64-Y3Gt1iDpIMkfxK5pwJ4p1SrqGuo\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 11108,
		"path": "../public/assets/settings-BaUyO3NM.js"
	},
	"/assets/sprout-VJ-LV7A2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"396-ECpRjwYhuAw9OaKUXUgJbohkOQ4\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 918,
		"path": "../public/assets/sprout-VJ-LV7A2.js"
	},
	"/assets/route-DtR6vlge.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-xRThMWCW2BxdZGlefhUPcY8jUgw\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 141,
		"path": "../public/assets/route-DtR6vlge.js"
	},
	"/assets/textarea-D-8PzuL-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"233-xQegSjq/Cp9GKDsE9tHajvyWIlo\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 563,
		"path": "../public/assets/textarea-D-8PzuL-.js"
	},
	"/assets/trash-2-Dkk4xiRE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21b-XBz37Sn8QxH1oA0NtoRIv2Gia5g\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 539,
		"path": "../public/assets/trash-2-Dkk4xiRE.js"
	},
	"/assets/routes-CgaoiYWN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3150-MNVv8W+2imMRCD8Tq+WAGpZAc5A\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 12624,
		"path": "../public/assets/routes-CgaoiYWN.js"
	},
	"/assets/styles-C-BQEsd3.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"df78-xDfYMTajsMJ/xPPDS8B300vcJKM\"",
		"mtime": "2026-12-04T09:52:26.473Z",
		"size": 57208,
		"path": "../public/assets/styles-C-BQEsd3.css"
	},
	"/assets/typeof-B5XbjTb1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f-yPXEOGyFHb1Ws7OoWyWNEEBz4mQ\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 271,
		"path": "../public/assets/typeof-B5XbjTb1.js"
	},
	"/assets/useNavigate-C3q-Xn9I.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"110-ZDMvPvNQa8sGai1JPo6ughazr/w\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 272,
		"path": "../public/assets/useNavigate-C3q-Xn9I.js"
	},
	"/assets/useRouter-B6TaAikg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f2-N7yjUBiFtISwyozNtQk7HxWaW0Y\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 242,
		"path": "../public/assets/useRouter-B6TaAikg.js"
	},
	"/assets/utils-plUUEMax.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"168ad-2UnIUVE77QNbgulfa8hyXTEE1bs\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 92333,
		"path": "../public/assets/utils-plUUEMax.js"
	},
	"/assets/youtube-IODLxSKB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"89c-En5G0X2Bon5TgcAqxLqhnQywkeU\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 2204,
		"path": "../public/assets/youtube-IODLxSKB.js"
	},
	"/assets/useSelector-BtLhq0Qq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"86d-pLhZ7t/+GVkNO0CFEx6lL+9xCUA\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 2157,
		"path": "../public/assets/useSelector-BtLhq0Qq.js"
	},
	"/assets/useServerFn-xtGrwkgi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c1-Ox/QBbWho25CeNv7TZzjMtpTxlY\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 449,
		"path": "../public/assets/useServerFn-xtGrwkgi.js"
	},
	"/assets/users-C6qEWcN2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"126-LIY9F24x+3EDbTpW+j5K02fKRaE\"",
		"mtime": "2026-12-04T09:52:26.472Z",
		"size": 294,
		"path": "../public/assets/users-C6qEWcN2.js"
	},
	"/assets/aistudio/Commemorative_Portrait_of_Kumaalaa_Jaatanii_Alii_Tandhuu_6c5c5401.png": {
		"type": "image/png",
		"etag": "\"27d0b4-D+6HQHtX9zPMcfIrDOY+HCh8uoI\"",
		"mtime": "2026-12-04T09:52:29.258Z",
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
