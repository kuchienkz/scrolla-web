import { readFile, rm, writeFile } from "node:fs/promises";
import { viteBundler } from "@vuepress/bundler-vite";
import { defineUserConfig } from "vuepress";
import theme from "./theme.js";

export default defineUserConfig({
  locales: {
    "/": {
      lang: "en-US",
      title: "Scrolla Wallpaper",
      description:
        "Guides, news and legal pages for Scrolla Wallpaper, the live wallpaper app that scrolls your pictures instead of cropping them.",
    },
  },

  head: [
    // The brand yellow.
    ["meta", { name: "theme-color", content: "#ffd60a" }],
    ["link", { rel: "icon", href: "/favicon.ico" }],
    ["link", { rel: "apple-touch-icon", href: "/logo.png" }],
  ],

  bundler: viteBundler({
    viteOptions: {
      // The search plugin's client imports CSS, so SSR must bundle it.
      ssr: { noExternal: ["@vuepress/search-helper"] },
    },
  }),

  theme,

  plugins: [
    {
      // Browsers are removing XSLT and show a warning on pages that use it.
      // The theme's sitemap plugin always links a stylesheet, so drop it here.
      // User plugins run after theme plugins, so the sitemap already exists.
      name: "sitemap-without-xslt",
      onGenerated: async (app) => {
        const sitemap = app.dir.dest("sitemap.xml");
        const xml = await readFile(sitemap, "utf-8");
        await writeFile(sitemap, xml.replace(/<\?xml-stylesheet[^>]*\?>\s*/u, ""));
        await rm(app.dir.dest("sitemap.xsl"), { force: true });
      },
    },
  ],
});
