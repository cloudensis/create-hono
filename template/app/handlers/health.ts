import { defineHandler } from "../factory.ts";

export const health = defineHandler((c) => c.json({ status: "ok" }));
