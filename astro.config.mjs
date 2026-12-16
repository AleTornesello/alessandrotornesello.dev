import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://alessandrotornesello.dev",
  // One HTML page per language: /, /it/ and /404.html.
  build: { format: "directory", inlineStylesheets: "always" },
});
