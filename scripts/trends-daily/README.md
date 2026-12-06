# Trends-Daily pipeline

Zero-dependency Node ESM scripts that turn Google Trends into a published
FreeGameplay blog post. No `npm install` needed to run them.

## Quick start

```bash
# 1. Pull today's trends (no API key needed):
node scripts/trends-daily/fetch-trends.mjs

# 2. Draft + validate + publish one post (needs ARENA_API_KEY by default to actually publish;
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
`GEO`, `HL`, `LLM_PROVIDER`, `ARENA_API_KEY`, `ARENA_MODEL`, `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`,
`ANTHROPIC_MODEL`, `OPENAI_MODEL`, `FORCE_TOPIC`, `FALLBACK_SEEDS`.

## Daily automation

`.github/workflows/trends-daily.yml` runs `run.mjs` on a daily cron and on manual
dispatch, then commits + pushes. Add `ARENA_API_KEY` as a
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
  `LLM_PROVIDER` defaults to `arena`. Explicit `anthropic` or `openai` selection
  requires that provider's own key. No silent provider fallback is performed.
- Vercel's existing `freegameplay` project is already connected to this repo,
  with Root Directory `apps/web` and production branch `main`. `vercel.json`
  therefore uses `.next`, relative to that root. Keep `API_BASE` in project
  environment settings if needed; no fictitious Worker address is supplied.

No live LLM generation was tested in this sandbox (provider/Google network access
is restricted). Unit tests mock model HTTP responses. Human-like style and factual
accuracy cannot be guaranteed by prompts, editing passes, or phrase checks.

## Arena API (default provider)

Confirmed documentation: https://platform.arena.ai/docs/api

- Endpoint: `POST https://api.arena.ai/v1/chat/completions`
- Authentication: `Authorization: Bearer $ARENA_API_KEY`
- Default `LLM_PROVIDER`: `arena`
- Default `ARENA_MODEL`: `coding-router-preview` (pinned in the scheduled workflow)
- The same Arena provider/model performs drafting, editing, and corrections.

Create a dedicated automation key at https://platform.arena.ai/dashboard/keys
and save it directly as the repository Actions secret **ARENA_API_KEY**. Never
paste the key into chat, commit it, or put its value into workflow YAML.
The workflow reads this named secret at runtime. A Vercel environment variable
alone does not make it available to GitHub Actions.

### Credit-protection policy

The pipeline uses **Arena Router only** (`coding-router-preview`) so it can use
router-eligible promotional credit. Router pricing is variable: there is no
fixed per-token price assumed here and no guarantee that it selects the cheapest
underlying model. Arena chooses the serving model, not this pipeline.

- The scheduled workflow pins Arena and its router; repository variables cannot
  silently switch the scheduled job to a direct model/provider.
- The Arena client rejects every model ID except `coding-router-preview`.
- At most **3 Arena requests per process**: draft, editorial pass, one correction.
  Failed requests count too. No network retry loop or direct-model fallback.
- Each request permits at most **3,500 output tokens** and **24,000 UTF-8 bytes**
  of combined system/user prompt. Oversized requests stop before HTTP.
- Only 12 internal-link candidates are sent; target article length is 700–850 words.
- At most one published post per UTC day; already-published days and covered
  daily topics are skipped before model calls.

Arena documents that router-eligible promotional funds are used first. This
integration does not enforce which balance Arena charges after those funds run
out, or query the balance before requests. Set account spending controls if
available; there is no promise to stop precisely at promotional-credit exhaustion.
An insufficient-balance, unavailable-model, or routing error stops the job rather
than switching models. Model changes require intentional code/workflow edits.

The router is tuned for coding tools; Arena warns that non-coding requests can
give unexpected results. Article generation still goes through automatic editing
and validation, which do not guarantee editorial quality or factual accuracy.

These are per-process request/token limits, **not an account-level dollar cap**.
Repeated failed/manual workflow runs can still incur additional charges. Configure
an account spending limit in Arena if the account supports one. No live paid
requests were made to test these guards.

The integration has mock HTTP regression coverage, but no live Arena request has
been made: no account API key was supplied. The user reports the secret is now configured; its value has not been read or
verified here. Scheduled production publishing still requires merging to `main`.
