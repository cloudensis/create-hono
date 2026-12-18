import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import app from "../app/index.ts";

const request = (path: string, init?: RequestInit) => app.request(path, init, env);

describe("app", () => {
  it("GET /api/health は JSON を返す", async () => {
    const res = await request("/api/health");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: "ok" });
  });

  it("存在しないページは 404 のエラーページ", async () => {
    const res = await request("/no/such/page");
    expect(res.status).toBe(404);
    expect(await res.text()).toContain("<h1>404</h1>");
  });

  it("セキュリティヘッダーを付ける", async () => {
    const res = await request("/api/health");
    expect(res.headers.get("Content-Security-Policy")).toContain("script-src 'none'");
  });
});
