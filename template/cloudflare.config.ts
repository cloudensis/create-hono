import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./app/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "hono-app",
    entrypoint,
    compatibilityDate: "2026-12-05",
    assets: {
      htmlHandling: "drop-trailing-slash",
    },
    env: {
      // Limits requests per client IP. The period can only be 10 or 60 seconds.
      RATE_LIMITER: bindings.rateLimit({
        namespace: "1001",
        simple: { limit: 60, period: 60 },
      }),
    },
    observability: {
      enabled: true,
    },
  },
});
