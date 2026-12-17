import { z } from "zod";
import { defineHandler } from "../factory.ts";
import { listPostsInCategory } from "../repositories/posts.ts";
import { CategoryPage } from "../views/pages/category.tsx";

// path は "tech/web" のような階層になるので形式だけ検証し、存在しないカテゴリは 404 にする
const paramSchema = z.object({ path: z.string().regex(/^[a-z0-9-]+(\/[a-z0-9-]+)*$/) });

export const categoryHandler = defineHandler({ param: paramSchema })((c, { param: { path } }) => {
  const posts = listPostsInCategory(path);
  if (posts.length === 0) return c.notFound();
  return <CategoryPage path={path} posts={posts} />;
});
