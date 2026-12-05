# Requirements: Search and AI visibility for Zanders Cafe

Last updated: 2026-12-04

## Goal

When someone searches for a café or coffee in Wollongong, Zanders Cafe should appear at or near the top. That includes:

- the Google Maps "local pack" (the three businesses shown with the map),
- the organic results under it, and
- answers from AI assistants (Google AI Overviews and AI Mode, ChatGPT, Claude, Perplexity, Gemini, Siri and Apple Maps).

This is the GEO (generative engine optimisation) side.

Google Maps listing: https://maps.app.goo.gl/myrQYnW4DRuEqCsn6
Place ID (CID): `14748282007529859872`. Coordinates: `-34.4146919, 150.8723602`.

## What "on top" can realistically mean

Google ranks local results on three things:

- **Relevance:** how well the listing and website match the search.
- **Distance:** how far the café is from the searcher.
- **Prominence:** reviews, links, mentions and how well known the café is.

We can't change distance. Zanders is in Keiraville, about 2 km from the Wollongong CBD. A person standing in Crown Street searching "cafe" will usually see CBD cafés first, whatever we do. So we split the goal into searches we can win now and searches we build towards.

| Tier | Example searches | Target |
| --- | --- | --- |
| 1. Win | "cafe Keiraville", "coffee Keiraville", "cafe near UOW", "cafe near Wollongong Botanic Garden", "Zanders Cafe" | #1 in the local pack and organic results, within 3 months |
| 2. Compete | "early coffee Wollongong", "breakfast Keiraville", "cafe Gwynneville / Mount Keira / North Wollongong", "best coffee near University of Wollongong" | Top 3 in the local pack for searchers within about 3 km, within 6 months |
| 3. Build towards | "cafe Wollongong", "best coffee Wollongong", "brunch Wollongong" | Top 3 for searchers in Keiraville, Gwynneville and the UOW campus. Appear in the CBD local pack and in AI "best cafés in Wollongong" lists, within 6–12 months |

For AI assistants, the target is the same at every tier: when asked "where can I get coffee near UOW / in Keiraville / early in Wollongong", they name Zanders and give the correct address and hours.

## Functional requirements

### R1. Google Business Profile (the biggest lever)
- R1.1 The profile is claimed and verified, and the owner has access.
- R1.2 The primary category is **Cafe**. Add secondary categories only where they're true (Coffee shop, Breakfast restaurant, Brunch restaurant).
- R1.3 The business name is exactly "Zanders Cafe". Don't stuff keywords into the name: Google can suspend the listing for it.
- R1.4 Every field is filled in: hours, holiday hours, phone, website (`https://cafezanders.com`), menu, products, attributes (dine-in, takeaway, wheelchair access, outdoor seating, Wi-Fi, payments), a description that naturally mentions Keiraville, Wollongong, UOW and early opening, and the service area.
- R1.5 At least 20 real photos (coffee, food, inside, outside, the street front, staff) at launch, then new photos every month.
- R1.6 A Google Post every week (specials, events, seasonal menu).
- R1.7 Fill the Q&A with real customer questions, answered by the owner.

### R2. Reviews
- R2.1 A steady stream of new Google reviews. Aim for 8–15 a month, using a counter QR code, a receipt link and a staff ask.
- R2.2 Never offer anything in exchange for a review, and never filter out unhappy customers (no "review gating"). Both break Google's rules and Australian Consumer Law.
- R2.3 Reply to every review within 48 hours. Replies may naturally mention the menu, the area and the occasion, but shouldn't be keyword-stuffed.

### R3. Consistent listings everywhere (NAP: name, address, phone)
- R3.1 The same name, address, phone, hours and website on: Apple Business Connect, Bing Places, Facebook, Instagram, Yelp, TripAdvisor, Foursquare, Yellow Pages / True Local, Zomato, Uber Eats or DoorDash (if used), and Visit Wollongong.
- R3.2 Write the address the same way everywhere: `Unit 1/215-217 Gipps Rd, Keiraville NSW 2500`.

### R4. Website (this repo)
- R4.1 `shared/business.json` is complete: `geo`, `phone`, `priceRange`, `googleMapsUrl` pointing to the actual place (CID link), social links, `highlights` and `menu`.
- R4.2 Structured data (`CafeOrCoffeeShop`) includes `geo`, `hasMap`, the place `sameAs` links, `menu` / `hasMenu`, `image`, `acceptsReservations`, `paymentAccepted` and `aggregateRating` only if it reflects reviews collected on our own site. Google ignores self-serving review markup taken from Google reviews.
- R4.3 The homepage `<title>`, H1 and intro mention the words people actually search for: "café", "coffee", "Keiraville", "Wollongong", "near UOW", "open from 6:30am".
- R4.4 The menu is plain HTML text with prices, not a PDF or an image.
- R4.5 Location and intent pages with real, useful content (no thin doorway pages):
  - `/menu`
  - `/coffee`: beans, roaster, milk options, batch brew
  - `/near-uow`: walking time from campus, study-friendly details
  - `/near-botanic-garden`: walking route, picnic takeaway
  - `/breakfast-keiraville`
- R4.6 Real photos with descriptive file names and alt text, served in modern formats. Set an Open Graph image.
- R4.7 Core Web Vitals pass on mobile (LCP under 2.5 s, CLS under 0.1, INP under 200 ms).
- R4.8 Embed the Google map, or link to it, using the place's CID.
- R4.9 Submit the site to Google Search Console and Bing Webmaster Tools (Bing feeds ChatGPT and Copilot), with the sitemap.

### R5. AI assistants (GEO)
- R5.1 Allow AI crawlers in `robots.txt` (already done). Make sure the Cloudflare "Block AI bots" setting is off.
- R5.2 Keep `llms.txt` and the FAQ up to date, with short, quotable, factual answers. Examples: "What time does Zanders open?", "Is there a café near UOW open early?", "Does Zanders have oat milk / vegan / gluten-free options?", "Is there parking?"
- R5.3 Third-party mentions that AI models trust: local press (Illawarra Mercury), food blogs, Visit Wollongong, UOW student media and clubs, and Reddit r/wollongong. Always say openly that you own the café when you post.
- R5.4 Apple Business Connect is complete, because Siri and Apple Maps use it.
- R5.5 Use the same wording about Zanders (for example "neighbourhood café in Keiraville near UOW, open from 6:30am") on the website, the profile and directories, so AI models link them to one business.

### R6. Measurement
- R6.1 Google Search Console: impressions, clicks and position for the tier 1–3 searches.
- R6.2 Google Business Profile performance: searches, direction requests, calls and website clicks.
- R6.3 A monthly local rank grid (for example Local Falcon or BrightLocal) centred on the café, with a 3 km radius, for "cafe", "coffee" and "cafe Wollongong".
- R6.4 A monthly AI check: ask ChatGPT, Gemini, Perplexity, Claude and Google AI Mode 10 fixed questions and record whether Zanders is mentioned and whether the facts are right.
- R6.5 Track website clicks from the Google Business Profile with its own Performance report. The profile links to the plain `https://cafezanders.com`; only add tracking tags if analytics that reads them is installed on the site.

## Out of scope / not allowed
- Fake reviews, paid reviews, review gating, keyword-stuffed business names, fake addresses, and doorway pages for suburbs the café doesn't serve.
- Paid ads. They're optional later, but this plan only covers organic results.

## Open inputs needed from the owner
- Phone number, price range, Instagram and Facebook URLs
- The full menu with prices, and dietary options
- Coffee roaster and beans, and milk options
- Photos, or permission to take them
- Access to Google Business Profile, Apple Business Connect and the domain/DNS (Cloudflare)
- Facilities: Wi-Fi, power outlets, outdoor seating, parking, accessibility, dogs, payment methods
