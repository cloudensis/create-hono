import { defineHandler } from "hono/handler";
import { posts } from "../data.ts";

/** GET /posts/:id */
export const showPost = defineHandler((c) => {
  const post = posts.find((post) => post.id === c.req.param("id"));
  if (!post) return c.notFound();

  return c.render(
    <>
      <nav>
        {post.category.map((name, i) => (
          <>
            {" / "}
            <a href={`/categories/${post.category.slice(0, i + 1).join("/")}`}>{name}</a>
          </>
        ))}
      </nav>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </>,
    { title: post.title, description: post.body },
  );
});
