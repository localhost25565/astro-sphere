// @ts-check
import { defineConfig, envField } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  env: {
    schema: {
      CHROME_PRIVACY_PRESERVING_PREFETCH_PROXY: envField.boolean({
        context: "server",
        access: "secret",
        default: false,
        optional: true,
      }),
      GOOGLE_PREFETCH_PROXY_EAP_FRACTION: envField.number({
        context: "server",
        access: "secret",
        default: 1.0,
        optional: true,
      }),
    },
    validateSecrets: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
