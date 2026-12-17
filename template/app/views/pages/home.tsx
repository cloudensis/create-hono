import type { Post } from "../../repositories/posts.ts";
import { PostList } from "../components/post-list.tsx";
import { Layout } from "../layout.tsx";

type Props = { posts: Post[] };

export function HomePage({ posts }: Props) {
  return (
    <Layout title="Blog" description="記事の一覧">
      <h1>Blog</h1>
      <PostList posts={posts} />
    </Layout>
  );
}
