import type { Post } from "../../schemas/post.ts";
import { Layout } from "../layout.tsx";

type Props = { post: Post };

export function PostPage({ post }: Props) {
  return (
    <Layout title={`${post.name} の投稿`} description={post.body}>
      <article>
        <h1>{post.name}</h1>
        <p>{post.body}</p>
      </article>
      <p>
        <a href="/posts">投稿一覧に戻る</a>
      </p>
    </Layout>
  );
}
