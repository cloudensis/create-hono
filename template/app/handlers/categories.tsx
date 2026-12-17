import { defineHandler } from "../factory.ts";
import { orNotFound } from "../lib/validation.ts";
import { listPostsInCategory } from "../repositories/posts.ts";
import { categoryParamSchema } from "../schemas/post.ts";
import { CategoryPage } from "../views/pages/category.tsx";

export const categoryHandler = defineHandler({ param: orNotFound(categoryParamSchema) })((
  c,
  { param: { path } },
) => {
  const posts = listPostsInCategory(path);
  if (posts.length === 0) return c.notFound();
  return <CategoryPage path={path} posts={posts} />;
});
