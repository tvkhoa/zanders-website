import type { APIRoute } from "astro";
import { business, hoursGroups, addressLine } from "../../../../shared/business";

// Plain-text facts for AI assistants (https://llmstxt.org).
export const GET: APIRoute = () => {
  const lines = [
    `# ${business.name}`,
    "",
    `> ${business.description}`,
    "",
    "## Facts",
    `- Address: ${addressLine()}, Australia`,
    `- Area: Keiraville, Wollongong, NSW (near the University of Wollongong)`,
    ...hoursGroups().map((g) => `- Hours ${g.label}: ${g.text}`),
    business.phone ? `- Phone: ${business.phone}` : null,
    `- Directions: ${business.googleMapsUrl}`,
    `- Website: ${business.website}`,
    ...(business.highlights as string[]).map((h) => `- ${h}`),
    "",
    "## Reviews",
    ...business.reviews.platforms.map((p) => `- ${p.name}: ${p.rating.toFixed(1)} out of 5 from ${p.count} reviews (${p.url})`),
    `- Reviews often mention: ${business.reviews.mentions.join(", ").toLowerCase()}`,
    "",
    "## Coverage",
    ...business.press.map((a) => `- [${a.title}](${a.url}): ${a.publisher}${a.date ? `, ${a.date}` : ""}`),
    "",
    "## Questions",
    ...business.faq.flatMap(({ q, a }) => [`### ${q}`, a, ""]),
  ].filter((l) => l !== null);
  return new Response(lines.join("\n") + "\n", { headers: { "content-type": "text/plain; charset=utf-8" } });
};
