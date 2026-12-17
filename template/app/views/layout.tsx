import { raw } from "hono/html";
import type { Child } from "hono/jsx";
import globalCss from "./global.css?inline";

/**
 * CSS はすべて <style> に埋め込む。global.css (トークンと要素のスタイル) を先頭に、
 * 各コンポーネントの CSS (@scope でクラスの効く範囲を限定する) を後ろに並べる
 */
const CSS = [
  globalCss,
  ...Object.entries(
    import.meta.glob<string>("./**/*.css", {
      query: "?inline",
      import: "default",
      eager: true,
    }),
  )
    .filter(([path]) => path !== "./global.css")
    .map(([, css]) => css),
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
        <body class="layout">
          <header class="header">
            <div class="inner">
              <a class="brand" href="/">
                Blog
              </a>
            </div>
          </header>
          <main class="main">{children}</main>
        </body>
      </html>
    </>
  );
}
