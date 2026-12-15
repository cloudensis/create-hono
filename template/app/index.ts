import { Hono } from "hono";
import { csrf } from "hono/csrf";
import { secureHeaders } from "hono/secure-headers";
import { disableSSG, ssgParams } from "hono/ssg";
import { trimTrailingSlash } from "hono/trailing-slash";
import { showCategory } from "./handlers/categories.tsx";
import { internalServerError, notFound } from "./handlers/errors.tsx";
import { health } from "./handlers/health.ts";
import { showHome } from "./handlers/home.tsx";
import { showPost } from "./handlers/posts.tsx";
import { listPosts } from "./repositories/posts.ts";
import type { AppEnv } from "./types.ts";

const app = new Hono<AppEnv>();

app.use(
  secureHeaders({
    contentSecurityPolicy: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'none'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      formAction: ["'self'"],
      frameAncestors: ["'none'"],
    },
  }),
);
app.use(csrf());
app.use(trimTrailingSlash({ alwaysRedirect: true }));

// トップページ (SSG)
app.get("/", showHome);

// 記事 (SSG: ssgParams のパラメータごとに書き出す)
app.get(
  "/posts/:id",
  ssgParams(() => listPosts().map((post) => ({ id: post.id }))),
  showPost,
);

// カテゴリ (/categories/tech や /categories/tech/web にマッチする)
app.get("/categories/:path{.+}", disableSSG(), showCategory);

// API
app.get("/api/health", disableSSG(), health);

app.notFound(notFound);
app.onError(internalServerError);

export default app;
