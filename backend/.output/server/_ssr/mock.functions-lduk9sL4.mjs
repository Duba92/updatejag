import { l as createServerFn } from "./createServerFn-KrrusCJ9.mjs";
import { a as literal, c as record, i as discriminatedUnion, l as string, n as array, o as number, r as boolean, s as object, t as _enum, u as unknown } from "../_libs/zod.mjs";
import { t as createServerRpc } from "./createServerRpc-DR-7WL34.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mock.functions-lduk9sL4.js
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
var mockSupabaseQuery_createServerFn_handler = createServerRpc({
	id: "e5ee049fd7a6eaca36f5e6eda30a5114f27a6fedb25aa5b17e159620e5634d64",
	name: "mockSupabaseQuery",
	filename: "../frontend/src/lib/mock.functions.ts"
}, (opts) => mockSupabaseQuery.__executeServer(opts));
var mockSupabaseQuery = createServerFn({ method: "POST" }).validator((input) => mockQuerySchema.parse(input)).handler(mockSupabaseQuery_createServerFn_handler, async ({ data }) => {
	const { executeMockQuery } = await import("./mock.server-C399vdnN.mjs").then((n) => n.n).then((n) => n.n);
	return executeMockQuery(data);
});
var mockSupabaseRpc_createServerFn_handler = createServerRpc({
	id: "936cf23022722afd8438ff2ba172ba5f5b9dd5e41e7dab38f3e1b6dd605decbf",
	name: "mockSupabaseRpc",
	filename: "../frontend/src/lib/mock.functions.ts"
}, (opts) => mockSupabaseRpc.__executeServer(opts));
var mockSupabaseRpc = createServerFn({ method: "POST" }).validator((input) => object({
	fn: string(),
	args: record(string(), unknown()).optional()
}).parse(input)).handler(mockSupabaseRpc_createServerFn_handler, async ({ data }) => {
	const { executeMockRpc } = await import("./mock.server-C399vdnN.mjs").then((n) => n.n).then((n) => n.n);
	return executeMockRpc(data.fn, data.args);
});
var mockSupabaseUpload_createServerFn_handler = createServerRpc({
	id: "832c59744313b8c8219dcd9f5c6f93f6058834bb7fa18769110eedf2ba010400",
	name: "mockSupabaseUpload",
	filename: "../frontend/src/lib/mock.functions.ts"
}, (opts) => mockSupabaseUpload.__executeServer(opts));
var mockSupabaseUpload = createServerFn({ method: "POST" }).validator((input) => object({
	bucket: string(),
	path: string(),
	token: string(),
	contentType: string(),
	base64: string()
}).parse(input)).handler(mockSupabaseUpload_createServerFn_handler, async ({ data }) => {
	const { saveMockUploadedFile } = await import("./mock.server-C399vdnN.mjs").then((n) => n.n).then((n) => n.n);
	const bytes = new Uint8Array(Buffer.from(data.base64, "base64"));
	return saveMockUploadedFile(data.bucket, data.path, data.token, bytes, data.contentType);
});
//#endregion
export { mockSupabaseQuery_createServerFn_handler, mockSupabaseRpc_createServerFn_handler, mockSupabaseUpload_createServerFn_handler };
