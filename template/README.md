# hono-app

## コマンド

| コマンド        | 内容                                         |
| --------------- | -------------------------------------------- |
| `npm run dev`   | 開発サーバーを起動                           |
| `npm run build` | ビルドと SSG (`cf build`)                    |
| `npm run check` | 整形・lint・型チェック (Vite+ の `vp check`) |
| `npm run fix`   | 整形と lint の自動修正                       |
| `npm test`      | テスト (Vite+ の `vp test`)                  |

`npm run check` と `npm run fix` は `.cloudflare/types` (binding の `Env` 型) も再生成します。

## 構成

```
src/
├── index.ts      # ミドルウェアと全ルートの一覧
├── renderer.tsx  # レイアウト (c.render)
├── style.css     # <style> に埋め込む CSS
├── handlers/     # リクエストの処理とページの描画
└── data.ts       # サンプルの記事データ
test/             # テスト
scripts/
└── vite-plugin-ssg.ts  # ビルドの最後に SSG する Vite プラグイン
```

## ルーティング

ルートはすべて `src/index.ts` に書きます。ハンドラーは `src/handlers/` に `defineHandler` で定義します。

```ts
// src/index.ts
app.get("/posts/:id", showPost);
```

```tsx
// src/handlers/posts.tsx
import { defineHandler } from "hono/handler";

export const showPost = defineHandler((c) =>
  c.render(<h1>{c.req.param("id")}</h1>, { title: "記事", description: "説明" }),
);
```

## SSG

`cf build` (`npm run build`) の最後に、Vite プラグイン (`scripts/vite-plugin-ssg.ts`) がパラメータのない GET ルートを静的 HTML として assets に書き出します。`cf deploy` でビルドした場合も同じです。200 以外のレスポンスは書き出しません。書き出さないルートには `disableSSG()`、動的ルートには `ssgParams()` を付けます。

```ts
import { disableSSG, ssgParams } from "hono/ssg";

app.get(
  "/posts/:id",
  ssgParams(() => [{ id: "1" }, { id: "2" }]),
  showPost,
);
app.get("/api/health", disableSSG(), health);
```

SSG は Node で実行するため、`cloudflare:workers` や binding は使えません。

## デプロイ

GitHub で Release を公開すると `.github/workflows/deploy.yaml` がデプロイします。リポジトリの Secrets に `CLOUDFLARE_API_TOKEN` と `CLOUDFLARE_ACCOUNT_ID` を設定してください。
