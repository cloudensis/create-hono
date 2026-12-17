import type { Context, ErrorHandler, NotFoundHandler } from "hono";
import { HTTPException } from "hono/http-exception";
import type { ContentfulStatusCode } from "hono/utils/http-status";
import type { AppEnv } from "../types.ts";
import { ErrorPage } from "../views/pages/error.tsx";

const STATUS_TEXT: Partial<Record<ContentfulStatusCode, string>> = {
  400: "Bad Request",
  401: "Unauthorized",
  403: "Forbidden",
  404: "Not Found",
  405: "Method Not Allowed",
  500: "Internal Server Error",
};

const errorPage = (c: Context, status: ContentfulStatusCode) =>
  c.html(<ErrorPage title={`${status} ${STATUS_TEXT[status] ?? "Error"}`} />, status);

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
