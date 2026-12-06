// ─────────────────────────────────────────────────────────────────────────────
// fetch-trends.mjs — pull today's Google Trends "trending searches" for a geo.
//
// Uses the public daily RSS feed (no API key, no paid plan). Writes a raw JSON
// snapshot to data/trends-daily/raw-YYYY-MM-DD.json. On any failure it writes
// the same file with `fallback: true` and a small evergreen seed list so the
// pipeline can still produce a post instead of crashing.
//
//   GEO=US HL=en-US node scripts/trends-daily/fetch-trends.mjs
// ─────────────────────────────────────────────────────────────────────────────

import { writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { REPO_ROOT } from "./lib.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = resolve(REPO_ROOT, "data/trends-daily");

const GEO = (process.env.GEO || "US").toUpperCase();
const HL = process.env.HL || "en-US";
const date = new Date().toISOString().slice(0, 10);

// Curated evergreen free-games angles, used only when the live feed is down.
// These are deliberately broad so they stay relevant; the writer still frames
// them around "is it free / how to play it free / official source".
const SEEDS = [
  "free co-op games to play with friends",
  "best free open-world games",
  "free games for low-end PCs",
  "free roguelike games worth playing",
  "free puzzle games for brain training",
  "free racing games to play now",
  "free horror games to scare yourself with",
  "free fighting games to learn combos",
];

export function parseRss(xml) {
  const items = [];
  const itemRe = /<item>([\s\S]*?)<\/item>/g;
  let m;
  while ((m = itemRe.exec(xml))) {
    const block = m[1];
    const title = (block.match(/<title>([\s\S]*?)<\/title>/) || [])[1]?.trim() || "";
    const traffic = (block.match(/<ht:approx_traffic>([\s\S]*?)<\/ht:approx_traffic>/) || [])[1]?.trim() || "";
    const news = [];
    const newsRe = /<ht:news_item>([\s\S]*?)<\/ht:news_item>/g;
    let n;
    while ((n = newsRe.exec(block))) {
      const nb = n[1];
      news.push({
        title: (nb.match(/<ht:news_item_title>([\s\S]*?)<\/ht:news_item_title>/) || [])[1]?.trim() || "",
        url: (nb.match(/<ht:news_item_url>([\s\S]*?)<\/ht:news_item_url>/) || [])[1]?.trim() || "",
        source: (nb.match(/<ht:news_item_source>([\s\S]*?)<\/ht:news_item_source>/) || [])[1]?.trim() || "",
      });
    }
    if (title) items.push({ title, traffic, news });
  }
  return items;
}

export async function fetchTrends(geo = GEO, hl = HL) {
  const url = `https://trends.google.com/trending/rss?geo=${encodeURIComponent(geo)}&hl=${encodeURIComponent(hl)}`;
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { "User-Agent": "Mozilla/5.0 (compatible; FreeGameplayTrends/1.0)" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const trends = parseRss(xml);
    if (!trends.length) throw new Error("empty feed");
    return { trends, fallback: false };
  } catch (e) {
    const trends = SEEDS.map((s) => ({ title: s, traffic: "", news: [] }));
    console.warn(`[fetch-trends] live feed failed (${e.message}); using ${trends.length} seed topics`);
    return { trends, fallback: true };
  } finally {
    clearTimeout(t);
  }
}

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const { trends, fallback } = await fetchTrends();
  console.log(`[fetch-trends] got ${trends.length} trends for ${GEO} (fallback=${fallback})`);
  const out = { date, geo: GEO, hl: HL, fallback, trends };
  const file = resolve(OUT_DIR, `raw-${date}.json`);
  writeFileSync(file, JSON.stringify(out, null, 2) + "\n");
  console.log(`[fetch-trends] wrote ${file}`);
}

if (process.argv[1] && import.meta.url === new URL(`file://${resolve(process.argv[1])}`).href) main().catch((e) => {
  console.error(e);
  process.exit(1);
});
