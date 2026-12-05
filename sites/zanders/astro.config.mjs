import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import business from "../../shared/business.json" with { type: "json" };

export default defineConfig({
  site: business.website,
  integrations: [sitemap()],
});
