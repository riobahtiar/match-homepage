// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

import partytown from "@astrojs/partytown";

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  site: "https://jodoh.app",

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [sitemap(), partytown()],
  adapter: cloudflare({ mode: 'advanced' }),
});