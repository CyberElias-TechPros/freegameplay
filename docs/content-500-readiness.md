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
- **Steam/store links** — all 16 literal store-search URLs were replaced with verified store pages (2026-11-29, IDs cross-checked against SteamDB/SteamRaw/Wikidata and the live Steam pages): Lethal Company 1966720, Schedule I 3164500, PEAK 3527290, R.E.P.O. 3241660, Brotato 1942280, Soulstone Survivors 2066020, 20 Minutes Till Dawn 1966900, HoloCure 2420510, The Lab 450390, Aircar 1073390, Narcissu 264380, Deadlock 1422450 (invite-based prerelease), Phantom Blade Zero 4115450 (released 2026-10-29, $59.99), Blue Protocol: Star Resonance → 3681810 (the live global free listing; app 4113810 is region-locked). Vindictus: Defying Fate → 2814860 with an explicit "not yet released (2027)" caveat in the copy. Dead Island: Survivors is mobile-only → Google Play search link. The only remaining search URL is the dynamic fallback in the generator (`scripts/content-500/game-db.mjs`) for games without any verified listing — it is never used for the 16 listed titles. Developer attributions were corrected to match the store pages (S-GAME Studio, TVGS, Team PEAK, Game Smithing Limited, flanne, Giant Form Entertainment, stage-nana, Shanghai Bokura Network Technology).
- **Google Trends validation** — only the owner's researched titles carry evidence; "Not yet validated" stays until you fill the sheet.
- **CMS About/Privacy/Contact identity** — those pages render from the CMS `pages` table; real-owner identity there is required for AdSense review and must come from you.
- **Per-post images** — posts ship text-only by design (the layout is type-first); hero images are a design decision, not a blocker.
