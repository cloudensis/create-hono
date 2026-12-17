import type { ErrorHandler, NotFoundHandler } from "hono";
import type { AppEnv } from "../types.ts";
import { ErrorPage } from "../views/pages/error.tsx";

export const notFoundHandler: NotFoundHandler<AppEnv> = (c) =>
  c.html(<ErrorPage title="404 Not Found" description="ページが見つかりません" />, 404);

export const errorHandler: ErrorHandler<AppEnv> = (err, c) => {
  console.error(err);
  return c.html(
    <ErrorPage title="500 Internal Server Error" description="サーバーエラーが発生しました" />,
    500,
  );
};
