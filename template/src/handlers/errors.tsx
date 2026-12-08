import type { ErrorHandler, NotFoundHandler } from "hono";

export const notFound: NotFoundHandler = (c) => {
  c.status(404);
  return c.render(<h1>404 Not Found</h1>, {
    title: "404 Not Found",
    description: "ページが見つかりません",
  });
};

export const internalServerError: ErrorHandler = (err, c) => {
  console.error(err);
  c.status(500);
  return c.render(<h1>500 Internal Server Error</h1>, {
    title: "500 Internal Server Error",
    description: "サーバーエラーが発生しました",
  });
};
