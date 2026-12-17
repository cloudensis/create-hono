import { z } from "zod";

export const postIdSchema = z.number().int().positive().brand("postId");
export type PostId = z.infer<typeof postIdSchema>;

export const postTitleSchema = z.string().brand("postTitle");
export const postBodySchema = z.string().brand("postBody");
export const POST_CATEGORY = {
  CLOUD: "cloud",
  LIFE: "life",
  TECH: "tech",
  WEB: "web",
} as const;
export const postCategorySchema = z.enum(Object.values(POST_CATEGORY));

export const postSchema = z
  .object({
    id: postIdSchema,
    title: postTitleSchema,
    body: postBodySchema,
    categories: postCategorySchema.array(),
  })
  .brand("post");
export type Post = z.infer<typeof postSchema>;
