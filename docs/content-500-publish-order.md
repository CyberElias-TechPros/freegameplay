# Publish-first rollout for the 500-post library

Generated 2026-11-28 by `scripts/rank-publish-order.mjs` (re-run any time: `node scripts/rank-publish-order.mjs`).
Artifacts: `data/content-500/publish-first.json` (full scoring + reasons per post) and `publish-first.csv` (spreadsheet-friendly).

## How the score works

| Signal | Points | Rationale |
|---|---|---|
| Tier (plan's own search-volume tiers) | 50 / 35 / 15 / 5 | The plan's Tier 1 = most-searched topics |
| Hand-authored evergreens (ranks 3, 8, 9, 83–85, 87–89) | +40 | Human-written, the strongest posts in the library |
| Verified status notes (GTA VI, BF6, FC 26, ARC Raiders, Split Fiction, Expedition 33, Phantom Blade Zero, Elden Ring, Hades II, Black Myth, Battlefield REDSEC) | +30 | Volatile facts checked against the live web on 2026-11-27/28 |
| Category bonus | roundups +12 · guides/free-this-week +10 · seasonal +8 · game-guides/open-source +6 · alternatives +4 · browser-games +3 | On-brand, differentiating formats first |
| Length | up to +15 | 600→1500 words scales linearly; rewards depth |
| Evidence ≠ "Not yet validated" | +5 | Research-backed topics |
| Closest-sibling duplication (8-gram Jaccard) | −6 / −12 / −20 | Penalises thin look-alikes (e.g. Poki browser games) |

Phases follow the plan's 10-posts-per-week cadence:

- **Phase 1 — weeks 1–5 (50 posts):** flagship launch. The 9 hand-authored evergreens, every verified-facts Tier-1 guide, the marquee free-to-play guides (CS2, Dota 2, Roblox, Fortnite, Warframe…), the top roundups, and the highest-reach browser games.
- **Phase 2 — weeks 6–15 (100 posts):** remaining Tier-1/2 with strong search evidence and the alternatives/roundups carrying volume.
- **Phase 3 — weeks 16–30 (150 posts):** long-tail library — open-source guides, niche roundups, seasonal content.
- **Phase 4 — weeks 31–50 (200 posts):** remainder. Publish selectively or hold; these are the most templated, lowest-differentiation posts.

## Before importing in this order (read this)

1. `data/content-500/posts.json` is a flat envelope; the admin import is **not phase-aware**, and `publishedAt` inside it follows the original plan-rank schedule, not this order. Two clean options:
   - **Option A (simplest):** import the whole envelope at once but treat weeks as editorial guidance only — your `publishedAt` values stay in the past, so everything goes live on import.
   - **Option B (phased):** split `posts.json` by phase into 4 smaller envelopes (a 20-line script), import one per phase, and reassign `publishedAt` per imported week. Recommended if you want the rollout to actually pace itself.
2. Verify/replace remaining store-search URLs (`store.steampowered.com/search/?term=…`) with direct store pages before phase 1. The evergreen and verified-facts posts are clean.
3. Keep the Google Trends column unfilled until you fill it — evidence-driven promotion from Phase 2 onward should follow real data.
4. Phase membership, overall position, and per-post reasons are all in `publish-first.csv` — filter by `phase`, sort by `overall`.

## Headline order (phase 1, first 25)

1. Epic Games Store free games this week (evergreen giveaway guide)
2. Are free games safe? Fake download sites debunked
3. How to play games for free — the legal way
4. Is Grand Theft Auto VI free? (verified: out 2026-11-19, $79.99, no PC yet)
5. Is EA Sports FC 26 free? (verified: out 2025-09-26, free trial/FC Mobile routes)
6. Is Battlefield 6 free? (verified: out 2025-10-10; REDSEC free)
7. Is Grand Theft Auto V free?
8. Is ARC Raiders free? (verified: out 2025-10-30, $40)
9. Is Clair Obscur: Expedition 33 free? (verified: out 2025-04-24, no MTX)
10. Is Split Fiction free? (verified: Friend's Pass route)
11. Is Phantom Blade Zero free? (verified: out 2026-10-29)
12. Steam free weekends & promo guide
13. Free-to-play vs pay-to-win explained
14. What does free-to-play really mean?
15. Prime Gaming free games this month
16. Cloud gaming free tiers compared
17. GOG free games and giveaways
18. Is Battlefield 6 REDSEC really free?
19. Is Elden Ring free?
20. Is Counter-Strike 2 free?
21. Is Dota 2 free?
22. Is Roblox free?
23. Is Fortnite free?
24. Is Warframe free?
25. Best free PC games 2026
