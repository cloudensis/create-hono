import { defineHandler } from "hono/handler";
import { posts } from "../data.ts";

/** GET / */
export const showHome = defineHandler((c) =>
  c.render(
    <>
      <h1>Blog</h1>
      <ul>
        {posts.map((post) => (
          <li>
            <a href={`/posts/${post.id}`}>{post.title}</a>
          </li>
        ))}
      </ul>
    </>,
    { title: "Blog", description: "記事の一覧" },
  ),
);
