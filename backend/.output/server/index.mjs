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
	"/assets/BackButton-1h4tmvUt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ff-qKl/dMAYc8fanKOBDYwHoKwbHSQ\"",
		"mtime": "2026-12-05T14:06:04.794Z",
		"size": 767,
		"path": "../public/assets/BackButton-1h4tmvUt.js"
	},
	"/assets/ClientOnly-CHV8Xavu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"151-aS4mu5BPftSNjhXtzzD7Ez7SC2Q\"",
		"mtime": "2026-12-05T14:06:04.795Z",
		"size": 337,
		"path": "../public/assets/ClientOnly-CHV8Xavu.js"
	},
	"/assets/PostCard-DmXgZ5qW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"113e-qY3ghvC3WZc+6osbxfSfrYp16ZE\"",
		"mtime": "2026-12-05T14:06:04.795Z",
		"size": 4414,
		"path": "../public/assets/PostCard-DmXgZ5qW.js"
	},
	"/assets/auth-xiP1w0qy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15d8-Sw+Veji54DsvdZkPKVGEL3/lTTM\"",
		"mtime": "2026-12-05T14:06:04.797Z",
		"size": 5592,
		"path": "../public/assets/auth-xiP1w0qy.js"
	},
	"/assets/chevron-left-Buya06EA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"76-dF4UPZIgQoR9TBQKScWlVye5wls\"",
		"mtime": "2026-12-05T14:06:04.797Z",
		"size": 118,
		"path": "../public/assets/chevron-left-Buya06EA.js"
	},
	"/assets/constants-D5PJRIct.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"385-JVk4d30sQW6LfDSSAgeak4pFVFg\"",
		"mtime": "2026-12-05T14:06:04.797Z",
		"size": 901,
		"path": "../public/assets/constants-D5PJRIct.js"
	},
	"/assets/about-C65I2vA9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25ef-ZRAZAM7T9kxjSRdvnqDR1z1n2EU\"",
		"mtime": "2026-12-05T14:06:04.796Z",
		"size": 9711,
		"path": "../public/assets/about-C65I2vA9.js"
	},
	"/assets/credit-card--AJih1eZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17a-Z006CJX1eebU9wuhA36V9HV9cGM\"",
		"mtime": "2026-12-05T14:06:04.798Z",
		"size": 378,
		"path": "../public/assets/credit-card--AJih1eZ.js"
	},
	"/assets/dist-hxhd1OTj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"91ed-O0JazzQPmMCk5Q6I7QZwjERHNs4\"",
		"mtime": "2026-12-05T14:06:04.798Z",
		"size": 37357,
		"path": "../public/assets/dist-hxhd1OTj.js"
	},
	"/assets/experiences-Bmj6Vgg-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"777-fQYGHFoV3dko7dqaCZOW6frynVo\"",
		"mtime": "2026-12-05T14:06:04.798Z",
		"size": 1911,
		"path": "../public/assets/experiences-Bmj6Vgg-.js"
	},
	"/assets/eye-B54SfYeV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f4-DjUmIwnI24OYW3/9Txu3/pJ+vN4\"",
		"mtime": "2026-12-05T14:06:04.798Z",
		"size": 244,
		"path": "../public/assets/eye-B54SfYeV.js"
	},
	"/assets/explore-U1zGu_-a.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ea1-+7yC6LVjoMPWq/KV+pXyjjhrZP8\"",
		"mtime": "2026-12-05T14:06:04.798Z",
		"size": 3745,
		"path": "../public/assets/explore-U1zGu_-a.js"
	},
	"/assets/external-link-6GZ2h50e.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef-6Qv/948DNWWzhsRIYLJoSkkYtLc\"",
		"mtime": "2026-12-05T14:06:04.798Z",
		"size": 239,
		"path": "../public/assets/external-link-6GZ2h50e.js"
	},
	"/assets/heart-B_SVH2Eh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-i54/dVsl8856cx9QR4COh5F2+a4\"",
		"mtime": "2026-12-05T14:06:04.798Z",
		"size": 246,
		"path": "../public/assets/heart-B_SVH2Eh.js"
	},
	"/assets/favicon-B9ohvQz6.png": {
		"type": "image/png",
		"etag": "\"1d58-POnLgLGxuCTs5jB8GA1vH1nsAGE\"",
		"mtime": "2026-12-05T14:06:04.805Z",
		"size": 7512,
		"path": "../public/assets/favicon-B9ohvQz6.png"
	},
	"/assets/graduation-cap-B5DHDxJ3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"140-QSxmYQSbcOAKVVjNO58mLIuAmLs\"",
		"mtime": "2026-12-05T14:06:04.798Z",
		"size": 320,
		"path": "../public/assets/graduation-cap-B5DHDxJ3.js"
	},
	"/assets/admin-UsesvDlJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cd7b-QqOfwzjISFZkcHzmm84OvCwHQrI\"",
		"mtime": "2026-12-05T14:06:04.796Z",
		"size": 52603,
		"path": "../public/assets/admin-UsesvDlJ.js"
	},
	"/assets/i18n-xGQmZYQO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14232-x4jwLCMUSLVTqBJharTe4oXmvLQ\"",
		"mtime": "2026-12-05T14:06:04.798Z",
		"size": 82482,
		"path": "../public/assets/i18n-xGQmZYQO.js"
	},
	"/assets/html2canvas-CshxQvNN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30b8d-nt1FVLhcCKhaGHjxZjLX/QCcQ60\"",
		"mtime": "2026-12-05T14:06:04.798Z",
		"size": 199565,
		"path": "../public/assets/html2canvas-CshxQvNN.js"
	},
	"/assets/create-BxcdBXYI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"65526-SOfyhxEinTxahz7uIDMBOibMaF8\"",
		"mtime": "2026-12-05T14:06:04.797Z",
		"size": 415014,
		"path": "../public/assets/create-BxcdBXYI.js"
	},
	"/assets/index-BXBhTeFB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"640ba-fxntXFtDiSIMimnlYL9oiNLA6IY\"",
		"mtime": "2026-12-05T14:06:04.794Z",
		"size": 409786,
		"path": "../public/assets/index-BXBhTeFB.js"
	},
	"/assets/jag-logo-m6MwTK-r.jpg": {
		"type": "image/jpeg",
		"etag": "\"1683b-xy+6fiR/dI1QvAKafFDiWIRuZdo\"",
		"mtime": "2026-12-05T14:06:04.805Z",
		"size": 92219,
		"path": "../public/assets/jag-logo-m6MwTK-r.jpg"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-05T14:06:08.189Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/YouTubeEmbed-UYKiynKt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"68c-8Usok5hEBYO62pybZHUXFtJG8K8\"",
		"mtime": "2026-12-05T14:06:04.796Z",
		"size": 1676,
		"path": "../public/assets/YouTubeEmbed-UYKiynKt.js"
	},
	"/assets/index.es-Dt7Jqjbg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24fce-ZSK9XzVXPtMgZ03XuH6xuAuzBE4\"",
		"mtime": "2026-12-05T14:06:04.799Z",
		"size": 151502,
		"path": "../public/assets/index.es-Dt7Jqjbg.js"
	},
	"/assets/jspdf.plugin.autotable-BHAWveyI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7674-BtcBIaspIE6mIy7NEm+VYToOhc0\"",
		"mtime": "2026-12-05T14:06:04.799Z",
		"size": 30324,
		"path": "../public/assets/jspdf.plugin.autotable-BHAWveyI.js"
	},
	"/assets/link-2-BpSd4PAU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28f-aSHi4h7iHRQ9mmDruD3mEV3DS64\"",
		"mtime": "2026-12-05T14:06:04.799Z",
		"size": 655,
		"path": "../public/assets/link-2-BpSd4PAU.js"
	},
	"/assets/matchContext-b8TKQKeJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ce-7ep99EBzwtaE2dPzP/HdJTuOd+w\"",
		"mtime": "2026-12-05T14:06:04.799Z",
		"size": 206,
		"path": "../public/assets/matchContext-b8TKQKeJ.js"
	},
	"/assets/jag-students-banner-D85LiiNM.png": {
		"type": "image/png",
		"etag": "\"44e76-sU7lLVjWa5ReltNpCYHCsZkKXL8\"",
		"mtime": "2026-12-05T14:06:04.805Z",
		"size": 282230,
		"path": "../public/assets/jag-students-banner-D85LiiNM.png"
	},
	"/assets/message-circle-Ceuls_ku.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e5-U50kxYMYOEnaj46qu4Mq+z0OOmw\"",
		"mtime": "2026-12-05T14:06:04.800Z",
		"size": 229,
		"path": "../public/assets/message-circle-Ceuls_ku.js"
	},
	"/assets/not-found-DIgawKw1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37-RTB6YH5iXRKeXz1Sn6ZQ+vS0lnc\"",
		"mtime": "2026-12-05T14:06:04.800Z",
		"size": 55,
		"path": "../public/assets/not-found-DIgawKw1.js"
	},
	"/assets/media-Dti8yh5J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"372d0-1j91po5tMZUCq1F5GLAJY/igkJI\"",
		"mtime": "2026-12-05T14:06:04.799Z",
		"size": 226e3,
		"path": "../public/assets/media-Dti8yh5J.js"
	},
	"/assets/jspdf.es.min-BR0wW1Ig.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"61973-y4z9gZmNzrumnd2MXw/jnp4U4+4\"",
		"mtime": "2026-12-05T14:06:04.799Z",
		"size": 399731,
		"path": "../public/assets/jspdf.es.min-BR0wW1Ig.js"
	},
	"/assets/notifications-BnYz1Yk7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a23-9lNq1Vb60KauXoPU+h4Y+srgnzI\"",
		"mtime": "2026-12-05T14:06:04.800Z",
		"size": 2595,
		"path": "../public/assets/notifications-BnYz1Yk7.js"
	},
	"/assets/profile._id-B_mH1gaB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d63-LVutlP1OrQaPSvfpECsnfNw0MW8\"",
		"mtime": "2026-12-05T14:06:04.800Z",
		"size": 3427,
		"path": "../public/assets/profile._id-B_mH1gaB.js"
	},
	"/assets/purify.es-jg6xvWd7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7749-0xb9BxGemlO2vi/1y2T50bKiZCA\"",
		"mtime": "2026-12-05T14:06:04.801Z",
		"size": 30537,
		"path": "../public/assets/purify.es-jg6xvWd7.js"
	},
	"/assets/rolldown-runtime-CNC7AqOf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36f-poL7VEo+W3rlEpE8cNtjWDVI11g\"",
		"mtime": "2026-12-05T14:06:04.801Z",
		"size": 879,
		"path": "../public/assets/rolldown-runtime-CNC7AqOf.js"
	},
	"/assets/route-CMXbLMbd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-aaR1Los697ZAfEVodsWHygj8bEc\"",
		"mtime": "2026-12-05T14:06:04.801Z",
		"size": 141,
		"path": "../public/assets/route-CMXbLMbd.js"
	},
	"/assets/routes-DMwa-dh3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3568-L3k9W8E+yAw7hPUK0BSw1hrEftk\"",
		"mtime": "2026-12-05T14:06:04.801Z",
		"size": 13672,
		"path": "../public/assets/routes-DMwa-dh3.js"
	},
	"/assets/settings-Cd8JtFww.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b92-WjM+TUkNh7ugAikqYmUlVhhHBjU\"",
		"mtime": "2026-12-05T14:06:04.802Z",
		"size": 11154,
		"path": "../public/assets/settings-Cd8JtFww.js"
	},
	"/assets/sprout-ClOm1Lcq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"396-CcHv4O9gaIw6mMeWCZScOZn3Us4\"",
		"mtime": "2026-12-05T14:06:04.803Z",
		"size": 918,
		"path": "../public/assets/sprout-ClOm1Lcq.js"
	},
	"/assets/quote-CWc1Cd71.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"179-Uezut6j4BxGqOoRCDuYC9hGAdLM\"",
		"mtime": "2026-12-05T14:06:04.801Z",
		"size": 377,
		"path": "../public/assets/quote-CWc1Cd71.js"
	},
	"/assets/styles-e_Jp9I_B.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"ed05-dBZXcVhGeC8uuhHMAd9vrga9aHQ\"",
		"mtime": "2026-12-05T14:06:04.806Z",
		"size": 60677,
		"path": "../public/assets/styles-e_Jp9I_B.css"
	},
	"/assets/pencil-BoYfTSUY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"108-6Ys4PRnHVYiSC3Q+jOUerb6b9kk\"",
		"mtime": "2026-12-05T14:06:04.800Z",
		"size": 264,
		"path": "../public/assets/pencil-BoYfTSUY.js"
	},
	"/assets/link-Ch_T09TB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"244d-RiKgn8lGxCO36QAAFs6qlv6YXqM\"",
		"mtime": "2026-12-05T14:06:04.799Z",
		"size": 9293,
		"path": "../public/assets/link-Ch_T09TB.js"
	},
	"/assets/textarea-CK2B0Hhe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"232-9CMloKG0C2BrYlIrodE/GyfhS98\"",
		"mtime": "2026-12-05T14:06:04.804Z",
		"size": 562,
		"path": "../public/assets/textarea-CK2B0Hhe.js"
	},
	"/assets/lazyRouteComponent-B07y_WnR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ffe-LiaNUDewnGY8KWzndKUkwTIr92E\"",
		"mtime": "2026-12-05T14:06:04.799Z",
		"size": 4094,
		"path": "../public/assets/lazyRouteComponent-B07y_WnR.js"
	},
	"/assets/preload-helper-Czpn1I53.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ac-sE+5KsaRXTMfwOfrOATQajMSGV4\"",
		"mtime": "2026-12-05T14:06:04.800Z",
		"size": 1196,
		"path": "../public/assets/preload-helper-Czpn1I53.js"
	},
	"/assets/posts._id-DURw5leZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30184-XPNsl/EQrwMDe4L/fAlRXymOj3A\"",
		"mtime": "2026-12-05T14:06:04.800Z",
		"size": 196996,
		"path": "../public/assets/posts._id-DURw5leZ.js"
	},
	"/assets/trash-2-BfQMm65g.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13c-es4mxGLYubIJ0tz3I19NQLUn4ws\"",
		"mtime": "2026-12-05T14:06:04.804Z",
		"size": 316,
		"path": "../public/assets/trash-2-BfQMm65g.js"
	},
	"/assets/typeof-B5XbjTb1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f-yPXEOGyFHb1Ws7OoWyWNEEBz4mQ\"",
		"mtime": "2026-12-05T14:06:04.804Z",
		"size": 271,
		"path": "../public/assets/typeof-B5XbjTb1.js"
	},
	"/assets/useQuery-Bz876lMo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f37a-a8cbDmUqwLpm/GPNJz2pRGOiJY0\"",
		"mtime": "2026-12-05T14:06:04.804Z",
		"size": 62330,
		"path": "../public/assets/useQuery-Bz876lMo.js"
	},
	"/assets/users-DU4na0nr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"126-hAyIlbOFIz9Mi/nV3kX9rvIm3w8\"",
		"mtime": "2026-12-05T14:06:04.805Z",
		"size": 294,
		"path": "../public/assets/users-DU4na0nr.js"
	},
	"/assets/wallet-COGuZzlu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"257-IoGKRjxDtPoZzP/IaM9gF6VlNsw\"",
		"mtime": "2026-12-05T14:06:04.805Z",
		"size": 599,
		"path": "../public/assets/wallet-COGuZzlu.js"
	},
	"/assets/youtube-B88teSLf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8cd-zpulsq5F3eayKDiQaBWk32mqdcY\"",
		"mtime": "2026-12-05T14:06:04.805Z",
		"size": 2253,
		"path": "../public/assets/youtube-B88teSLf.js"
	},
	"/assets/withdraw-DjXvgCiY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"252a-qEdiMzVDEWIa6j7EclthE4LHjZA\"",
		"mtime": "2026-12-05T14:06:04.805Z",
		"size": 9514,
		"path": "../public/assets/withdraw-DjXvgCiY.js"
	},
	"/assets/useServerFn-GwGob3KX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19f-0Xp3Zo3TYrBGan9Vm4FZRdsDMrE\"",
		"mtime": "2026-12-05T14:06:04.804Z",
		"size": 415,
		"path": "../public/assets/useServerFn-GwGob3KX.js"
	},
	"/assets/useNavigate-Cfbt5m4G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"eb-88ZhE39nIeId1+o3I9bbL59t/c8\"",
		"mtime": "2026-12-05T14:06:04.804Z",
		"size": 235,
		"path": "../public/assets/useNavigate-Cfbt5m4G.js"
	},
	"/assets/useSelector-CZeVsbWb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"27af-M93xj/mja0AN7mIQDHTh+yEprFA\"",
		"mtime": "2026-12-05T14:06:04.804Z",
		"size": 10159,
		"path": "../public/assets/useSelector-CZeVsbWb.js"
	},
	"/assets/duba/Commemorative_Portrait_of_Kumaalaa_Jaatanii_Alii_Tandhuu_6c5c5401.png": {
		"type": "image/png",
		"etag": "\"27d0b4-D+6HQHtX9zPMcfIrDOY+HCh8uoI\"",
		"mtime": "2026-12-05T14:06:08.192Z",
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
