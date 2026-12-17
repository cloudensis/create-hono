# CLAUDE.md

構成と設計方針は [README.md](README.md) を参照。

- 確認は `npm run check` と `npm test`。`npm run check` は `.cloudflare/types` (`Env` 型) も再生成する。バインディングの型は手で書かない。
- `npm run dev` は起動しない。動作は Hono CLI (`npx hono request` / `npx hono batch`) で確認する。
- `deploy` は本番に触れるので、頼まれない限り実行しない。
- `cf` CLI を使う。wrangler の設定ファイルは追加しない。

## CSS

- 標準の CSS だけで書く (CSS Modules・Tailwind は使わない)。
- 1 コンポーネント 1 ファイルで、`.tsx` と同じ場所に同じ名前の `.css` を置く。外側のクラス名はファイル名と同じにする (`post-list.tsx` なら `.post-list`)。
- ルールは `@scope (.post-list) { ... }` の中に書く。外側の要素は `:scope`、内側のクラスは短い名前 (`.title` など) でよい。
- `global.css` にはデザイントークンと要素のスタイルだけを置く。
- `<style>` 要素や `style` 属性は CSP で無効になるので使わない。
- CSS ファイルを足したら `app/views/style.css` に `@import` を足す (書き忘れるとスタイルが効かない)。

## Hono CLI

- `csrf()` があるので、POST には `sec-fetch-site: same-origin` ヘッダーが必要 (無いと 403)。batch では `"headers": {"sec-fetch-site": "same-origin"}`。
- `hono routes`・`hono diff` は `?url` の CSS を読めず失敗する。ルートは `app/index.ts` を読む。
