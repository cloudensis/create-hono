import type { Post } from "../../repositories/posts.ts";
import { Layout } from "../layout.tsx";
import styles from "./post.module.css";

type Props = { post: Post };

export function PostPage({ post }: Props) {
  return (
    <Layout title={post.title} description={post.body}>
      <nav class={styles.breadcrumb}>
        {post.category.map((name, i) => (
          <>
            {" / "}
            <a href={`/categories/${post.category.slice(0, i + 1).join("/")}`}>{name}</a>
          </>
        ))}
      </nav>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </Layout>
  );
}
