# hono-app

Hono で作る Cloudflare Workers のアプリケーション

## infrastructure

| component   | service            |
| ----------- | ------------------ |
| application | Cloudflare Workers |

## features

| path                    | 機能                                                   |
| ----------------------- | ------------------------------------------------------ |
| `/`                     | 記事の一覧 (SSG)                                       |
| `/posts/:id`            | 記事 (SSG)                                             |
| `/categories/:path{.+}` | カテゴリ以下の記事の一覧 (`/categories/tech/web` など) |
| `/api/health`           | ヘルスチェック (JSON)                                  |

## application

UI は Hono の JSX を SSR するだけで、クライアントで動く JavaScript は無い。

ハンドラーは `app/factory.ts` の `defineHandler` で定義し、パスなどを zod で検証する。検証済みの値は型付きでハンドラーの引数に渡る。不正なパスは 404 にする。

```
app/
├── index.ts          # ミドルウェアと全エンドポイントの一覧
├── factory.ts        # AppEnv の型が付いた defineHandler・defineMiddleware
├── handlers/         # リクエストの処理 (入力の検証・データの読み込み・ページの描画)
├── schemas/          # zod スキーマ (パスの検証)
├── repositories/     # データの読み書き (サンプルは配列の記事データ)
├── lib/              # 純粋な関数
└── views/
    ├── layout.tsx
    ├── style.css     # 全ページで読み込む CSS の入口 (@import の一覧)
    ├── global.css    # デザイントークンと要素のスタイル
    ├── components/   # UI 部品
    └── pages/        # ページ (props を受け取って表示するだけ)
```

スタイルは標準の CSS だけで書き、コンポーネントと同じ場所に同じ名前の `.css` を置く。外側のクラス名はファイル名と同じにし (`post-list.tsx` なら `.post-list`)、ルールは `@scope` の中に書いて効く範囲をそのコンポーネントに限定する。

```css
/* app/views/components/post-list.css */
@scope (.post-list) {
  :scope {
    display: flex;
  }
  .title {
    font-weight: 600;
  }
}
```

CSS ファイルはすべて `app/views/style.css` に `@import` で並べる (先頭は `global.css`)。`layout.tsx` が `style.css` を `?url` で読み込み、全ページで `<link rel="stylesheet">` する。ビルドでは `@import` が 1 つにまとめられて minify され、ハッシュ付きのファイル (`/assets/style-xxxx.css`) として assets に出力される。`<style>` 要素や `style` 属性は CSP (`style-src 'self'`) で無効になるので使わない。

### SSG

`cf build` (`npm run build`) の最後に、`vite.config.ts` の Vite プラグイン (`ssg`) がパラメータのない GET ルートを静的 HTML として assets に書き出す。`cf deploy` でビルドした場合も同じ。200 以外のレスポンスは書き出さない。書き出さないルートには `disableSSG()`、動的ルートには `ssgParams()` を付ける。

```ts
import { disableSSG, ssgParams } from "hono/ssg";

app.get(
  "/posts/:id",
  ssgParams(() => [{ id: "1" }, { id: "2" }]),
  showPost,
);
app.get("/api/health", disableSSG(), health);
```

SSG は Node で実行するため、`cloudflare:workers` や binding は使えない。

## development

```sh
# ローカル起動
npm ci
npm run dev

# 静的解析
npm run check
npm run fix
npm run test

# ビルド (SSG を含む)
npm run build
```

## deploy

GitHub で Release を公開すると `.github/workflows/deploy.yaml` がデプロイする。リポジトリの Secrets に `CLOUDFLARE_API_TOKEN` と `CLOUDFLARE_ACCOUNT_ID` を設定する。
