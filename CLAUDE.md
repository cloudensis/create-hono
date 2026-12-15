# CLAUDE.md

`npm create @cloudensis/hono` の CLI (`index.js`) と、生成するプロジェクトのテンプレート (`template/`)。テンプレートの構成と設計方針は [template/README.md](template/README.md) を参照。

- CLI の確認は `npm test`。
- テンプレートを変えたら、`template/` で `npm install` してから `npm run check`・`npm test`・`npm run build` を実行し、ルートで `node scripts/smoke-template.mjs template` を実行する。`template/package-lock.json`・`node_modules`・`.cloudflare` はコミットしない (CLI もコピーしない)。
- npm は `.gitignore`・`.npmrc` を公開しないので、テンプレートには `_gitignore`・`_npmrc` として置く (CLI がリネームする)。
- テンプレートのファイル名・`hono-app` を変えるときは、`index.js` の置換と `test/cli.test.js` も合わせる。
- `npm publish` は Release の公開で GitHub Actions が実行する。手元では実行しない。
