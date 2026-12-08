import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { cloudflare } from "@cloudflare/vite-plugin";
import type { Hono } from "hono";
import { toSSG } from "hono/ssg";
import { defineConfig, type Plugin } from "vite-plus";

/**
 * `cf build` (vite build) の最後に、ビルドした Worker のアプリから SSG して assets に書き出す。
 * Node で実行するため、`cloudflare:workers` の import や binding は使えない
 */
const ssg = (): Plugin => ({
  name: "ssg",
  apply: "build",
  buildApp: {
    // Cloudflare プラグインが Worker と assets をビルドした後に実行する
    order: "post",
    async handler(builder) {
      const { client, ...others } = builder.environments;
      const worker = Object.values(others).find((env) => env.config.consumer === "server");
      if (!client || !worker) throw new Error("ssg: Worker と assets の出力先が見つかりません");

      const root = builder.config.root;
      const bundle = path.resolve(root, worker.config.build.outDir, "index.js");
      const { default: app }: { default: Hono } = await import(pathToFileURL(bundle).href);

      // plugins を省略すると defaultPlugin() (200 以外は書き出さない) が使われる
      const result = await toSSG(app, fs, {
        dir: path.resolve(root, client.config.build.outDir),
      });
      if (!result.success) throw result.error;
      for (const file of result.files) {
        builder.config.logger.info(`ssg: ${path.relative(root, file)}`);
      }
    },
  },
});

export default defineConfig({
  plugins: [cloudflare(), ssg()],
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
});
