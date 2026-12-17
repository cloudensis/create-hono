# hono-app

Hono application template for cloudensis.

## application

```
app/
├── index.ts          # all routes and middlewares
├── handlers/
├── schemas/          # zod schemas
├── repositories/     # データの読み書き
├── lib/
└── views/
    ├── layout.tsx
    ├── style.css     # 全 CSS の @import
    ├── global.css    # デザイントークンと要素のスタイル
    ├── components/
    └── pages/
```

## development

```sh
npm ci
npm run dev
npm run check
npm run fix
npm test
npm run build
```
