import { defineHandler } from "../factory.ts";
import { listPosts } from "../repositories/posts.ts";
import { HomePage } from "../views/pages/home.tsx";

/** GET / */
export const showHome = defineHandler(() => <HomePage posts={listPosts()} />);
