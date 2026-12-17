import type { Post } from "../../schemas/post.ts";
import { Layout } from "../layout.tsx";

type Props = { post: Post };

export function PostPage({ post }: Props) {
  return (
    <Layout title={post.title} description={post.body}>
      <article class="post-page">
        <nav class="breadcrumb">
          {post.categories.map((name, i) => (
            <>
              {" / "}
              <a href={`/categories/${post.categories.slice(0, i + 1).join("/")}`}>{name}</a>
            </>
          ))}
        </nav>
        <h1>{post.title}</h1>
        <p>{post.body}</p>
      </article>
    </Layout>
  );
}
