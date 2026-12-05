import { l as createServerFn } from "./createServerFn-KrrusCJ9.mjs";
import { t as createSsrRpc } from "./createSsrRpc-DbcV98Zi.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { a as literal, c as record, i as discriminatedUnion, l as string, n as array, o as number, r as boolean, s as object, t as _enum, u as unknown } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/media-yKS8aMPn.js
var mockFilterSchema = discriminatedUnion("type", [object({
	type: literal("eq"),
	col: string(),
	val: unknown()
}), object({
	type: literal("or"),
	expr: string()
})]);
var mockQuerySchema = object({
	table: string(),
	op: _enum([
		"select",
		"insert",
		"update",
		"delete"
	]),
	selectStr: string().optional(),
	selectOpts: object({
		count: literal("exact").optional(),
		head: boolean().optional()
	}).optional(),
	filters: array(mockFilterSchema).optional(),
	order: object({
		col: string(),
		ascending: boolean()
	}).optional(),
	limit: number().int().positive().optional(),
	payload: unknown().optional(),
	singleMode: _enum(["single", "maybeSingle"]).optional()
});
var mockSupabaseQuery = createServerFn({ method: "POST" }).validator((input) => mockQuerySchema.parse(input)).handler(createSsrRpc("e5ee049fd7a6eaca36f5e6eda30a5114f27a6fedb25aa5b17e159620e5634d64"));
var mockSupabaseRpc = createServerFn({ method: "POST" }).validator((input) => object({
	fn: string(),
	args: record(string(), unknown()).optional()
}).parse(input)).handler(createSsrRpc("936cf23022722afd8438ff2ba172ba5f5b9dd5e41e7dab38f3e1b6dd605decbf"));
var mockSupabaseUpload = createServerFn({ method: "POST" }).validator((input) => object({
	bucket: string(),
	path: string(),
	token: string(),
	contentType: string(),
	base64: string()
}).parse(input)).handler(createSsrRpc("832c59744313b8c8219dcd9f5c6f93f6058834bb7fa18769110eedf2ba010400"));
function isNewSupabaseApiKey(value) {
	return value.startsWith("sb_publishable_") || value.startsWith("sb_secret_");
}
function serverSupabaseUrl(publicUrl, supabaseKey) {
	if (typeof window !== "undefined" || typeof process === "undefined") return void 0;
	const serverUrl = process.env["SUPABASE_URL"]?.replace(/\/+$/, "");
	if (!serverUrl || serverUrl === publicUrl || process.env["SUPABASE_PUBLISHABLE_KEY"] !== supabaseKey) return void 0;
	return serverUrl;
}
function createSupabaseFetch(supabaseUrl, supabaseKey) {
	const publicUrl = supabaseUrl.replace(/\/+$/, "");
	const serverUrl = serverSupabaseUrl(publicUrl, supabaseKey);
	return (input, init) => {
		const headers = new Headers(typeof Request !== "undefined" && input instanceof Request ? input.headers : void 0);
		if (init?.headers) new Headers(init.headers).forEach((value, key) => headers.set(key, value));
		if (isNewSupabaseApiKey(supabaseKey) && headers.get("Authorization") === `Bearer ${supabaseKey}`) headers.delete("Authorization");
		headers.set("apikey", supabaseKey);
		if (serverUrl) {
			const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
			if (url.startsWith(`${publicUrl}/`)) {
				const target = serverUrl + url.slice(publicUrl.length);
				const request = typeof input === "string" || input instanceof URL ? target : new Request(target, input);
				return fetch(request, {
					...init,
					headers
				});
			}
		}
		return fetch(input, {
			...init,
			headers
		});
	};
}
async function runMockQuery(state) {
	return mockSupabaseQuery({ data: state });
}
async function runMockRpc(fn, args) {
	return mockSupabaseRpc({ data: {
		fn,
		args
	} });
}
async function blobToBase64(blob) {
	const buf = new Uint8Array(await blob.arrayBuffer());
	let binary = "";
	const chunk = 32768;
	for (let i = 0; i < buf.length; i += chunk) binary += String.fromCharCode(...buf.subarray(i, i + chunk));
	return btoa(binary);
}
function createMockBrowserClient() {
	const createBuilder = (table) => {
		const state = {
			table,
			op: "select",
			filters: []
		};
		const builder = {
			select(selectStr, selectOpts) {
				if (state.op === "select") {
					state.selectStr = selectStr;
					state.selectOpts = selectOpts;
				} else state.selectStr = selectStr ?? "*";
				return builder;
			},
			insert(payload) {
				state.op = "insert";
				state.payload = payload;
				return builder;
			},
			update(payload) {
				state.op = "update";
				state.payload = payload;
				return builder;
			},
			delete() {
				state.op = "delete";
				return builder;
			},
			eq(col, val) {
				state.filters = [...state.filters ?? [], {
					type: "eq",
					col,
					val
				}];
				return builder;
			},
			or(expr) {
				state.filters = [...state.filters ?? [], {
					type: "or",
					expr
				}];
				return builder;
			},
			order(col, opts) {
				state.order = {
					col,
					ascending: opts?.ascending ?? true
				};
				return builder;
			},
			limit(n) {
				state.limit = n;
				return builder;
			},
			maybeSingle() {
				state.singleMode = "maybeSingle";
				return runMockQuery(state);
			},
			single() {
				state.singleMode = "single";
				return runMockQuery(state);
			},
			then(onfulfilled, onrejected) {
				return runMockQuery(state).then(onfulfilled, onrejected);
			}
		};
		return builder;
	};
	return {
		from(table) {
			return createBuilder(table);
		},
		rpc(fn, args) {
			return runMockRpc(fn, args);
		},
		storage: { from(bucket) {
			return { async uploadToSignedUrl(path, token, file, options) {
				const base64 = await blobToBase64(file);
				return mockSupabaseUpload({ data: {
					bucket,
					path,
					token,
					contentType: options?.contentType || file.type || "application/octet-stream",
					base64
				} });
			} };
		} }
	};
}
function createSupabaseClient() {
	const SUPABASE_URL = {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_SUPABASE_PROJECT_ID": "your-project-ref",
		"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_your-key",
		"VITE_SUPABASE_URL": "https://your-project-ref.supabase.co"
	}["VITE_SUPABASE_URL"] || (typeof process !== "undefined" ? process.env["SUPABASE_URL"] : void 0);
	const SUPABASE_PUBLISHABLE_KEY = {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_SUPABASE_PROJECT_ID": "your-project-ref",
		"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_your-key",
		"VITE_SUPABASE_URL": "https://your-project-ref.supabase.co"
	}["VITE_SUPABASE_PUBLISHABLE_KEY"] || (typeof process !== "undefined" ? process.env["SUPABASE_PUBLISHABLE_KEY"] : void 0);
	if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
		console.warn("[Duba] Supabase env vars not configured — using local mock client");
		return createMockBrowserClient();
	}
	return createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
		global: { fetch: createSupabaseFetch(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY) },
		auth: {
			persistSession: false,
			autoRefreshToken: false
		}
	});
}
var _supabase;
var supabase = new Proxy({}, { get(_, prop, receiver) {
	if (!_supabase) _supabase = createSupabaseClient();
	return Reflect.get(_supabase, prop, receiver);
} });
var uuid = string().uuid();
var profileSchema = object({
	fullName: string().trim().min(2).max(80),
	university: string().trim().max(120),
	department: string().trim().max(120),
	academicYear: string().trim().max(80),
	bio: string().trim().max(500),
	interests: array(string().trim().min(1).max(60)).max(12),
	avatarRef: string().max(2048).nullable()
});
var getPublicDonationInfo = createServerFn({ method: "GET" }).handler(createSsrRpc("0d91123ba8250e441a4fe18436dc3700b31ee98e3e5547376d2ac08d500ccb7b"));
var getPublicBanners = createServerFn({ method: "GET" }).handler(createSsrRpc("216ee4edf05072e2debb670ff2f19c246f37f67c48ed79a42b85dc2ee87dd8c6"));
var getMyDrafts = createServerFn({ method: "GET" }).handler(createSsrRpc("a5755b069505f771abc9eda1c9a2509844f0b57df78f90537a12dda553a94137"));
var getMyBookmarks = createServerFn({ method: "GET" }).handler(createSsrRpc("4abfe22c394027fa46de169fbe827277fb906209fb47fada09f6626158875ab0"));
var getOwnedPost = createServerFn({ method: "GET" }).validator((input) => object({ postId: uuid }).parse(input)).handler(createSsrRpc("c5e63de19c1d9e274f85ec082483a21d1ec3155c85c65340aa836c8e76ad5a1d"));
var getMyInteractions = createServerFn({ method: "GET" }).validator((input) => object({ postId: uuid }).parse(input)).handler(createSsrRpc("ea9d765872f681f8df7c8fa62dab0ba5261b5f6347e7168ba673acd4ca5203bd"));
var togglePostInteraction = createServerFn({ method: "POST" }).validator((input) => object({
	postId: uuid,
	kind: _enum(["like", "bookmark"])
}).parse(input)).handler(createSsrRpc("064bfd07384a888384782af934d147d22cbffb51d8fdef6e5283a6dee2e3c18d"));
var getMyNotifications = createServerFn({ method: "GET" }).handler(createSsrRpc("d75710b9ab0bb5d95ff3e6f36cbb999107f844a4982172c7d55d4860d7a0fafe"));
var markMyNotificationsRead = createServerFn({ method: "POST" }).handler(createSsrRpc("96affa427efc346bc89faec86d99840b4602d31fde0c84b5464863dd428b6380"));
var getMyUnreadCount = createServerFn({ method: "GET" }).handler(createSsrRpc("95dc050c6ea5cf7e8d74343c315a94d238b5cfa2dcaedfd5bafbb79143ba705d"));
var addComment = createServerFn({ method: "POST" }).validator((input) => object({
	postId: uuid,
	body: string().trim().min(1).max(4e3),
	parentId: uuid.nullable()
}).parse(input)).handler(createSsrRpc("dc9275d28e312eb52d6b0f7e0269c38d9116f1c64ac1569e412f60ae31c350f6"));
var deleteComment = createServerFn({ method: "POST" }).validator((input) => object({ commentId: uuid }).parse(input)).handler(createSsrRpc("fe20ee644491ebe821f7ae62a888c9d8b685b1e7e32557b78a920637754a9d0b"));
var saveMyProfile = createServerFn({ method: "POST" }).validator((input) => profileSchema.parse(input)).handler(createSsrRpc("596e3d00e47ba184aba93d9fd683d9502b8842086329340c2d598c83eb4c6ea1"));
var createSignedUpload = createServerFn({ method: "POST" }).validator((input) => object({
	bucket: _enum(["avatars", "post-images"]),
	fileName: string().min(1).max(255),
	contentType: string().min(1).max(120),
	size: number().int().positive()
}).parse(input)).handler(createSsrRpc("9480aa7a6a39a0458a35392bdd95eea52945dd32556c3d9fd79d832cc3ddcec4"));
var getMediaSignedUrl = createServerFn({ method: "GET" }).validator((input) => object({ ref: string().min(1).max(2048) }).parse(input)).handler(createSsrRpc("5761a31b50b1557ce6f69b7c14107740735b30938c88e663ecb86fd7bc28a3f1"));
var savePostText = createServerFn({ method: "POST" }).validator((input) => object({
	postId: uuid.optional(),
	title: string().trim().min(4).max(200),
	body: string().max(6e4),
	category: string().trim().min(1).max(100),
	tags: array(string().trim().min(1).max(40)).max(10),
	status: _enum(["draft", "published"]),
	youtubeUrl: string().url().max(2048).nullable(),
	youtubeId: string().regex(/^[A-Za-z0-9_-]{11}$/).nullable(),
	audioTitle: string().trim().max(150).nullable(),
	notifyOnUpdate: boolean().optional()
}).parse(input)).handler(createSsrRpc("e49ef9af3c93f605d6bc792d14e1a494b2a548e87b9b9b38bd4d356071cac04a"));
var addPostMedia = createServerFn({ method: "POST" }).validator((input) => object({
	postId: uuid,
	kind: _enum(["image"]),
	bucket: _enum(["post-images"]),
	path: string().min(1).max(1024),
	ref: string().min(1).max(2048),
	caption: string().trim().max(200).nullable(),
	position: number().int().min(0).max(10)
}).parse(input)).handler(createSsrRpc("43ddf0dff0b97953e0991163cd9c253774eddac1616630e5074aa83a0a09b6a4"));
var updatePostMedia = createServerFn({ method: "POST" }).validator((input) => object({
	mediaId: uuid,
	caption: string().trim().max(200).nullable(),
	position: number().int().min(0).max(10)
}).parse(input)).handler(createSsrRpc("1626a0bc88107619b1ec83c16a804b57ce7b32871695c990c637daa85e73bfca"));
var removePostMedia = createServerFn({ method: "POST" }).validator((input) => object({ mediaId: uuid }).parse(input)).handler(createSsrRpc("efbcbb9151791f4d7454935fbcce41d59f364cd1baef0d4c26896292f3f85231"));
var deletePost = createServerFn({ method: "POST" }).validator((input) => object({ postId: uuid }).parse(input)).handler(createSsrRpc("565f321d60cda4578b328277aabefca453e9fbedb0da4440c01655f8907bb728"));
/** Uploaded files are stored as "storage:<bucket>/<path>"; external URLs are used as-is. */
var STORAGE_PREFIX = "storage:";
var cache = /* @__PURE__ */ new Map();
async function resolveMediaUrl(ref) {
	if (!ref) return null;
	if (!ref.startsWith("storage:")) return ref;
	const hit = cache.get(ref);
	if (hit && hit.exp > Date.now()) return hit.url;
	const signedUrl = await getMediaSignedUrl({ data: { ref } });
	if (!signedUrl) return null;
	cache.set(ref, {
		url: signedUrl,
		exp: Date.now() + 1e3 * 60 * 60 * 5
	});
	return signedUrl;
}
async function uploadFile(bucket, file, name) {
	if (bucket !== "avatars" && bucket !== "post-images") throw new Error("Unsupported upload destination.");
	const upload = await createSignedUpload({ data: {
		bucket,
		fileName: name,
		contentType: file.type || "application/octet-stream",
		size: file.size
	} });
	const { error } = await supabase.storage.from(upload.bucket).uploadToSignedUrl(upload.path, upload.token, file, { contentType: upload.contentType });
	if (error) throw error;
	return {
		ref: `${STORAGE_PREFIX}${upload.bucket}/${upload.path}`,
		bucket: upload.bucket,
		path: upload.path
	};
}
//#endregion
export { savePostText as _, getMyBookmarks as a, updatePostMedia as b, getMyNotifications as c, getPublicBanners as d, getPublicDonationInfo as f, saveMyProfile as g, resolveMediaUrl as h, deletePost as i, getMyUnreadCount as l, removePostMedia as m, addPostMedia as n, getMyDrafts as o, markMyNotificationsRead as p, deleteComment as r, getMyInteractions as s, addComment as t, getOwnedPost as u, supabase as v, uploadFile as x, togglePostInteraction as y };
