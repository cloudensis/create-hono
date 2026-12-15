import { raw } from "hono/html";
import type { Child } from "hono/jsx";
import globalCss from "./global.css?inline";
import styles from "./layout.module.css";

/**
 * CSS はすべて <style> に埋め込む。?inline で読み込んだ CSS Modules も、
 * クラス名は通常の import と同じになる。global.css → 他の順に並べる
 */
const CSS = [
  globalCss,
  ...Object.values(
    import.meta.glob<string>("./**/*.module.css", {
      query: "?inline",
      import: "default",
      eager: true,
    }),
  ),
].join("");

type Props = {
  title: string;
  description: string;
  noindex?: boolean;
  children: Child;
};

export function Layout({ title, description, noindex, children }: Props) {
  return (
    <>
      {raw("<!DOCTYPE html>")}
      <html lang="ja">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{title}</title>
          <meta name="description" content={description} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          {noindex && <meta name="robots" content="noindex, nofollow" />}
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
          <style>{raw(CSS)}</style>
        </head>
        <body>
          <header class={styles.header}>
            <div class={styles.inner}>
              <a class={styles.brand} href="/">
                Blog
              </a>
            </div>
          </header>
          <main class={styles.main}>{children}</main>
        </body>
      </html>
    </>
  );
}
