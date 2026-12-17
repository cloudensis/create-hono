import { Hono } from "hono";
import { csrf } from "hono/csrf";
import { HTTPException } from "hono/http-exception";
import { secureHeaders } from "hono/secure-headers";
import { disableSSG } from "hono/ssg";
import { trimTrailingSlash } from "hono/trailing-slash";
import { errorHandler } from "./handlers/errors.tsx";
import { healthHandler } from "./handlers/health.ts";
import { homeHandler } from "./handlers/home.tsx";
import { createPostHandler, postHandler, postsHandler } from "./handlers/posts.tsx";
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

// SSG: ビルド時に HTML を書き出し、Worker を通さず静的アセットとして返す
app.get("/", homeHandler);

// SSR: 投稿は書き込みで変わるので、リクエストごとに Worker で描画する
app.get("/posts", disableSSG(), postsHandler);
app.post("/posts", createPostHandler);
// パスパラメータのあるルートは ssgParams を付けなければ SSG されない
app.get("/posts/:id", postHandler);

app.get("/api/health", disableSSG(), healthHandler);

app.notFound(() => {
  throw new HTTPException(404);
});
app.onError(errorHandler);

export default app;
