# CLAUDE.md

構成と設計方針は [README.md](README.md) を参照。

- 確認は `npm run check` と `npm test`。`npm run check` は `.cloudflare/types` (`Env` 型) も再生成する。バインディングの型は手で書かない。
- `npm run dev` は起動しない。動作は Hono CLI (`npx hono request` / `npx hono batch`) で確認する。
- `deploy` は本番に触れるので、頼まれない限り実行しない。
- `cf` CLI を使う。wrangler の設定ファイルは追加しない。

## Hono CLI

- `csrf()` があるので、POST には `sec-fetch-site: same-origin` ヘッダーが必要 (無いと 403)。batch では `"headers": {"sec-fetch-site": "same-origin"}`。
- `hono routes`・`hono diff` は CSS Modules を読めず失敗する。ルートは `app/index.ts` を読む。
