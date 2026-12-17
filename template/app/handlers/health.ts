import { defineHandler } from "../factory.ts";

export const healthHandler = defineHandler((c) => c.json({ status: "ok" }));
