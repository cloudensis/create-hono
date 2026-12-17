import { createFactory } from "hono/factory";
import type { AppEnv } from "./types.ts";

export const { defineHandler } = createFactory<AppEnv>();
