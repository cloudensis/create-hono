import type { Post } from "../../repositories/posts.ts";

type Props = { posts: Post[] };

/** 記事へのリンクの一覧 */
export function PostList({ posts }: Props) {
  return (
    <ul class="post-list">
      {posts.map((post) => (
        <li>
          <a href={`/posts/${post.id}`}>{post.title}</a>
        </li>
      ))}
    </ul>
  );
}
