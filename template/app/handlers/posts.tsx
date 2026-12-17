import { z } from "zod";
import { defineHandler } from "../factory.ts";
import { findPost } from "../repositories/posts.ts";
import { postIdSchema } from "../schemas/post.ts";
import { PostPage } from "../views/pages/post.tsx";

// ルートパラメータは文字列なので数値に変換してから PostId として検証する
const paramSchema = z.object({ id: z.coerce.number().pipe(postIdSchema) });

export const postHandler = defineHandler({ param: paramSchema })((c, { param }) => {
  const post = findPost(param.id);
  if (!post) return c.notFound();
  return <PostPage post={post} />;
});
