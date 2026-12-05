import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import business from "../../shared/business.json" with { type: "json" };

export default defineConfig({
  site: business.website,
  integrations: [sitemap()],
  // Ship the page script as a file, not inline, so the Content-Security-Policy in public/_headers can stay strict.
  vite: { build: { assetsInlineLimit: 0 } },
});
