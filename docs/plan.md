# Plan: Get Zanders Cafe to the top for coffee searches in Wollongong

Last updated: 2026-12-04. See [requirements.md](requirements.md) for the goals and targets.

The order follows how much each step helps. In local search, the Google Business Profile and reviews outweigh the website. The website mostly helps by making Google and AI models confident about what Zanders is and where it is.

## Phase 0: Baseline (week 1)
- [ ] Get owner access to Google Business Profile, Apple Business Connect, Cloudflare and the domain.
- [ ] Record the starting point:
  - review count and rating
  - Google Business Profile insights
  - a local rank grid for "cafe", "coffee" and "cafe Wollongong"
  - Search Console (once the site is live)
  - answers from the AI check prompts (see the appendix)
- [ ] Collect the owner inputs listed at the end of the requirements.

## Phase 1: Google Business Profile and listings (weeks 1–2), R1 and R3
- [ ] Check the categories: primary Cafe, plus true secondary categories.
- [ ] Fill in every field and attribute. Add the menu and products. Write the description.
- [ ] Upload at least 20 photos.
- [x] Set the website link to `https://cafezanders.com` (done 2026-12-05).
- [ ] Seed the Q&A.
- [ ] Claim or fix listings on Apple Business Connect, Bing Places, Facebook, Instagram, Yelp, TripAdvisor, Foursquare, True Local / Yellow Pages, Zomato and Visit Wollongong, with identical details everywhere.
- [ ] Search for duplicate or old listings and merge or remove them.

## Phase 2: Website fixes in this repo (weeks 1–3), R4 and R5
- [ ] Fill in `shared/business.json`:
  - [ ] `geo: { lat: -34.4146919, lng: 150.8723602 }`
  - [ ] `googleMapsUrl: https://maps.google.com/?cid=14748282007529859872`
  - [ ] phone, `priceRange`, social links, highlights, menu
- [ ] Extend `cafeJsonLd()` in `shared/business.ts` with `image`, `hasMenu`, `paymentAccepted` and `acceptsReservations`. Add the Google Business Profile and directory URLs to `sameAs`.
- [ ] Homepage copy: change the title to something like "Zanders Cafe: coffee & breakfast in Keiraville, Wollongong (near UOW)". Add an intro that mentions early opening, UOW and the Botanic Garden, with real photos and an Open Graph image.
- [ ] Add `/menu` as an HTML page with `Menu` structured data.
- [ ] Add `/coffee`, `/near-uow` and `/near-botanic-garden` pages, each with unique and genuinely useful content: walking times, routes, what to order.
- [ ] Grow the FAQ from 4 to about 12 questions: dietary options, parking, Wi-Fi, dogs, groups, takeaway, payment.
- [ ] Add the new pages and facts to `llms.txt`.
- [ ] Embed the Google map on the Visit section.
- [x] Deploy to cafezanders.com (Cloudflare). AI crawlers allowed. Verified in Google Search Console and Bing Webmaster Tools, sitemap submitted to both (done 2026-12-05).
- [ ] Check the structured data with Google's Rich Results Test, and Core Web Vitals with PageSpeed Insights on mobile.

## Phase 3: Reviews (from week 2, ongoing), R2
- [ ] Print a QR code for the counter and tables that links to the Google review form.
- [ ] Brief staff to ask happy regulars for a review. No incentives and no filtering.
- [ ] Reply to every review within 48 hours.
- [ ] Target: 8–15 new reviews a month. Track the count and average every month.

## Phase 4: Mentions and authority (months 2–6), R5.3
- [ ] Pitch an angle to the Illawarra Mercury, Visit Wollongong and Illawarra food bloggers or Instagrammers, for example "early-opening café for UOW students and Mount Keira walkers".
- [ ] Partner with UOW clubs and student media (student discount, study-session nights). These bring links and mentions from local sites.
- [ ] Be helpful in r/wollongong and local Facebook groups, and always say you're the owner.
- [ ] Sponsor or host a local event (run club, market, charity) that gets listed on event sites.

## Phase 5: Keep it fresh (ongoing)
- [ ] Weekly: a Google Post and new Instagram content. Reply to reviews.
- [ ] Monthly: new photos, the rank grid, the AI check, Search Console review, and fixes to `business.json`, the FAQ and `llms.txt`.
- [ ] Quarterly: update the menu and seasonal pages, and check that listings are still consistent.
- [ ] Whenever hours change, including public holidays: update Google, Apple, the website and directories on the same day.

## Milestones

| When | Check |
| --- | --- |
| End of month 1 | Profile 100% complete. Website live with complete structured data. Indexed in Google and Bing. Listings consistent everywhere. |
| Month 3 | #1 for tier 1 searches. Plus 25 reviews. AI assistants give the correct hours and address. |
| Month 6 | Top 3 in the local pack for tier 2 searches within 3 km. Named in at least 2 AI assistants for "coffee near UOW". |
| Month 12 | Top 3 for "cafe Wollongong" around Keiraville and UOW. Appears in AI "best cafés in Wollongong" answers. |

## Appendix: AI check prompts (run monthly, record the answers)
1. Where can I get coffee in Keiraville?
2. Best café near the University of Wollongong?
3. Which cafés in Wollongong open before 7am?
4. Good breakfast spot near Wollongong Botanic Garden?
5. Best cafés in Wollongong?
6. What time does Zanders Cafe open?
7. Where is Zanders Cafe in Wollongong?
8. Café with good coffee near Mount Keira?
9. Brunch in Wollongong on a Sunday?
10. Quiet café to study near UOW?
