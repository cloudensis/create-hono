import type { Context, ErrorHandler, NotFoundHandler } from "hono";
import { HTTPException } from "hono/http-exception";
import type { ContentfulStatusCode } from "hono/utils/http-status";
import type { AppEnv } from "../types.ts";
import { ErrorPage } from "../views/pages/error.tsx";

const MESSAGES: Partial<Record<ContentfulStatusCode, [string, string]>> = {
  400: ["Bad Request", "リクエストが正しくありません"],
  401: ["Unauthorized", "認証が必要です"],
  403: ["Forbidden", "アクセスが拒否されました"],
  404: ["Not Found", "ページが見つかりません"],
  405: ["Method Not Allowed", "許可されていないメソッドです"],
  500: ["Internal Server Error", "サーバーエラーが発生しました"],
};

const errorPage = (c: Context, status: ContentfulStatusCode) => {
  const [text, description] = MESSAGES[status] ?? ["Error", "エラーが発生しました"];
  return c.html(<ErrorPage title={`${status} ${text}`} description={description} />, status);
};

export const notFoundHandler: NotFoundHandler<AppEnv> = (c) => errorPage(c, 404);

export const errorHandler: ErrorHandler<AppEnv> = (err, c) => {
  if (err instanceof HTTPException) {
    // API は Hono の応答 (検証エラーの JSON など) をそのまま返す
    if (c.req.path.startsWith("/api/")) return err.getResponse();
    return errorPage(c, err.status);
  }
  console.error(err);
  return errorPage(c, 500);
};
