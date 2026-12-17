import fs from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { cloudflare } from "@cloudflare/vite-plugin";
import type { Hono } from "hono";
import { toSSG } from "hono/ssg";
import { defineConfig, type Plugin } from "vite-plus";

// ビルドした Worker のアプリを Node で実行して SSG する
const ssg = (): Plugin => ({
  name: "ssg",
  apply: "build",
  buildApp: {
    // 全環境のビルド後に実行する
    order: "post",
    async handler({ environments: { client, ssr }, config }) {
      if (!client || !ssr) throw new Error("ssg: client / ssr 環境が見つかりません");
      const bundle = pathToFileURL(`${ssr.config.build.outDir}/index.js`);
      const { default: app }: { default: Hono } = await import(bundle.href);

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
