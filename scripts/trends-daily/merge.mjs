// ─────────────────────────────────────────────────────────────────────────────
// merge.mjs — combine the 500-post base library with every daily trends post
// and write the result to apps/web/src/generated/posts.json (what the Next.js
// build prerenders). Idempotent: re-run any time.
//
//   node scripts/trends-daily/merge.mjs
// ─────────────────────────────────────────────────────────────────────────────

import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { REPO_ROOT } from "./lib.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const BASE = resolve(REPO_ROOT, "data/content-500/posts.json");
const DAILY_DIR = resolve(REPO_ROOT, "data/trends-daily");
const OUT = resolve(REPO_ROOT, "apps/web/src/generated/posts.json");

export function mergeInto({ basePath = BASE, dailyDir = DAILY_DIR, outPath = OUT } = {}) {
  const base = JSON.parse(readFileSync(basePath, "utf8"));
  const dailyPosts = [];
  let dailyCount = 0;

  for (const f of readdirSync(dailyDir).filter((f) => f.startsWith("post-") && f.endsWith(".json"))) {
    const env = JSON.parse(readFileSync(resolve(dailyDir, f), "utf8"));
    const posts = env.records?.posts ?? [];
    dailyPosts.push(...posts);
    dailyCount++;
  }

  const seen = new Set();
  const all = [...(base.records?.posts ?? []), ...dailyPosts];
  const dupes = [];
  for (const p of all) {
    if (seen.has(p.slug)) dupes.push(p.slug);
    seen.add(p.slug);
  }
  if (dupes.length) throw new Error(`duplicate slugs detected: ${[...new Set(dupes)].join(", ")}`);

  const merged = {
    records: {
      categories: base.records?.categories ?? [],
      tags: base.records?.tags ?? [],
      authors: base.records?.authors ?? [],
      games: base.records?.games ?? [],
      posts: all,
    },
  };

  writeFileSync(outPath, JSON.stringify(merged, null, 2) + "\n");
  console.log(
    `[merge] base=${base.records?.posts?.length ?? 0} + daily=${dailyPosts.length} (${dailyCount} files) → ${all.length} posts @ ${outPath}`,
  );
  return all.length;
}

// Allow standalone use.
if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    mergeInto();
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
