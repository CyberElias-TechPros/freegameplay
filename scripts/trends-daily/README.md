# Trends-Daily pipeline

Zero-dependency Node ESM scripts that turn Google Trends into a published
FreeGameplay blog post. No `npm install` needed to run them.

## Quick start

```bash
# 1. Pull today's trends (no API key needed):
node scripts/trends-daily/fetch-trends.mjs

# 2. Draft + validate + publish one post (needs an LLM key to actually publish;
#    without a key it writes a Markdown draft and exits cleanly):
node scripts/trends-daily/run.mjs

# 3. Re-merge all daily posts into the generated json (idempotent):
node scripts/trends-daily/merge.mjs
```

## How publishing works

The Next.js site (`apps/web`) prerenders every post from
`apps/web/src/generated/posts.json` at build time (SSG). This pipeline appends a
new, validated post to that file and commits it; Vercel rebuilds and the post goes
live. The 500-post base library (`data/content-500/posts.json`) is the source of
truth; daily posts live in `data/trends-daily/post-*.json` and are merged on top.

## Configuration

All via environment variables (see `.claude/skills/freegameplay-trends/SKILL.md`):
`GEO`, `HL`, `LLM_PROVIDER`, `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`,
`ANTHROPIC_MODEL`, `OPENAI_MODEL`, `FORCE_TOPIC`, `FALLBACK_SEEDS`.

## Daily automation

`.github/workflows/trends-daily.yml` runs `run.mjs` on a daily cron and on manual
dispatch, then commits + pushes. Add `ANTHROPIC_API_KEY` (or `OPENAI_API_KEY`) as a
repo secret to enable publishing.

## Outputs in `data/trends-daily/`

| File | When | Purpose |
|---|---|---|
| `raw-YYYY-MM-DD.json` | always | snapshot of the day's trends |
| `post-YYYY-MM-DD.json` | on publish | the post envelope merged into the site |
| `draft-YYYY-MM-DD.md` | no API key | unpublished draft for manual finishing |
| `rejected-YYYY-MM-DD.md` | validation failed | why it was held back |
