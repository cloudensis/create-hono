import { createFactory } from "hono/factory";
import type { AppEnv } from "./types.ts";

/** AppEnv (Bindings) の型が付いた defineHandler・defineMiddleware */
export const { defineHandler, defineMiddleware } = createFactory<AppEnv>();
