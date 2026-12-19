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

  it("存在しない API は 404 の JSON", async () => {
    const res = await request("/api/no/such/endpoint");
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "404" });
  });

  it("セキュリティヘッダーを付ける", async () => {
    const res = await request("/api/health");
    expect(res.headers.get("Content-Security-Policy")).toContain("script-src 'none'");
  });

  it("同じ IP からのリクエストが多すぎると 429 を返す", async () => {
    const headers = { "CF-Connecting-IP": "203.0.113.1" };
    for (let i = 0; i < 60; i++) {
      expect((await request("/api/health", { headers })).status).toBe(200);
    }
    const res = await request("/api/health", { headers });
    expect(res.status).toBe(429);

    const other = await request("/api/health", { headers: { "CF-Connecting-IP": "203.0.113.2" } });
    expect(other.status).toBe(200);
  });
});
