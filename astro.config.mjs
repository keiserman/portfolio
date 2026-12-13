import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import icon from "astro-icon";
import alpinejs from "@astrojs/alpinejs";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.keiserman.com",
  integrations: [
    tailwind(),
    icon(),
    alpinejs(),
    sitemap(),
  ],
});
