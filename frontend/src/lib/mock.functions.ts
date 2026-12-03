import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const mockFilterSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("eq"), col: z.string(), val: z.unknown() }),
  z.object({ type: z.literal("or"), expr: z.string() }),
]);

const mockQuerySchema = z.object({
  table: z.string(),
  op: z.enum(["select", "insert", "update", "delete"]),
  selectStr: z.string().optional(),
  selectOpts: z
    .object({
      count: z.literal("exact").optional(),
      head: z.boolean().optional(),
    })
    .optional(),
  filters: z.array(mockFilterSchema).optional(),
  order: z.object({ col: z.string(), ascending: z.boolean() }).optional(),
  limit: z.number().int().positive().optional(),
  payload: z.unknown().optional(),
  singleMode: z.enum(["single", "maybeSingle"]).optional(),
});

export const mockSupabaseQuery = createServerFn({ method: "POST" })
  .validator((input) => mockQuerySchema.parse(input))
  .handler(async ({ data }) => {
    const { executeMockQuery } =
      await import("@backend/integrations/supabase/mock.server");
    return executeMockQuery(data);
  });

export const mockSupabaseRpc = createServerFn({ method: "POST" })
  .validator((input) =>
    z
      .object({
        fn: z.string(),
        args: z.record(z.string(), z.unknown()).optional(),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { executeMockRpc } =
      await import("@backend/integrations/supabase/mock.server");
    return executeMockRpc(data.fn, data.args);
  });

export const mockSupabaseUpload = createServerFn({ method: "POST" })
  .validator((input) =>
    z
      .object({
        bucket: z.string(),
        path: z.string(),
        token: z.string(),
        contentType: z.string(),
        base64: z.string(),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { saveMockUploadedFile } =
      await import("@backend/integrations/supabase/mock.server");
    const bytes = new Uint8Array(Buffer.from(data.base64, "base64"));
    return saveMockUploadedFile(
      data.bucket,
      data.path,
      data.token,
      bytes,
      data.contentType,
    );
  });
