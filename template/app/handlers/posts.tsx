import { defineHandler } from "../factory.ts";
import { orNotFound } from "../lib/validation.ts";
import { findPost } from "../repositories/posts.ts";
import { postParamSchema } from "../schemas/post.ts";
import { PostPage } from "../views/pages/post.tsx";

export const postHandler = defineHandler({ param: orNotFound(postParamSchema) })((c, { param }) => {
  const post = findPost(param.id);
  if (!post) return c.notFound();
  return <PostPage post={post} />;
});
