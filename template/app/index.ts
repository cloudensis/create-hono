import { Hono } from "hono";
import { csrf } from "hono/csrf";
import { HTTPException } from "hono/http-exception";
import { secureHeaders } from "hono/secure-headers";
import { disableSSG, ssgParams } from "hono/ssg";
import { trimTrailingSlash } from "hono/trailing-slash";
import { categoryHandler } from "./handlers/categories.tsx";
import { errorHandler } from "./handlers/errors.tsx";
import { healthHandler } from "./handlers/health.ts";
import { homeHandler } from "./handlers/home.tsx";
import { postHandler } from "./handlers/posts.tsx";
import { listPosts } from "./repositories/posts.ts";
import type { AppEnv } from "./factory.ts";

const app = new Hono<AppEnv>();

app.use(
  secureHeaders({
    contentSecurityPolicy: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'none'"],
      styleSrc: ["'self'"],
      formAction: ["'self'"],
      frameAncestors: ["'none'"],
    },
  }),
);
app.use(csrf());
app.use(trimTrailingSlash({ alwaysRedirect: true }));

app.get("/", homeHandler);

app.get(
  "/posts/:id",
  ssgParams(() => listPosts().map((post) => ({ id: post.id.toString() }))),
  postHandler,
);

// /categories/tech/web のような階層にもマッチする
app.get("/categories/:path{.+}", disableSSG(), categoryHandler);

app.get("/api/health", disableSSG(), healthHandler);

app.notFound(() => {
  throw new HTTPException(404);
});
app.onError(errorHandler);

export default app;
