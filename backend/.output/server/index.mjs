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
	"/assets/YouTubeEmbed-C_KZyxoV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"660-YavIiC9z8z9DBBsfL5PyI6FyeBA\"",
		"mtime": "2026-12-04T09:29:19.572Z",
		"size": 1632,
		"path": "../public/assets/YouTubeEmbed-C_KZyxoV.js"
	},
	"/assets/PostCard-DZHFQ9BJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"df7-nvQUQtZhnhURkCZn0+kb5JUbk3U\"",
		"mtime": "2026-12-04T09:29:19.572Z",
		"size": 3575,
		"path": "../public/assets/PostCard-DZHFQ9BJ.js"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-04T09:29:22.230Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/about-KN8KzdNl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"263e-7npkIzu2zbNgH8A2lzVjAyLX3SY\"",
		"mtime": "2026-12-04T09:29:19.572Z",
		"size": 9790,
		"path": "../public/assets/about-KN8KzdNl.js"
	},
	"/assets/auth-Cyj1aL8x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"114d-7y4zK9y/2ev2MKmCcdhQ5Ybvx5g\"",
		"mtime": "2026-12-04T09:29:19.572Z",
		"size": 4429,
		"path": "../public/assets/auth-Cyj1aL8x.js"
	},
	"/assets/button-DFJzEETi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1468-jZ+47qIiiT9J3qM6pdRAYGFVSkg\"",
		"mtime": "2026-12-04T09:29:19.572Z",
		"size": 5224,
		"path": "../public/assets/button-DFJzEETi.js"
	},
	"/assets/constants-D5PJRIct.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"385-JVk4d30sQW6LfDSSAgeak4pFVFg\"",
		"mtime": "2026-12-04T09:29:19.572Z",
		"size": 901,
		"path": "../public/assets/constants-D5PJRIct.js"
	},
	"/assets/admin-ib85GZgR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ae4a-g4Za0DXIa6+wBnzZkAy7OgR9S5Y\"",
		"mtime": "2026-12-04T09:29:19.572Z",
		"size": 44618,
		"path": "../public/assets/admin-ib85GZgR.js"
	},
	"/assets/credit-card-D1KVMhKt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17a-wDcV2p8Rw0y/k/V6uwIJtkudRZY\"",
		"mtime": "2026-12-04T09:29:19.573Z",
		"size": 378,
		"path": "../public/assets/credit-card-D1KVMhKt.js"
	},
	"/assets/explore-B2pBvGK3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e22-7U08PLYP0AqGzRg4FbCTYEJ+Ylw\"",
		"mtime": "2026-12-04T09:29:19.573Z",
		"size": 3618,
		"path": "../public/assets/explore-B2pBvGK3.js"
	},
	"/assets/external-link-CAi2rv26.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef-KQyxc8seEc0SoxvR5H4f7FE3lDk\"",
		"mtime": "2026-12-04T09:29:19.573Z",
		"size": 239,
		"path": "../public/assets/external-link-CAi2rv26.js"
	},
	"/assets/eye-CvY1_VRx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f4-c4RAz9uxIZHg0OpS4Kg/i+n5Ky0\"",
		"mtime": "2026-12-04T09:29:19.573Z",
		"size": 244,
		"path": "../public/assets/eye-CvY1_VRx.js"
	},
	"/assets/heart-DfBPUJ7r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-7J0PvOsKDyJImfgXcd046y+UPc8\"",
		"mtime": "2026-12-04T09:29:19.573Z",
		"size": 246,
		"path": "../public/assets/heart-DfBPUJ7r.js"
	},
	"/assets/experiences-DnwJJhNy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"733-EAfHYjtG5SYuUZQiwQadiGntLUw\"",
		"mtime": "2026-12-04T09:29:19.573Z",
		"size": 1843,
		"path": "../public/assets/experiences-DnwJJhNy.js"
	},
	"/assets/i18n-uT8_o4G_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b511-VLNvW8JLmRmH7IALiHLZIPwHd7Y\"",
		"mtime": "2026-12-04T09:29:19.573Z",
		"size": 46353,
		"path": "../public/assets/i18n-uT8_o4G_.js"
	},
	"/assets/jag-logo-m6MwTK-r.jpg": {
		"type": "image/jpeg",
		"etag": "\"1683b-xy+6fiR/dI1QvAKafFDiWIRuZdo\"",
		"mtime": "2026-12-04T09:29:19.575Z",
		"size": 92219,
		"path": "../public/assets/jag-logo-m6MwTK-r.jpg"
	},
	"/assets/graduation-cap-oKdTpXrk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"140-NfmB6W0wPwBQCHz05EgTUTqqMnk\"",
		"mtime": "2026-12-04T09:29:19.573Z",
		"size": 320,
		"path": "../public/assets/graduation-cap-oKdTpXrk.js"
	},
	"/assets/jsx-runtime-DstsIn2u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2368-cOOJrwvW8emg0zmecqF7sV8zQL4\"",
		"mtime": "2026-12-04T09:29:19.573Z",
		"size": 9064,
		"path": "../public/assets/jsx-runtime-DstsIn2u.js"
	},
	"/assets/link-2-BrB6wujj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"163-lZafSAdjtiD86npF0EYst76yOeQ\"",
		"mtime": "2026-12-04T09:29:19.573Z",
		"size": 355,
		"path": "../public/assets/link-2-BrB6wujj.js"
	},
	"/assets/dist-izTefJma.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"91c6-4ygxIElUzrpcMVy7btPSn2Swb30\"",
		"mtime": "2026-12-04T09:29:19.573Z",
		"size": 37318,
		"path": "../public/assets/dist-izTefJma.js"
	},
	"/assets/create-DEFhmFoM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"65619-8tdI79RG5+R/3yEFC3MjteuuWuk\"",
		"mtime": "2026-12-04T09:29:19.573Z",
		"size": 415257,
		"path": "../public/assets/create-DEFhmFoM.js"
	},
	"/assets/index-BSLasgLU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6386d-0oyOx2dy9RgCAwJsHivVFIrcxBg\"",
		"mtime": "2026-12-04T09:29:19.572Z",
		"size": 407661,
		"path": "../public/assets/index-BSLasgLU.js"
	},
	"/assets/favicon-B9ohvQz6.png": {
		"type": "image/png",
		"etag": "\"1d58-POnLgLGxuCTs5jB8GA1vH1nsAGE\"",
		"mtime": "2026-12-04T09:29:19.575Z",
		"size": 7512,
		"path": "../public/assets/favicon-B9ohvQz6.png"
	},
	"/assets/link-BQLoDFtc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2447-BksWqClFZRNRN2xTEIeWxBMnY6Q\"",
		"mtime": "2026-12-04T09:29:19.573Z",
		"size": 9287,
		"path": "../public/assets/link-BQLoDFtc.js"
	},
	"/assets/jag-students-banner-D85LiiNM.png": {
		"type": "image/png",
		"etag": "\"44e76-sU7lLVjWa5ReltNpCYHCsZkKXL8\"",
		"mtime": "2026-12-04T09:29:19.575Z",
		"size": 282230,
		"path": "../public/assets/jag-students-banner-D85LiiNM.png"
	},
	"/assets/matchContext-DqjVDzO6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a2-eBik6kMvReJ6m0Wg4CV8NHBuQOY\"",
		"mtime": "2026-12-04T09:29:19.573Z",
		"size": 162,
		"path": "../public/assets/matchContext-DqjVDzO6.js"
	},
	"/assets/notifications-BGWmDYqh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a9-/QbeFJSSpDEIQIQ8jAT1WXFpHcE\"",
		"mtime": "2026-12-04T09:29:19.574Z",
		"size": 2473,
		"path": "../public/assets/notifications-BGWmDYqh.js"
	},
	"/assets/preload-helper-KnC9WLbQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14c8-ZG59a/9EDy8/uYiQvPtQwVy4+eY\"",
		"mtime": "2026-12-04T09:29:19.574Z",
		"size": 5320,
		"path": "../public/assets/preload-helper-KnC9WLbQ.js"
	},
	"/assets/profile._id-D-6POiK4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ca0-OFsbTKgY+ubTmmfM+n/mVL+YcPE\"",
		"mtime": "2026-12-04T09:29:19.574Z",
		"size": 3232,
		"path": "../public/assets/profile._id-D-6POiK4.js"
	},
	"/assets/quote-DHfl-urM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"179-N6L2kPbn73MCDq1I595JLI48uuE\"",
		"mtime": "2026-12-04T09:29:19.574Z",
		"size": 377,
		"path": "../public/assets/quote-DHfl-urM.js"
	},
	"/assets/route-BSvN1H6Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-UyD7Qsu4nId/DqmbQ1zS0xbuSUU\"",
		"mtime": "2026-12-04T09:29:19.574Z",
		"size": 141,
		"path": "../public/assets/route-BSvN1H6Y.js"
	},
	"/assets/routes-C4_iK_YK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3124-NfeQAhHIlHkczcck1gmS+6V+ccQ\"",
		"mtime": "2026-12-04T09:29:19.574Z",
		"size": 12580,
		"path": "../public/assets/routes-C4_iK_YK.js"
	},
	"/assets/settings-Dv0wW1g7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b38-ZPe+yOhvNB0AUBNHkiP4B2RAUJM\"",
		"mtime": "2026-12-04T09:29:19.574Z",
		"size": 11064,
		"path": "../public/assets/settings-Dv0wW1g7.js"
	},
	"/assets/sprout-CUhh5UV3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"396-pxrW46f2/OMP6mgLnD0CwhvnRl8\"",
		"mtime": "2026-12-04T09:29:19.574Z",
		"size": 918,
		"path": "../public/assets/sprout-CUhh5UV3.js"
	},
	"/assets/styles-BnXM4Y6R.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"de99-H0GbY1RdwUn2ZXM9r7XonkcgkQw\"",
		"mtime": "2026-12-04T09:29:19.576Z",
		"size": 56985,
		"path": "../public/assets/styles-BnXM4Y6R.css"
	},
	"/assets/media-bfWaKMP9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37265-+lA3QogKtsH3YqOc2nIwSszpr/8\"",
		"mtime": "2026-12-04T09:29:19.573Z",
		"size": 225893,
		"path": "../public/assets/media-bfWaKMP9.js"
	},
	"/assets/posts._id-CdhuBZLJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2fe13-IEduvvzBkxSqbDYLvPxyJz7IFW8\"",
		"mtime": "2026-12-04T09:29:19.574Z",
		"size": 196115,
		"path": "../public/assets/posts._id-CdhuBZLJ.js"
	},
	"/assets/textarea-GOut-7-K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"207-VO5fCGfmVevZrG+hojshcXlCU40\"",
		"mtime": "2026-12-04T09:29:19.574Z",
		"size": 519,
		"path": "../public/assets/textarea-GOut-7-K.js"
	},
	"/assets/trash-2-BFcv148Z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21b-yzoypknAK1ai4TkSr/iCCU1PEF0\"",
		"mtime": "2026-12-04T09:29:19.574Z",
		"size": 539,
		"path": "../public/assets/trash-2-BFcv148Z.js"
	},
	"/assets/useNavigate-BLfb-8dw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e4-UOZaEf2+Wmc7HMKrbtPeXztu6H0\"",
		"mtime": "2026-12-04T09:29:19.575Z",
		"size": 228,
		"path": "../public/assets/useNavigate-BLfb-8dw.js"
	},
	"/assets/useRouter-DE4a2jnf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c6-msRgRPD+DJfbHWHDsUUElNdM6Rc\"",
		"mtime": "2026-12-04T09:29:19.575Z",
		"size": 198,
		"path": "../public/assets/useRouter-DE4a2jnf.js"
	},
	"/assets/useSelector-DS81aqZk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"84b-8jHFiG523UZvLd7LATdcffNBzhI\"",
		"mtime": "2026-12-04T09:29:19.575Z",
		"size": 2123,
		"path": "../public/assets/useSelector-DS81aqZk.js"
	},
	"/assets/useServerFn-CuwwnxZB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"195-rsHT5xf/Yo251Z0QX4TFyZHCNNs\"",
		"mtime": "2026-12-04T09:29:19.575Z",
		"size": 405,
		"path": "../public/assets/useServerFn-CuwwnxZB.js"
	},
	"/assets/users-Bv_16_sG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"126-8b7cm0Cu6as3+hH5VKq/qGx6/L8\"",
		"mtime": "2026-12-04T09:29:19.575Z",
		"size": 294,
		"path": "../public/assets/users-Bv_16_sG.js"
	},
	"/assets/youtube-CK8lMiS9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"89c-tpoJM/lD/d6F4LMGDhmjqBlBxoM\"",
		"mtime": "2026-12-04T09:29:19.575Z",
		"size": 2204,
		"path": "../public/assets/youtube-CK8lMiS9.js"
	},
	"/assets/message-circle-D8B0oh5L.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e5-bH2iWWNW8xbxKpkraMJpYxbxIcM\"",
		"mtime": "2026-12-04T09:29:19.574Z",
		"size": 229,
		"path": "../public/assets/message-circle-D8B0oh5L.js"
	},
	"/assets/utils-B24LkbLz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16881-7stPO7iDywCNes2PFBxzK0pNrfY\"",
		"mtime": "2026-12-04T09:29:19.575Z",
		"size": 92289,
		"path": "../public/assets/utils-B24LkbLz.js"
	},
	"/assets/aistudio/Commemorative_Portrait_of_Kumaalaa_Jaatanii_Alii_Tandhuu_6c5c5401.png": {
		"type": "image/png",
		"etag": "\"27d0b4-D+6HQHtX9zPMcfIrDOY+HCh8uoI\"",
		"mtime": "2026-12-04T09:29:22.232Z",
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
