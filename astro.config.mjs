// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { siteConfig } from "./src/config/site.ts";
import { authors } from "./src/config/authors.ts";

export default defineConfig({
  site: siteConfig.siteUrl,
  trailingSlash: "always",
  integrations: [
    mdx(),
    sitemap({
      filter: (page) =>
        (authors.length > 0 || !page.endsWith("/authors/")) &&
        !page.endsWith(".json") && !page.endsWith(".xml") && !page.endsWith(".txt"),
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark-default" },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
