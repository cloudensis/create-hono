import { z } from "zod";
import { orNotFound } from "../lib/validation.ts";

/** パスの :id (defineHandler の param)。不正なら 404 */
export const postParam = orNotFound(z.object({ id: z.string().regex(/^\d+$/) }));

/** パスの :path (例: "tech" や "tech/web")。不正なら 404 */
export const categoryParam = orNotFound(
  z.object({ path: z.string().regex(/^[a-z0-9-]+(\/[a-z0-9-]+)*$/) }),
);
