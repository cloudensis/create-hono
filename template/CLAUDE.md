# CLAUDE.md

構成と設計方針は [README.md](README.md) を参照。

- 確認は `npm run check` と `npm test`。`npm run check` は `.cloudflare/types` (`Env` 型) も再生成するので、バインディングの型は手で書かない。
- `npm run dev` は起動せず、`npx hono request` / `npx hono batch` で確認する。
- `deploy` は頼まれない限り実行しない。
- `cf` CLI を使う。wrangler の設定ファイルは追加しない。
- POST には `sec-fetch-site: same-origin` ヘッダーが必要 (`csrf()`)。
- `hono routes`・`hono diff` は失敗する。ルートは `app/index.ts` を読む。
