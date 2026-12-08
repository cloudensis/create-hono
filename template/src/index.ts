import { Hono } from "hono";
import { disableSSG, ssgParams } from "hono/ssg";
import { trimTrailingSlash } from "hono/trailing-slash";
import { posts } from "./data.ts";
import { showCategory } from "./handlers/categories.tsx";
import { internalServerError, notFound } from "./handlers/errors.tsx";
import { health } from "./handlers/health.ts";
import { showHome } from "./handlers/home.tsx";
import { showPost } from "./handlers/posts.tsx";
import { renderer } from "./renderer.tsx";

const app = new Hono();

app.use(trimTrailingSlash({ alwaysRedirect: true }));
app.use(renderer);

// トップページ (SSG)
app.get("/", showHome);

// 記事 (SSG: ssgParams のパラメータごとに書き出す)
app.get(
  "/posts/:id",
  ssgParams(() => posts.map((post) => ({ id: post.id }))),
  showPost,
);

// カテゴリ (/categories/tech や /categories/tech/web にマッチする)
app.get("/categories/:path{.+}", disableSSG(), showCategory);

// API
app.get("/api/health", disableSSG(), health);

app.notFound(notFound);
app.onError(internalServerError);

export default app;
