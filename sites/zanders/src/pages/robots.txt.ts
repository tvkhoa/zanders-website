import type { APIRoute } from "astro";

// Explicitly welcome search engines and AI assistants' crawlers.
const bots = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
];

export const GET: APIRoute = ({ site }) =>
  new Response(
    [...bots.map((b) => `User-agent: ${b}\nAllow: /\n`), "User-agent: *\nAllow: /\n", `Sitemap: ${new URL("sitemap-index.xml", site)}`].join("\n") + "\n",
    { headers: { "content-type": "text/plain; charset=utf-8" } },
  );
