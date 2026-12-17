import type { Context } from "hono";
import type { z } from "zod";

export function orNotFound<S extends z.ZodType>(schema: S) {
  return async (input: unknown, c: Context): Promise<z.output<S> | Response> => {
    const result = schema.safeParse(input);
    return result.success ? result.data : c.notFound();
  };
}
