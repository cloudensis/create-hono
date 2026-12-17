import { createExecutionContext } from "cloudflare:test";
import { env } from "cloudflare:workers";
import app from "../app/index.ts";

export async function request(path: string, init?: RequestInit): Promise<Response> {
  const ctx = createExecutionContext();
  return app.fetch(new Request(`http://localhost${path}`, init), env, ctx);
}
