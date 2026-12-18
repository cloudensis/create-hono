import type { Post } from "../../schemas/post.ts";

type Props = { posts: Post[] };

export function PostList({ posts }: Props) {
  return (
    <ul class="post-list">
      {posts.map((post) => (
        <li>
          <a href={`/posts/${post.id}`}>{post.name}</a>
          <p>{post.body}</p>
        </li>
      ))}
    </ul>
  );
}
