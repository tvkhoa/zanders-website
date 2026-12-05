# Zanders Cafe website

Astro site for Zanders Cafe, Keiraville. Café details live in `shared/business.json`. Fill in the phone, map coordinates (`geo`), menu, highlights, social links and the `website` domain before launch.

```bash
cd sites/zanders && npm install && npm run dev
```

Search and AI visibility goals and the rollout plan: [docs/requirements.md](docs/requirements.md) and [docs/plan.md](docs/plan.md).

## Off-site work (biggest impact on Google and AI answers)

- Google Business Profile: complete every field and attribute, add photos, and post weekly. Also claim Apple Business Connect, Bing Places, Yelp, TripAdvisor and Foursquare, using exactly the same name, address and hours everywhere.
- Ask every happy customer for a Google review (counter QR code). Never offer a discount or freebie in exchange, because that breaks Google's rules and can be misleading under Australian Consumer Law. Reply to every review.
- Pitch local press, food bloggers and Visit Wollongong. Be honest in local groups (r/wollongong, Facebook) and always say you own the café.
- When hosting on Cloudflare, make sure "Block AI bots" is off for the domain.
