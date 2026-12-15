# @cloudensis/create-hono

Create a Hono application for cloudensis.

## Quick Start

```sh
npm create @cloudensis/hono [project-name]
```

## development

```sh
# CLI のテスト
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

GitHub で Release を公開すると `.github/workflows/publish.yaml` が npm に公開する。
