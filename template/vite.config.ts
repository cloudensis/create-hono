import fs from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { cloudflare } from "@cloudflare/vite-plugin";
import type { Hono } from "hono";
import { toSSG } from "hono/ssg";
import { defineConfig, type Plugin } from "vite-plus";

/**
 * ビルドの最後に、ビルドした Worker (ssr 環境) のアプリから SSG して assets (client 環境) に書き出す。
 * Node で実行するため、`cloudflare:workers` の import や binding は使えない
 */
const ssg = (): Plugin => ({
  name: "ssg",
  apply: "build",
  buildApp: {
    // Cloudflare プラグインが全環境をビルドした後に実行する
    order: "post",
    async handler({ environments: { client, ssr }, config }) {
      if (!client || !ssr) throw new Error("ssg: client / ssr 環境が見つかりません");
      const bundle = pathToFileURL(`${ssr.config.build.outDir}/index.js`);
      const { default: app }: { default: Hono } = await import(bundle.href);

      // plugins を省略すると defaultPlugin() (200 以外は書き出さない) が使われる
      const result = await toSSG(app, fs, { dir: client.config.build.outDir });
      if (!result.success) throw result.error;
      for (const file of result.files) config.logger.info(`ssg: ${file}`);
    },
  },
});

export default defineConfig({
  plugins: [cloudflare(), ssg()],
  build: {
    minify: true,
  },
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
});
