import { env } from "cloudflare:workers";
import { Hono } from "hono";
import { describe, expect, it } from "vitest";
import { errorHandler } from "../app/handlers/errors.tsx";
import app from "../app/index.ts";
import type { AppEnv } from "../app/factory.ts";

const request = (path: string, init?: RequestInit) => app.request(path, init, env);

describe("ページ", () => {
  it.each(["/", "/posts/1", "/categories/tech", "/categories/tech/web"])(
    "%s を表示できる",
    async (path) => {
      const res = await request(path);
      expect(res.status).toBe(200);
      expect(res.headers.get("Content-Type")).toContain("text/html");
      const html = await res.text();
      expect(html.startsWith("<!DOCTYPE html>")).toBe(true);
      expect(html).not.toContain("<script");
    },
  );

  it("CSS を <link> で読み込む", async () => {
    const html = await (await request("/")).text();
    expect(html).toMatch(/<link rel="stylesheet" href="[^"]+\.css"\/>/);
    expect(html).not.toContain("<style");
    expect(html).toContain('<ul class="post-list">');
  });

  it("catch-all はカテゴリの階層にマッチする", async () => {
    const tech = await (await request("/categories/tech")).text();
    expect(tech).toContain("Hono を始める");
    expect(tech).toContain("Cloudflare Workers");
    const web = await (await request("/categories/tech/web")).text();
    expect(web).toContain("Hono を始める");
    expect(web).not.toContain("Cloudflare Workers");
  });

  it.each(["/posts/999", "/categories/none", "/no/such/page"])("%s は 404", async (path) => {
    const res = await request(path);
    expect(res.status).toBe(404);
    const html = await res.text();
    expect(html).toContain("<h1>404</h1>");
    expect(html).toContain("noindex");
  });
});

describe("API", () => {
  it("GET /api/health は JSON を返す", async () => {
    const res = await request("/api/health");
    expect(await res.json()).toEqual({ status: "ok" });
  });
});

it("末尾スラッシュはスラッシュなしへリダイレクトする", async () => {
  const res = await request("/posts/1/");
  expect(res.status).toBe(301);
  expect(new URL(res.headers.get("Location")!).pathname).toBe("/posts/1");
});

it("セキュリティヘッダーを付ける", async () => {
  const res = await request("/");
  const csp = res.headers.get("Content-Security-Policy");
  expect(csp).toContain("script-src 'none'");
  expect(csp).toContain("style-src 'self'");
  expect(res.headers.get("X-Content-Type-Options")).toBe("nosniff");
});

it.each(["/posts/abc", "/categories/Tech", "/categories/tech//web"])(
  "不正なパス %s は 400",
  async (path) => {
    const res = await request(path);
    expect(res.status).toBe(400);
    expect(await res.text()).toContain("<h1>400</h1>");
  },
);

describe("HTTPException", () => {
  const crossSite = { method: "POST", headers: { "sec-fetch-site": "cross-site" } };

  it("ページはステータスに合わせたエラーページにする", async () => {
    const res = await request("/", crossSite);
    expect(res.status).toBe(403);
    expect(await res.text()).toContain("<h1>403</h1>");
  });

  it("API の 404 はエラーページにしない", async () => {
    const res = await request("/api/none");
    expect(res.status).toBe(404);
    expect(await res.text()).not.toContain("<html");
  });

  it("API は Hono の応答をそのまま返す", async () => {
    const res = await request("/api/health", crossSite);
    expect(res.status).toBe(403);
    expect(await res.text()).toBe("Forbidden");
  });
});

describe("500", () => {
  const app = new Hono<AppEnv>().onError(errorHandler);
  app.get("/page", () => {
    throw new Error("boom");
  });
  app.get("/api/boom", () => {
    throw new Error("boom");
  });

  it("ページはエラーページにする", async () => {
    const res = await app.request("/page");
    expect(res.status).toBe(500);
    expect(await res.text()).toContain("500 Internal Server Error");
  });

  it("API は JSON を返す", async () => {
    const res = await app.request("/api/boom");
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "Internal Server Error" });
  });
});
