import { z } from "zod";

export const postParamSchema = z.object({ id: z.string().regex(/^\d+$/) });

export const categoryParamSchema = z.object({
  path: z.string().regex(/^[a-z0-9-]+(\/[a-z0-9-]+)*$/),
});
