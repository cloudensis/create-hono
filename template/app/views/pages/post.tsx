import type { Post } from "../../schemas/post.ts";
import { Layout } from "../layout.tsx";

type Props = { post: Post };

export function PostPage({ post }: Props) {
  return (
    <Layout title={post.title} description={post.body}>
      <article>
        <h1>{post.title}</h1>
        <p>{post.body}</p>
      </article>
    </Layout>
  );
}
