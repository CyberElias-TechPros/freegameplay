# data/trends-daily

Per-day artifacts produced by the Trends-Daily pipeline
(`scripts/trends-daily/`). The site's generated `posts.json` is rebuilt from the
base 500-post library (`data/content-500/`) plus the `post-*.json` files here.

| File | Meaning |
|---|---|
| `raw-YYYY-MM-DD.json` | Snapshot of the day's Google Trends (or seed fallback). |
| `post-YYYY-MM-DD.json` | A validated post envelope, merged into the live site. |
| `draft-YYYY-MM-DD.md` | Unpublished draft (written when no LLM key is configured). |
| `rejected-YYYY-MM-DD.md` | A post that failed validation and was held back (fail-closed). |

These files are intentionally committed (they are small, useful, and let the
merge step be re-run / audited later).
