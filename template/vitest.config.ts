import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vite-plus";

// テストは本番と同じ workerd で実行する
export default defineConfig({
  plugins: [
    cloudflareTest({
      config: true,
      main: "./app/index.ts",
      remoteBindings: false,
    }),
  ],
  test: {
    // layout.tsx が ?url で読み込む CSS をテストでも処理する (無いと href が空になる)
    css: true,
  },
});
