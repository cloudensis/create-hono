import { z } from "zod";
import { defineHandler } from "../factory.ts";
import { createPost, findPost, listPosts } from "../repositories/posts.ts";
import { postIdSchema, postInputSchema } from "../schemas/post.ts";
import { PostPage } from "../views/pages/post.tsx";
import { PostsPage } from "../views/pages/posts.tsx";

export const postsHandler = defineHandler(() => <PostsPage posts={listPosts()} />);

const text = (value: unknown) => (typeof value === "string" ? value : "");

export const createPostHandler = defineHandler({
  // 検証に失敗したら 400 にせず、入力値とエラーを付けた一覧ページを 422 で返す
  form: (form, c) => {
    const result = postInputSchema.safeParse(form);
    if (result.success) return result.data;
    const { fieldErrors } = z.flattenError(result.error);
    return c.html(
      <PostsPage
        posts={listPosts()}
        values={{ name: text(form["name"]), body: text(form["body"]) }}
        errors={{ name: fieldErrors.name?.[0], body: fieldErrors.body?.[0] }}
      />,
      422,
    );
  },
})((c, { form }) => {
  const post = createPost(form);
  // 再読み込みで二重に投稿しないよう、303 で投稿のページへリダイレクトする
  return c.redirect(`/posts/${post.id}`, 303);
});

// ルートパラメータは文字列なので数値に変換してから PostId として検証する
const paramSchema = z.object({ id: z.coerce.number().pipe(postIdSchema) });

export const postHandler = defineHandler({ param: paramSchema })((c, { param }) => {
  const post = findPost(param.id);
  if (!post) return c.notFound();
  return <PostPage post={post} />;
});
