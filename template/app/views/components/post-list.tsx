import type { Post } from "../../repositories/posts.ts";

type Props = { posts: Post[] };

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
