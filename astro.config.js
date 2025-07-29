// @ts-check
import { defineConfig, envField } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  redirects: {},
  env: {
    schema: {},
    validateSecrets: true,
  },
  integrations: [],
  vite: {
    plugins: [tailwindcss()],
  },
});
