import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite-plus";
import { ssg } from "./scripts/vite-plugin-ssg.ts";

export default defineConfig({
  plugins: [cloudflare(), ssg()],
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
});
