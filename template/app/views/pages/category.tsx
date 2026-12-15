import type { Post } from "../../repositories/posts.ts";
import { PostList } from "../components/post-list.tsx";
import { Layout } from "../layout.tsx";

type Props = { path: string; posts: Post[] };

export function CategoryPage({ path, posts }: Props) {
  return (
    <Layout title={`カテゴリ: ${path}`} description={`${path} の記事`}>
      <h1>カテゴリ: {path}</h1>
      <PostList posts={posts} />
    </Layout>
  );
}
