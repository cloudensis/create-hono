# @cloudensis/create-hono

Create a Hono application for cloudensis.

```sh
npm create @cloudensis/hono [project-name]
```

## development

```sh
npm test

# テンプレートの確認
cd template
npm install
npm run check
npm test
npm run build
cd ..
node scripts/smoke-template.mjs template
```

Release を公開すると npm に公開される。
