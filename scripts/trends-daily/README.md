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

## Reader-first autopilot (no approval queue)

Each article now gets **two model passes**: a draft, then an automatic edit of
that draft for direct answers, useful steps, natural rhythm, clear drawbacks,
and removal of filler and unsupported claims. One additional correction pass
receives the actual draft and validation errors. There is no human approval step.
All model requests have a two-minute timeout; the scheduled job is capped at
15 minutes. Budget for up to three model calls per attempted article.

The prompt prohibits invented firsthand testing, personal experience, quotations,
and benchmarks. It uses topic-appropriate headings instead of forcing roundups
and setup guides into an identical “is it free?” template. Public tags only.
The style lint flags clusters of stock phrases; it is **not an authorship detector**
and does not prove writing is good or factually correct. The pipeline does not
fetch and verify full news articles or current store listings; headlines are
untrusted topic context, not evidence. Do not treat it as a verified news service.

Rerunning a published day does not replace its article. Previously used daily
topics are skipped instead of being repackaged with date suffixes. If there is
no relevant new topic, or checks still fail, the automation skips publication
rather than forcing a low-quality article. Rejections fail the job, with diagnostic
artifacts retained for 14 days; the next scheduled run proceeds without approval.
Missing API credentials fail the scheduled job rather than silently pretending
to publish. Local no-key mode still writes an unpublished planning outline.

Run regression tests: `node --test scripts/trends-daily/pipeline.test.mjs`.

## Activation and deployment

- Merge this branch into the default branch (`main`) to enable the daily cron
  at 05:23 UTC (06:23 in Lagos). GitHub cron execution times are best-effort.
- Set the chosen provider's key in **GitHub Actions secrets**, not in chat or Git.
  `LLM_PROVIDER` is optional: Anthropic is selected if its key exists, otherwise
  OpenAI. Selecting a provider explicitly requires that provider's own key.
- Vercel's existing `freegameplay` project is already connected to this repo,
  with Root Directory `apps/web` and production branch `main`. `vercel.json`
  therefore uses `.next`, relative to that root. Keep `API_BASE` in project
  environment settings if needed; no fictitious Worker address is supplied.

No live LLM generation was tested in this sandbox (provider/Google network access
is restricted). Unit tests mock model HTTP responses. Human-like style and factual
accuracy cannot be guaranteed by prompts, editing passes, or phrase checks.
