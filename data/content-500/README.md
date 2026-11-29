# FreeGameplay 500-post library (drafts)

Complete library generated from the 500-topic content plan.
**Status: Scheduled.** Dates span Dec 13, 2025 → today (Nov 27, 2026), 10 posts/week in plan order (Tier 1 first).

**The posts are served by the frontend, not the backend.** The generator copies the envelope to `apps/web/src/generated/posts.json`, which Next.js imports at build time — all 500 posts prerender as static pages (`/blog/[slug]`, SSG) and every frontend surface reads them locally. No D1, no API calls, posts work with the backend down. The backend import below is optional (only needed if you also want the posts in the DB for the admin console).

## Files

| File | What it is |
|---|---|
| `posts.json` | Import-ready envelope for `POST /api/admin/import`. `publishedAt` scheduled across the year (see below). |
| `plan.json` | Structured plan: rank, topic, tier, week, slug, title, SEO, excerpt, tags, words. |
| `publish-first.json` / `.csv` | Publish-readiness ranking of all 500 posts with four rollout phases (see `docs/content-500-publish-order.md`). Regenerate with `node scripts/rank-publish-order.mjs`. |
| `phases/` | Ready-made import envelopes `phase-1..4.json` (+ `manifest.json`) — one per rollout wave. Same shape as `posts.json`; import in order. See `docs/content-500-publish-order.md`. |
| `manifest.csv` | One row per post: rank, slug, title, tier, week, `published_at`, words, reading time, category, author. |
| `preview.html` | Browsable index of all 500 drafts (review only). |
| `README.md` | This file. |

## How it was generated

- Source plan: `scripts/content-500/plan-data.mjs` (500 rows, transcribed from the content plan).
- Game knowledge base: `scripts/content-500/game-db.mjs` (452 entries).
- Writing banks: `scripts/content-500/templates.mjs` (genre tips, FAQs, roundup themes, bespoke guides).
- Generator: `scripts/generate-content-500.mjs` — run `node scripts/generate-content-500.mjs` to regenerate.

## Counts

- 500 posts · ~630,000 words · avg ~1,260 words/post (min 671)
- Tiers: Tier 1 = 38, Tier 2 = 244, Tier 3 = 192, Tier 4 = 26
- Categories: roundups, alternatives, game-guides, browser-games, open-source, guides, seasonal, free-this-week

## Quality checks passed

- All 500 slugs unique, lowercase-hyphenated, ≤96 chars (matches `slugify` in `packages/shared/src/slugs.ts`).
- No banned wording in titles or bodies (crack / repack / torrent / keygen / free download).
- Every post links to an official `https://` source. No `http://` links.
- HTML stays within the sanitizer allowlist (`packages/shared/src/content-safety.ts`): `p, br, h2–h6, strong, b, em, i, u, s, blockquote, pre, code, ul, ol, li, a, img, figure, figcaption, table, thead, tbody, tr, th, td, hr, span, div, kbd`. No `script/style/form/SVG/embed`, no `h1` in body.
- All internal `/blog/` links resolve to a slug in the library.
- All categories, tags and authors resolve to definitions in `posts.json`.
- Every roundup/alternatives post has 10–12 picks. Every post is ≥670 words (avg ~1,260).
- Volatile facts on Tier-1 2025/2026 releases are baked in as `note` status fields in `game-db.mjs` (rendered as “Status note” in bodies) — GTA VI (out 2026-11-19), Battlefield 6 + REDSEC, ARC Raiders, EA FC 26, Split Fiction, Expedition 33, Phantom Blade Zero, Nightreign, Hades II, Black Myth: Wukong.
- All 500 `publishedAt` dates are ISO 8601, unique, ascending with rank, and ≤ today (2026-11-27).

## Before publishing (verify)

1. **Verify every official URL.** URLs are direct official site/store pages where confident, otherwise official store search pages (Steam/Play). Links were never invented, but they must be checked before publishing. Search URLs (e.g. `store.steampowered.com/search/?term=...`) should be replaced with direct store pages where possible.
2. **Check the 9 bespoke guides** (ranks 3, 8, 9, 83–85, 87–89) — they are hand-written and the strongest posts in the library.
3. **Fill Google Trends column I** in the plan using the "How to use Trends" steps (relative interest 0–100, not volume).
4. **Publish Tier 1 first** (38 posts), then Tier 2. Holiday roundups (ranks 14–15) should go live before the Nov–Dec peak.
5. **Scheduling:** the API has no draft/status column — visibility is governed by `publishedAt`. Dates are already set: 50 weeks ending today (Nov 27, 2026), 10 posts/week in plan order, spread across each week at 09:00–13:30 UTC. Tier 1 (ranks 1–38) lands Dec 13, 2025 → Jan 7, 2026. Because all dates are in the past, posts become visible immediately on import. To re-schedule, edit `publishedAt` in `posts.json` (or re-run the generator with a new anchor date).

## Frontend consumption (primary path)

Nothing to deploy beyond the web app itself. `apps/web/src/lib/content.ts` loads `apps/web/src/generated/posts.json` at build time and answers every post query locally (lists, detail, pagination, categories, tags, authors, related posts, server-side search). The search palette lazy-loads `/search-index.json`. RSS (`/feed.xml`) and sitemap (`/sitemap.xml`) merge the local posts with backend games/guides. Re-run the generator to refresh the frontend copies, then rebuild.

## Import to backend (optional)

```bash
# Dry check: the envelope matches ImportPost shape
node -e "const d=require('./data/content-500/posts.json'); console.log(d.records.posts.length)"

# Import via the API (see docs/importing-content.md)
curl -X POST "$API/api/admin/import" \
  -H "Content-Type: application/json" \
  -H "x-import-meta: {\"sourceLabel\":\"content-plan-500\"}" \
  -d @data/content-500/posts.json
```

The import is idempotent (upsert by slug/source_id). Re-running it will not duplicate posts.
