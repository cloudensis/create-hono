# hono-app

Hono で作る Cloudflare Workers のアプリケーション

| path                    | 機能                                   |
| ----------------------- | -------------------------------------- |
| `/`                     | 記事の一覧 (SSG)                       |
| `/posts/:id`            | 記事 (SSG)                             |
| `/categories/:path{.+}` | カテゴリ (`/categories/tech/web` など) |
| `/api/health`           | ヘルスチェック                         |

## application

Hono の JSX を SSR し、クライアントの JavaScript は使わない。

```
app/
├── index.ts          # ミドルウェアと全ルート
├── handlers/         # 入力の検証・データの読み込み・ページの描画
├── schemas/          # zod スキーマ
├── repositories/     # データの読み書き
├── lib/
└── views/
    ├── layout.tsx
    ├── style.css     # 全 CSS の @import
    ├── global.css    # デザイントークンと要素のスタイル
    ├── components/
    └── pages/
```

### CSS

標準の CSS で書く (CSS Modules・Tailwind は使わない)。

- コンポーネントと同じ場所に同じ名前の `.css` を置き、ルールは外側のクラス (ファイル名と同じ) の `@scope` に書く。
- CSS ファイルを足したら `style.css` に `@import` を足す。
- `<style>` 要素と `style` 属性は CSP で無効になる。

```css
/* components/post-list.css */
@scope (.post-list) {
  :scope {
    display: flex;
  }
  .title {
    font-weight: 600;
  }
}
```

### SSG

`npm run build` の最後に、パラメータのない GET ルートを静的 HTML として書き出す (200 のみ)。書き出さないルートには `disableSSG()`、動的ルートには `ssgParams()` を付ける。SSG は Node で実行するため、binding は使えない。

静的アセットは Worker を通らないので、`/` のレスポンスのヘッダー (`secureHeaders` など) を `_headers` に書き出して付ける。

## development

```sh
npm ci
npm run dev
npm run check # fix で自動修正
npm test
npm run build
```

Release を公開すると deploy される。リポジトリの Secrets に `CLOUDFLARE_API_TOKEN` と `CLOUDFLARE_ACCOUNT_ID` が必要。
