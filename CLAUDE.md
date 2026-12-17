# CLAUDE.md

`npm create @cloudensis/hono` の CLI (`index.js`) とテンプレート (`template/`)。確認手順は [README.md](README.md)、テンプレートは [template/README.md](template/README.md) を参照。

- npm は `.gitignore`・`.npmrc` を公開しないので、テンプレートには `_gitignore`・`_npmrc` として置く。
- テンプレートのファイル名や `hono-app` を変えたら、`index.js` の置換と `test/cli.test.js` も直す。
- `npm publish` は実行しない (Release の公開で CI が実行する)。
