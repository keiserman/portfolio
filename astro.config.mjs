// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { SITE_URL } from "./src/consts.ts";
import { isNoindexRoute } from "./src/utils/seo.ts";

export default defineConfig({
  site: SITE_URL,
  integrations: [
    sitemap({
      filter: (page) => !isNoindexRoute(new URL(page).pathname),
    }),
  ],
  fonts: [
    {
      name: "Google Sans Flex",
      cssVariable: "--font-google-sans-flex",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: "1 1000",
            style: "normal",
            src: ["./src/assets/fonts/GoogleSansFlex-Variable.woff2"],
          },
        ],
      },
    },
    {
      name: "Google Sans Code",
      cssVariable: "--font-google-sans-code",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: "300 800",
            style: "normal",
            src: ["./src/assets/fonts/GoogleSansCode-Variable.woff2"],
          },
        ],
      },
    },
  ],
  vite: { build: { cssTarget: "safari15.4" } },
});
