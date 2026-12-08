import { describe, expect, it } from "vite-plus/test";
import app from "../src/index.ts";

const request = (path: string) => app.request(path);

describe("ページ", () => {
  it.each(["/", "/posts/1", "/categories/tech", "/categories/tech/web"])(
    "%s を表示できる",
    async (path) => {
      const res = await request(path);
      expect(res.status).toBe(200);
      expect(res.headers.get("Content-Type")).toContain("text/html");
      expect(await res.text()).toMatch(/^<!DOCTYPE html>/);
    },
  );

  it("CSS を <style> に埋め込む", async () => {
    expect(await (await request("/")).text()).toContain("<style>");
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
    expect(await res.text()).toContain("404 Not Found");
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
