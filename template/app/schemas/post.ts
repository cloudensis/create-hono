import { z } from "zod";
import { orNotFound } from "../lib/validation.ts";

export const postParam = orNotFound(z.object({ id: z.string().regex(/^\d+$/) }));

export const categoryParam = orNotFound(
  z.object({ path: z.string().regex(/^[a-z0-9-]+(\/[a-z0-9-]+)*$/) }),
);
