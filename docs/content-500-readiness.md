# The 500 posts — readiness report (2026-11-29)

## Ready-made, verified
- 500/500 posts written, structured and sanitised (tags stripped, https-only, no banned wording, no h1/script, `/blog/` links resolve, categories/tags/authors resolve).
- All 500 prerender as static pages from the frontend (`apps/web/src/generated/posts.json`); build + typecheck pass; sitemap includes all 500 with `lastmod`.
- ~634k words; avg ~1,268/post; min 671; every post has an FAQ section, quick answer, alternatives/tips block, and related reading.
- Volatile Tier-1/2025-26 facts web-verified and embedded as "Status note" blocks (GTA VI, BF6/REDSEC, FC 26, ARC Raiders, Split Fiction, Expedition 33, Phantom Blade Zero, Nightreign, Hades II, Black Myth).
- 9 evergreen explainer guides are hand-authored (Epic giveaway, safety, legal routes, Steam weekends, Prime Gaming, GOG, pay-to-win, model explainers, cloud tiers).
- Publish-first order + phase-split import envelopes (`phases/phase-1..4.json`) — verified: 500 unique posts, valid envelope shape, manifest included.
- 4 waves: P1 weeks 1–5 (50) · P2 weeks 6–15 (100) · P3 weeks 16–30 (150) · P4 weeks 31–50 (200).

## Deliberately NOT done (owner decisions / impossible here)
- **Publishing/import** — deferred by owner. Import = POST `phases/phase-N.json` to `/api/admin/import`, or the single `posts.json` envelope for Option A.
- **AdSense/quality certification** — no declaration here makes 500 generated posts "AdSense-approved". This was phrased-honestly in the PR: the library is template-assembled; phases 1–2 are your strongest, most verified material for site-first-impression grading.
- **17 Steam store-search URLs** (Schedule I, R.E.P.O., Lethal Company, PEAK, Brotato…) are intentionally left as search URLs rather than hand-remembered app IDs — they resolve to the correct official store listing instead of risking broken links. Swap for direct app pages when convenient.
- **Google Trends validation** — only the owner's researched titles carry evidence; "Not yet validated" stays until you fill the sheet.
- **CMS About/Privacy/Contact identity** — those pages render from the CMS `pages` table; real-owner identity there is required for AdSense review and must come from you.
- **Per-post images** — posts ship text-only by design (the layout is type-first); hero images are a design decision, not a blocker.
