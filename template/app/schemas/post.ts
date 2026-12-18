import { z } from "zod";

export const postIdSchema = z.number().int().positive().brand("postId");
export type PostId = z.infer<typeof postIdSchema>;

export const postNameSchema = z
  .string()
  .trim()
  .min(1, "名前を入力してください")
  .max(50, "名前は 50 文字以内にしてください")
  .brand("postName");
export const postBodySchema = z
  .string()
  .trim()
  .min(1, "本文を入力してください")
  .max(1000, "本文は 1000 文字以内にしてください")
  .brand("postBody");

export const postSchema = z
  .object({
    id: postIdSchema,
    name: postNameSchema,
    body: postBodySchema,
  })
  .brand("post");
export type Post = z.infer<typeof postSchema>;

export const postInputSchema = postSchema.omit({ id: true });
export type PostInput = z.infer<typeof postInputSchema>;
