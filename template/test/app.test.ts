import { env } from "cloudflare:workers";
import { Hono } from "hono";
import { describe, expect, it } from "vitest";
import { errorHandler } from "../app/handlers/errors.tsx";
import app from "../app/index.ts";
import type { AppEnv } from "../app/factory.ts";

const request = (path: string, init?: RequestInit) => app.request(path, init, env);

describe("ページ", () => {
  it.each(["/", "/posts", "/posts/1"])("%s を表示できる", async (path) => {
    const res = await request(path);
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toContain("text/html");
    const html = await res.text();
    expect(html.startsWith("<!DOCTYPE html>")).toBe(true);
    expect(html).not.toContain("<script");
  });

  it("CSS を <link> で読み込む", async () => {
    const html = await (await request("/posts")).text();
    expect(html).toMatch(/<link rel="stylesheet" href="[^"]+\.css"\/>/);
    expect(html).not.toContain("<style");
    expect(html).toContain('<ul class="post-list">');
  });

  it.each(["/posts/999", "/no/such/page"])("%s は 404", async (path) => {
    const res = await request(path);
    expect(res.status).toBe(404);
    const html = await res.text();
    expect(html).toContain("<h1>404</h1>");
    expect(html).toContain("noindex");
  });
});

describe("投稿", () => {
  const post = (fields: Record<string, string>) =>
    request("/posts", {
      method: "POST",
      headers: { origin: "http://localhost", "sec-fetch-site": "same-origin" },
      body: new URLSearchParams(fields),
    });

  it("投稿すると 303 で投稿のページへリダイレクトし、一覧にも出る", async () => {
    const res = await post({ name: "  太郎  ", body: "本文です" });
    expect(res.status).toBe(303);
    const location = res.headers.get("Location")!;
    expect(location).toMatch(/^\/posts\/\d+$/);
    const html = await (await request(location)).text();
    expect(html).toContain("<h1>太郎</h1>");
    expect(html).toContain("本文です");
    expect(await (await request("/posts")).text()).toContain(`<a href="${location}">太郎</a>`);
  });

  it("検証に失敗したら入力値とエラーを付けた一覧ページを 422 で返す", async () => {
    const res = await post({ name: "", body: "<b>本文</b>" });
    expect(res.status).toBe(422);
    const html = await res.text();
    expect(html).toContain('<ul class="post-list">');
    expect(html).toContain("名前を入力してください");
    expect(html).toContain('aria-invalid="true" aria-describedby="name-error"');
    expect(html).toContain("&lt;b&gt;本文&lt;/b&gt;</textarea>");
    expect(html).not.toContain("本文を入力してください");
  });

  it("ほかのサイトからの投稿は 403", async () => {
    const res = await request("/posts", {
      method: "POST",
      headers: { origin: "https://evil.example", "sec-fetch-site": "cross-site" },
      body: new URLSearchParams({ name: "a", body: "b" }),
    });
    expect(res.status).toBe(403);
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

it("不正なパスは 400", async () => {
  const res = await request("/posts/abc");
  expect(res.status).toBe(400);
  expect(await res.text()).toContain("<h1>400</h1>");
});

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
