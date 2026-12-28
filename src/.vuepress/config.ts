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
});
