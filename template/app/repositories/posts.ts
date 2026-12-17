// サンプルデータ。メモリに置くので、投稿は Worker が再起動すると消える。
// 実際のアプリでは D1 などへのクエリに置き換える

import { postSchema, type Post, type PostId, type PostInput } from "../schemas/post.ts";

const posts = postSchema.array().parse([
  { id: 1, name: "管理人", body: "掲示板を開設しました。" },
  { id: 2, name: "名無しさん", body: "よろしくお願いします。" },
]);

export function listPosts(): Post[] {
  return posts;
}

export function findPost(id: PostId): Post | undefined {
  return posts.find((post) => post.id === id);
}

export function createPost(input: PostInput): Post {
  const id = Math.max(0, ...posts.map((post) => post.id)) + 1;
  const post = postSchema.parse({ id, ...input });
  posts.push(post);
  return post;
}
