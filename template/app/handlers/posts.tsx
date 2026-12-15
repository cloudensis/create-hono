import { defineHandler } from "../factory.ts";
import { findPost } from "../repositories/posts.ts";
import { postParam } from "../schemas/post.ts";
import { PostPage } from "../views/pages/post.tsx";

/** GET /posts/:id */
export const showPost = defineHandler({ param: postParam })((c, { param }) => {
  const post = findPost(param.id);
  if (!post) return c.notFound();
  return <PostPage post={post} />;
});
