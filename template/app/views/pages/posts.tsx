import type { Post } from "../../schemas/post.ts";
import { Button } from "../components/button.tsx";
import { Field, Input, Textarea } from "../components/form.tsx";
import { PostList } from "../components/post-list.tsx";
import { Layout } from "../layout.tsx";

type Props = {
  posts: Post[];
  /** 検証に失敗したときに入力し直さなくて済むよう、送られた値を入れておく */
  values?: { name: string; body: string };
  errors?: { name?: string | undefined; body?: string | undefined };
};

const invalid = (id: string, error: string | undefined) =>
  error ? { "aria-invalid": "true" as const, "aria-describedby": `${id}-error` } : {};

export function PostsPage({ posts, values = { name: "", body: "" }, errors = {} }: Props) {
  return (
    <Layout title="投稿一覧" description="掲示板の投稿一覧">
      <div class="posts-page">
        <h1>投稿一覧</h1>
        <PostList posts={posts} />
        <form method="post" action="/posts">
          <Field label="名前" for="name" error={errors.name}>
            <Input
              id="name"
              name="name"
              value={values.name}
              required
              maxlength={50}
              {...invalid("name", errors.name)}
            />
          </Field>
          <Field label="本文" for="body" error={errors.body}>
            <Textarea id="body" name="body" rows={5} required {...invalid("body", errors.body)}>
              {values.body}
            </Textarea>
          </Field>
          <div>
            <Button type="submit" variant="primary">
              投稿する
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
