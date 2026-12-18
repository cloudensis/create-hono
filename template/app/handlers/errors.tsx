import type { ErrorHandler } from "hono";
import { HTTPException } from "hono/http-exception";
import type { AppEnv } from "../factory.ts";
import { ErrorPage } from "../views/pages/error.tsx";

export const errorHandler: ErrorHandler<AppEnv> = (err, c) => {
  const isApi = c.req.path.startsWith("/api/");
  if (err instanceof HTTPException) {
    if (isApi) return c.json({ error: err.message || String(err.status) }, err.status);
    return c.html(<ErrorPage title={String(err.status)} />, err.status);
  }
  console.error(err);
  if (isApi) return c.json({ error: "Internal Server Error" }, 500);
  return c.html(<ErrorPage title="500 Internal Server Error" />, 500);
};
