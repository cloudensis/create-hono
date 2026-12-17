// サンプルデータ。実際のアプリでは D1 などへのクエリに置き換える

import { postSchema, type Post, type PostId } from "../schemas/post.ts";

const posts = postSchema.array().parse([
  {
    id: 1,
    title: "Hono を始める",
    body: "Hono は Web 標準の API で動く軽量なフレームワークです。",
    categories: ["tech", "web"],
  },
  {
    id: 2,
    title: "Cloudflare Workers にデプロイする",
    body: "cf deploy で Worker と静的アセットをまとめてデプロイできます。",
    categories: ["tech", "cloud"],
  },
  {
    id: 3,
    title: "週末の散歩",
    body: "近所の公園を歩きました。",
    categories: ["life"],
  },
]);

export function listPosts(): Post[] {
  return posts;
}

export function findPost(id: PostId): Post | undefined {
  return posts.find((post) => post.id === id);
}

export function listPostsInCategory(path: string): Post[] {
  return posts.filter((post) => `${post.categories.join("/")}/`.startsWith(`${path}/`));
}
