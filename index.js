#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";
import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";

const TEMPLATE_DIR = fileURLToPath(new URL("./template/", import.meta.url));
const TEMPLATE_NAME = "hono-app";

const toPackageName = (name) =>
  name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");

const isEmptyDir = async (dir) => {
  try {
    return (await fs.readdir(dir)).length === 0;
  } catch (error) {
    if (error.code === "ENOENT") return true;
    if (error.code === "ENOTDIR") return false;
    throw error;
  }
};

let target = process.argv[2];
if (!target) {
  const rl = createInterface({ input: stdin, output: stdout });
  target = (await rl.question(`Project name: (${TEMPLATE_NAME}) `)) || TEMPLATE_NAME;
  rl.close();
}

const root = path.resolve(target);
const name = toPackageName(path.basename(root));
if (!name) {
  console.error(`Invalid project name: ${target}`);
  process.exit(1);
}
if (!(await isEmptyDir(root))) {
  console.error(`Directory is not empty or is a file: ${root}`);
  process.exit(1);
}

// template/ で動作確認したときの生成物
const IGNORED = new Set(["node_modules", "package-lock.json", ".cloudflare", ".wrangler"]);
await fs.cp(TEMPLATE_DIR, root, {
  recursive: true,
  filter: (src) => !IGNORED.has(path.relative(TEMPLATE_DIR, src).split(path.sep)[0]),
});
// npm は .gitignore・.npmrc を公開しない
for (const name of ["gitignore", "npmrc"]) {
  await fs.rename(path.join(root, `_${name}`), path.join(root, `.${name}`));
}

// Cloudflare は UTC で未来の日付を受け付けない
const today = new Date().toISOString().slice(0, 10);
const replacements = {
  "package.json": [[`"${TEMPLATE_NAME}"`, `"${name}"`]],
  "cloudflare.config.ts": [
    [`"${TEMPLATE_NAME}"`, `"${name}"`],
    [/compatibilityDate: "[\d-]+"/, `compatibilityDate: "${today}"`],
  ],
  "README.md": [[`# ${TEMPLATE_NAME}\n`, `# ${name}\n`]],
  ".github/workflows/preview.yaml": [[`WORKER_NAME: ${TEMPLATE_NAME}\n`, `WORKER_NAME: ${name}\n`]],
};
for (const [file, pairs] of Object.entries(replacements)) {
  const filePath = path.join(root, file);
  let content = await fs.readFile(filePath, "utf8");
  for (const [from, to] of pairs) content = content.replace(from, to);
  await fs.writeFile(filePath, content);
}

const relative = path.relative(process.cwd(), root) || ".";
const cdPath = /\s/.test(relative) ? JSON.stringify(relative) : relative;
console.log(`
Created ${name} in ${root}

Next steps:
${relative === "." ? "" : `  cd ${cdPath}\n`}  npm install
  npm run dev
`);
