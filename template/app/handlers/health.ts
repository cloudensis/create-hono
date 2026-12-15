import { defineHandler } from "../factory.ts";

/** GET /api/health */
export const health = defineHandler((c) => c.json({ status: "ok" }));
