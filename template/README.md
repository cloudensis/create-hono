# hono-app

Hono application template for cloudensis.

## application

```
app/
├── index.ts          # all routes and middlewares
├── handlers/
├── schemas/          # zod schemas
├── repositories/     # data access
├── lib/
└── views/
    ├── layout.tsx
    ├── style.css     # @imports all CSS
    ├── global.css    # design tokens and element styles
    ├── components/
    └── pages/
```

## development

```sh
npm install
npm run dev
npm run check
npm run fix
npm test
npm run build
```

Publishing a GitHub Release deploys the app. Set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in the repository secrets.
