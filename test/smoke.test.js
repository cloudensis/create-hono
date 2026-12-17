// ビルド済みのプロジェクト (既定は template/) の成果物を検証する
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { before, it } from "node:test";
import { fileURLToPath } from "node:url";

const project =
  process.env.SMOKE_PROJECT ?? fileURLToPath(new URL("../template/", import.meta.url));
const assets = path.resolve(project, ".cloudflare/output/v1/workers/default/assets");

before(async () => {
  await fs.access(assets).catch(() => {
    throw new Error(`${project} をビルドしてから実行する (npm run build)`);
  });
});

it("ssg のルートだけを書き出す", async () => {
  assert.ok((await fs.readdir(assets)).includes("index.html"));
  const posts = await fs.readdir(path.join(assets, "posts"));
  assert.deepEqual(posts.sort(), ["1.html", "2.html", "3.html"]);
  assert.ok(!(await fs.readdir(assets)).includes("categories"));
});

it("<link> で読み込む CSS を assets に書き出す", async () => {
  const html = await fs.readFile(path.join(assets, "index.html"), "utf8");
  const href = html.match(/<link rel="stylesheet" href="([^"]+\.css)"/)?.[1];
  assert.ok(href, "index.html に CSS の <link> がない");
  const css = await fs.readFile(path.join(assets, href), "utf8");
  assert.match(css, /@scope\(\.post-list\)/);
});

it("Worker と同じセキュリティヘッダーを _headers で付ける", async () => {
  const headers = await fs.readFile(path.join(assets, "_headers"), "utf8");
  assert.match(headers, /^\/\*\n/);
  assert.match(headers, /content-security-policy: default-src 'self'; script-src 'none'/);
  assert.doesNotMatch(headers, /^  content-type:/m);
});
