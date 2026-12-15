import { defineHandler } from "../factory.ts";
import { listPostsInCategory } from "../repositories/posts.ts";
import { categoryParam } from "../schemas/post.ts";
import { CategoryPage } from "../views/pages/category.tsx";

/** GET /categories/:path{.+} (そのカテゴリ以下の記事を表示する) */
export const showCategory = defineHandler({ param: categoryParam })((c, { param: { path } }) => {
  const posts = listPostsInCategory(path);
  if (posts.length === 0) return c.notFound();
  return <CategoryPage path={path} posts={posts} />;
});
