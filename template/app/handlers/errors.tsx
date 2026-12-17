import type { ErrorHandler } from "hono";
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

export const errorHandler: ErrorHandler<AppEnv> = (err, c) => {
  const isApi = c.req.path.startsWith("/api/");
  if (err instanceof HTTPException) {
    if (isApi) return err.getResponse();
    const title = `${err.status} ${STATUS_TEXT[err.status] ?? "Error"}`;
    return c.html(<ErrorPage title={title} />, err.status);
  }
  console.error(err);
  if (isApi) return c.json({ error: "Internal Server Error" }, 500);
  return c.html(<ErrorPage title="500 Internal Server Error" />, 500);
};
