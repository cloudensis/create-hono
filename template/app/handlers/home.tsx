import { defineHandler } from "../factory.ts";
import { HomePage } from "../views/pages/home.tsx";

export const homeHandler = defineHandler(() => <HomePage />);
