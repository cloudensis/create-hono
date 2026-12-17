import { defineHandler } from "../factory.ts";
import { listPosts } from "../repositories/posts.ts";
import { HomePage } from "../views/pages/home.tsx";

export const homeHandler = defineHandler(() => <HomePage posts={listPosts()} />);
