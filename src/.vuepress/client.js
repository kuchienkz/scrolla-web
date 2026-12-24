// JavaScript, not TypeScript: tsconfig.json is a Git LFS pointer in the deploy
// checkout, and the TypeScript transform cannot read it.
import { defineClientConfig } from "vuepress/client";
import ScrollaHome from "./components/ScrollaHome.vue";

export default defineClientConfig({
  enhance({ app }) {
    // Landing page body, used by src/README.md.
    app.component("ScrollaHome", ScrollaHome);
  },
});
