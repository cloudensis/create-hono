import { z } from "zod";

export const postIdSchema = z.number().int().positive().brand("postId");
export type PostId = z.infer<typeof postIdSchema>;

export const postNameSchema = z.string().trim().min(1).max(50).brand("postName");
export const postBodySchema = z.string().trim().min(1).max(1000).brand("postBody");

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
