// ─────────────────────────────────────────────────────────────────────────────
// run.mjs — the daily Trends → Blog pipeline orchestrator.
//
//   1. Fetch Google Trends for the day (no API key).
//   2. Pick the most gaming-relevant trending topic (or a forced/seed topic).
//   3. Draft an SEO post with an LLM (Anthropic default, OpenAI fallback).
//   4. Validate against the repo's own schema + safety rules; self-correct once.
//   5. On success: write a daily post file and merge it into the generated
//      posts.json the Next.js build prerenders → Vercel redeploys → published.
//
// Exit codes: 0 = published / skipped / draft; 1 = rejected (fail-closed).
//
// Env: GEO, HL, LLM_PROVIDER, ANTHROPIC_API_KEY, OPENAI_API_KEY,
//      ANTHROPIC_MODEL, OPENAI_MODEL, FORCE_TOPIC, FALLBACK_SEEDS
// ─────────────────────────────────────────────────────────────────────────────

import { writeFileSync, mkdirSync, readdirSync, readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { fetchTrends } from "./fetch-trends.mjs";
import { generatePost, NoKeyError } from "./write-post.mjs";
import {
  slugify,
  validatePost,
  cleanHtml,
  getContext,
  wordCount,
  REPO_ROOT,
} from "./lib.mjs";
import { mergeInto } from "./merge.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DAILY_DIR = resolve(REPO_ROOT, "data/trends-daily");
const AUTHOR = "freegameplay-team";
const CATEGORY = "game-guides";

const GEO = (process.env.GEO || "US").toUpperCase();
const HL = process.env.HL || "en-US";
const date = new Date().toISOString().slice(0, 10);
const nowIso = new Date().toISOString();

const GAMING = [
  "game", "gaming", "play", "steam", "xbox", "playstation", "ps5", "ps4", "nintendo",
  "switch", "pc game", "console", "fortnite", "roblox", "minecraft", "gta", "grand theft auto",
  "call of duty", "fifa", "ea fc", "battlefield", "valorant", "league of legends", "dota",
  "counter-strike", "cs2", "warframe", "destiny", "elden ring", "game pass", "free to play",
  "free-to-play", "rpg", "fps", "mmorpg", "indie", "video game", "twitch", "esports", "arcade",
  "nintendo switch", "playstation 5", "xbox series", "geforce", "gpu", "gaming laptop",
  "game awards", "studio", "developer", "patch", "update", "dlc", "beta", "release date",
  "trailer", "sega", "sony", "microsoft", "warcraft", "pokemon", "zelda", "halo", "god of war",
];

const SEEDS = [
  "free co-op games to play with friends",
  "best free open-world games",
  "free games for low-end PCs",
  "free roguelike games worth playing",
  "free puzzle games for brain training",
  "free racing games to play right now",
  "free horror games to scare yourself with",
  "free fighting games to learn combos",
];

function scoreTrend(title = "") {
  const t = title.toLowerCase();
  let score = 0;
  for (const term of GAMING) if (t.includes(term)) score++;
  return score;
}

function pickTopic(trends) {
  if (process.env.FORCE_TOPIC) return { title: process.env.FORCE_TOPIC, traffic: "", news: [] };
  let best = null;
  let bestScore = 0;
  for (const tr of trends) {
    const s = scoreTrend(tr.title);
    if (s > bestScore) {
      bestScore = s;
      best = tr;
    }
  }
  if (best && bestScore > 0) return best;
  if (process.env.FALLBACK_SEEDS) {
    const idx = Math.abs(hash(date)) % SEEDS.length;
    return { title: SEEDS[idx], traffic: "", news: [], seed: true };
  }
  return null;
}

function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return h;
}

function linkCandidateSlugs(allSlugs) {
  const kw = ["free", "games", "steam", "fortnite", "roblox", "warframe", "co-op", "multiplayer",
    "puzzle", "horror", "racing", "rpg", "open-source", "browser", "open-world", "minecraft",
    "gta", "mobile", "pc", "guide", "like"];
  const out = [];
  for (const s of allSlugs) {
    const low = s.toLowerCase();
    if (kw.some((k) => low.includes(k))) out.push(s);
    if (out.length >= 12) break;
  }
  return out;
}

function uniqueSlug(title, taken) {
  let slug = slugify(title);
  if (!taken.has(slug)) return slug;
  const cand = `${slug.slice(0, 85).replace(/-+$/, "")}-${date}`;
  return cand;
}

async function main() {
  mkdirSync(DAILY_DIR, { recursive: true });
  if (existsSync(resolve(DAILY_DIR, `post-${date}.json`))) {
    mergeInto();
    console.log("[run] STATUS=SKIP — already published today");
    return;
  }
  const ctx = getContext();

  // 1. Fetch
  const { trends, fallback } = process.env.FORCE_TOPIC
    ? { trends: [], fallback: false }
    : await fetchTrends(GEO, HL);
  writeFileSync(
    resolve(DAILY_DIR, `raw-${date}.json`),
    JSON.stringify({ date, geo: GEO, hl: HL, fallback, trends }, null, 2) + "\n",
  );

  // 2. Select topic
  const previousTopics = new Set();
  for (const f of readdirSync(DAILY_DIR).filter((f) => /^post-.*\.json$/.test(f))) {
    const prior = JSON.parse(readFileSync(resolve(DAILY_DIR, f), "utf8"));
    if (prior.topic) previousTopics.add(prior.topic.toLowerCase().trim());
  }
  const topic = pickTopic(trends.filter((t) => !previousTopics.has(t.title.toLowerCase().trim())));
  if (topic && previousTopics.has(topic.title.toLowerCase().trim())) {
    console.log("[run] STATUS=SKIP — topic already covered; avoiding a duplicate article");
    return;
  }
  if (topic && fallback) topic.seed = true;
  if (!topic) {
    console.log("[run] STATUS=SKIP — no gaming-relevant trend today and FALLBACK_SEEDS not set");
    return;
  }
  console.log(`[run] topic: "${topic.title}"${topic.seed ? " (seed)" : ""}`);

  // 3. Build prompt context
  const promptCtx = {
    slugs: linkCandidateSlugs([...ctx.existingSlugs]),
    tags: ctx.tags.filter((t) => !t.startsWith("tier-")),
  };

  // 4. Draft (with one self-correction retry)
  let draft;
  try {
    draft = await generatePost(topic, promptCtx);
    draft = await generatePost(topic, promptCtx, [], draft);
  } catch (e) {
    if (e instanceof NoKeyError) {
      if (process.env.REQUIRE_LLM_KEY === "true") throw e;
      const md = [
        `# DRAFT — ${topic.title}`,
        "",
        "> Not published. Set ARENA_API_KEY for the default Arena provider to enable auto-publishing.",
        "",
        `Topic: ${topic.title}`,
        `Geo: ${GEO}  Fallback feed: ${fallback}`,
        "",
        "Candidate internal links:",
        ...promptCtx.slugs.map((s) => `- /blog/${s}`),
        "",
        "Tags available: " + promptCtx.tags.join(", "),
      ].join("\n");
      writeFileSync(resolve(DAILY_DIR, `draft-${date}.md`), md + "\n");
      console.log("[run] STATUS=DRAFT — selected provider key missing; wrote draft markdown instead");
      return;
    }
    throw e;
  }

  // 5. Assemble + validate
  const taken = new Set([...ctx.existingSlugs, ...dailySlugsOnDisk()]);
  const slug = uniqueSlug(draft.title, taken);
  const post = {
    slug,
    title: draft.title,
    excerpt: draft.excerpt,
    contentHtml: draft.contentHtml,
    author: AUTHOR,
    category: CATEGORY,
    featured: false,
    tags: draft.tags.filter((t) => ctx.tags.includes(t)).slice(0, 4),
    sourceId: `gtrends-daily:${date}`,
    publishedAt: nowIso,
    seoTitle: draft.seoTitle,
    seoDescription: draft.seoDescription,
  };

  let errors = validatePost(post, { extraSlugs: taken });
  if (errors.length) {
    // one self-correction attempt
    console.warn(`[run] validation failed (${errors.length}); retrying with feedback`);
    const retry = await generatePost(topic, promptCtx, errors, draft);
    const slug2 = uniqueSlug(retry.title, taken);
    const post2 = { ...post, slug: slug2, ...retry, tags: retry.tags.filter((t) => ctx.tags.includes(t)).slice(0, 4) };
    const errors2 = validatePost(post2, { extraSlugs: taken });
    if (errors2.length) {
      writeFileSync(
        resolve(DAILY_DIR, `rejected-${date}.md`),
        `# REJECTED — ${topic.title}\n\n## Errors\n${errors2.map((e) => `- ${e}`).join("\n")}\n\n## Draft content\n\n${retry.contentHtml}\n`,
      );
      console.error("[run] STATUS=REJECTED —\n" + errors2.map((e) => "  - " + e).join("\n"));
      process.exit(1);
    }
    Object.assign(post, post2);
  }

  post.contentHtml = cleanHtml(post.contentHtml);

  // 6. Persist daily post + merge
  const envelope = {
    date,
    geo: GEO,
    topic: topic.title,
    source: fallback || topic.seed ? "evergreen-seed" : "google-trends",
    records: { posts: [post] },
  };
  writeFileSync(resolve(DAILY_DIR, `post-${date}.json`), JSON.stringify(envelope, null, 2) + "\n");
  mergeInto();

  console.log(`[run] STATUS=PUBLISHED slug=${post.slug} words=${wordCount(post.contentHtml)} title="${post.title}"`);
}

function dailySlugsOnDisk() {
  const out = new Set();
  if (!existsSync(DAILY_DIR)) return out;
  for (const f of readdirSync(DAILY_DIR).filter((f) => f.startsWith("post-") && f.endsWith(".json"))) {
    try {
      const env = JSON.parse(readFileSync(resolve(DAILY_DIR, f), "utf8"));
      for (const p of env.records?.posts ?? []) out.add(p.slug);
    } catch { /* ignore */ }
  }
  return out;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
