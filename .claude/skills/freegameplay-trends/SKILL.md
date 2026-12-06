---
name: freegameplay-trends
description: >
  Generate and auto-publish a daily SEO blog post for the FreeGameplay site from
  Google Trends. Use when the user wants a fresh, trend-driven, free-games blog
  post written, validated against the site's content rules, and published to the
  site (which builds from apps/web/src/generated/posts.json and deploys on Vercel).
  Also use to set up, test, or troubleshoot the daily automation.
---

# FreeGameplay Trends → Blog

Turns today's Google Trends (gaming-relevant) into a publish-ready FreeGameplay
blog post and commits it so the site rebuilds and publishes automatically.

## What it does

1. Fetches Google Trends "trending searches" for a geo (no API key, public RSS).
2. Picks the most gaming-relevant trending topic.
3. Drafts an SEO post with an LLM (Arena by default; other providers require explicit selection).
4. Validates the draft against the repo's OWN rules (see "Safety model" below).
5. On success, writes `data/trends-daily/post-YYYY-MM-DD.json` and merges it into
   `apps/web/src/generated/posts.json` → the Next.js build prerenders it → Vercel
   redeploys → the post is live.

## How to run

From the repo root (Node 22):

```bash
# Local test (writes a draft if no API key is set; does NOT publish):
node scripts/trends-daily/run.mjs

# Force a specific topic instead of using trends:
FORCE_TOPIC="is GTA VI free" node scripts/trends-daily/run.mjs

# Other entrypoints:
node scripts/trends-daily/fetch-trends.mjs     # just pull trends → raw-*.json
node scripts/trends-daily/merge.mjs            # re-merge daily posts into generated json
```

Environment (all optional except an API key for publishing):

| Var | Default | Meaning |
|---|---|---|
| `GEO` | `US` | Google Trends country code |
| `HL` | `en-US` | Trends UI language |
| `LLM_PROVIDER` | `arena` | `arena`, `anthropic`, or `openai` |
| `ARENA_API_KEY` (or the explicitly selected provider's key) | — | Required to publish; without it the run emits a Markdown draft only |
| `ARENA_MODEL` / `ANTHROPIC_MODEL` / `OPENAI_MODEL` | `coding-router-preview` / `claude-sonnet-4-5` / `gpt-4o-mini` | Model id |
| `FORCE_TOPIC` | — | Skip trends and write about this exact topic |
| `FALLBACK_SEEDS` | — | If set, use an evergreen seed topic when no gaming trend is found |

## Safety model (fail-closed)

The pipeline borrows the site's real rules from `packages/shared/src/content-safety.ts`
and `data/content-500/README.md`:

- HTML is restricted to the site's allowlist tags/attributes; only `https` links.
- External links may ONLY be store-search URLs (Steam/Epic/GOG/Xbox/PlayStation) or
  hosts the 500-post library already links to. No invented deep links.
- Internal `/blog/<slug>` links must resolve to a real existing post.
- Banned wording (crack / repack / torrent / keygen / "free download") is rejected.
- Posts must be ≥ 670 words and structured answer-first ("is it free?").
- If validation fails after one self-correction retry, the post is NOT published;
  it is written to `data/trends-daily/rejected-<date>.md` and the run exits non-zero.

## Daily automation

`.github/workflows/trends-daily.yml` runs `run.mjs` on a daily cron (and via
"Run workflow"). It commits the new post + artifacts and pushes, which triggers
the Vercel deploy. Add your Arena key as repo **secret** `ARENA_API_KEY`. Scheduled runs execute from the default branch, so the
cadence activates after this skill is merged to `main`.

## Files

- `scripts/trends-daily/lib.mjs` — slugify, HTML sanitize/validate, banned-word + link checks
- `scripts/trends-daily/fetch-trends.mjs` — Google Trends RSS fetch (+ seed fallback)
- `scripts/trends-daily/write-post.mjs` — LLM draft (Arena default; explicit Anthropic/OpenAI), strict-JSON prompt
- `scripts/trends-daily/merge.mjs` — combine base 500 + daily posts → generated json
- `scripts/trends-daily/run.mjs` — orchestrator
- `data/trends-daily/` — per-day raw trends, post envelopes, drafts, rejects

## Reader-first publishing policy

No human approval gate: draft → automatic reader-focused edit → validation →
one correction attempt → publish, or skip/reject safely. The editor works on the
actual draft, removes filler and unsupported claims, and chooses headings that
fit the topic. Never invent firsthand playtesting or personal experience.
Style lint flags repeated stock phrasing; it cannot identify authorship or verify
facts. News headlines are untrusted topic data, not verified evidence.
Reruns preserve today's published article and previously covered daily topics
are skipped. Scheduled runs require a valid provider key. Rejection diagnostics
are uploaded as workflow artifacts; no manual approval is required the next day.
See `scripts/trends-daily/README.md` for activation prerequisites and limitations.

Arena endpoint: `https://api.arena.ai/v1/chat/completions`, bearer authentication.
Router-only mode pins `coding-router-preview`: the Arena client rejects all
direct models. Each process allows at most three Arena calls, each capped at
3,500 output tokens and 24,000 prompt bytes. No direct-model/provider fallback.
Router-eligible promotional funds are used first by Arena, but the pipeline does
not control the charged balance after credit exhaustion. Router pricing varies;
these limits are not an account-level dollar cap or a cheapest-model guarantee.
Arena warns that the coding router may behave unexpectedly for non-coding tasks.
Never read or print the API key. See `scripts/trends-daily/README.md` for details.
