import { defineHandler } from "hono/handler";

/** GET /api/health */
export const health = defineHandler((c) => c.json({ status: "ok" }));
