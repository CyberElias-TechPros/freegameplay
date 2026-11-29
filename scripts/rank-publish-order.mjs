#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// Publish-first ranking for the 500-post library.
// Scores every post on evidence of publish-readiness (not popularity):
//   +50/35/15/5   tier 1 / 2 / 3 / 4
//   +40           hand-authored evergreen guide (SPECIAL_CONTENT — hand-written,
//                 not template-assembled)
//   +30           carries a verified "Status note" (volatile facts checked 2026-11)
//   +12/10/10/8/6/6/4/3  category bonus: roundups, guides, free-this-week,
//                 seasonal, game-guides, open-source, alternatives, browser-games
//   +0..15        length bonus (words between 600 and 1500 scale up)
//   +5            evidence field is not "Not yet validated" (researched topic)
//   -20/-12/-6    closest sibling 8-gram Jaccard >0.65 / >0.60 / >0.55
// Emits data/content-500/publish-first.json + publish-first.csv with four
// phases (1: weeks 1-5 · 2: weeks 6-15 · 3: weeks 16-30 · 4: weeks 31-50).
// Deterministic; safe to re-run. Usage: node scripts/rank-publish-order.mjs
// ─────────────────────────────────────────────────────────────────────────────
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SPECIAL_CONTENT } from "./content-500/templates.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const plan = JSON.parse(fs.readFileSync(path.join(ROOT, "data/content-500/plan.json"), "utf8"));
const posts = JSON.parse(fs.readFileSync(path.join(ROOT, "data/content-500/posts.json"), "utf8")).records.posts;
const byRank = new Map(posts.map((p) => [Number(p.sourceId.split(":")[1]), p]));

// ── similarity (8-gram Jaccard, closest sibling) ──
function tokens(html) { return html.replace(/<[^>]+>/g, " ").toLowerCase().split(/\s+/).filter(Boolean); }
function shingles(ws, n = 8) {
  const s = new Set();
  for (let i = 0; i + n <= ws.length; i++) s.add(ws.slice(i, i + n).join(" "));
  return s;
}
const S = posts.map((p) => shingles(tokens(p.contentHtml)));
function closestSibling(i) {
  let best = 0;
  for (let j = 0; j < S.length; j++) {
    if (i === j) continue;
    const a = S[i].size <= S[j].size ? S[i] : S[j];
    const b = S[i].size <= S[j].size ? S[j] : S[i];
    let inter = 0;
    for (const g of a) if (b.has(g)) inter++;
    if (!inter) continue;
    const sim = inter / (a.size + b.size - inter);
    if (sim > best) best = sim;
  }
  return best;
}
process.stderr.write("computing similarity…\n");

const CATEGORY_BONUS = { roundups: 12, guides: 10, "free-this-week": 10, seasonal: 8, "game-guides": 6, "open-source": 6, alternatives: 4, "browser-games": 3 };
const TIER_SCORE = { 1: 50, 2: 35, 3: 15, 4: 5 };
const VERIFIED_NOTE_RANKS = new Set([30, 31, 33, 34, 35, 36, 37, 38, 217, 275, 283, 288, 289]); // ranks whose game-db entries carry a verified status note
const HAND_AUTHORED = new Set(Object.keys(SPECIAL_CONTENT).map(Number));

const scored = plan.map((row) => {
  const post = byRank.get(row.rank);
  const reasons = [];
  let score = TIER_SCORE[row.tier] ?? 5;
  reasons.push(`tier-${row.tier} +${TIER_SCORE[row.tier] ?? 5}`);
  if (HAND_AUTHORED.has(row.rank)) { score += 40; reasons.push("hand-authored guide +40"); }
  if (VERIFIED_NOTE_RANKS.has(row.rank)) { score += 30; reasons.push("verified 2026 facts (status note) +30"); }
  const cb = CATEGORY_BONUS[row.categorySlug] ?? 0;
  score += cb; reasons.push(`category:${row.categorySlug} +${cb}`);
  const lenBonus = Math.max(0, Math.min(15, Math.round(((row.words - 600) / 900) * 15)));
  score += lenBonus; reasons.push(`length ${row.words}w +${lenBonus}`);
  if (!/not yet validated/i.test(row.evidence ?? "")) { score += 5; reasons.push("researched topic +5"); }
  const i = posts.indexOf(post);
  const sib = closestSibling(i);
  const pen = sib > 0.65 ? -20 : sib > 0.60 ? -12 : sib > 0.55 ? -6 : 0;
  score += pen; reasons.push(`similarity ${sib.toFixed(2)} ${pen}`);
  return {
    rank: row.rank, slug: row.slug, title: row.title, tier: row.tier,
    category: row.categorySlug, words: row.words, publishedAt: row.publishedAt,
    score, siblingSimilarity: Number(sib.toFixed(3)), reasons,
  };
});
scored.sort((a, b) => b.score - a.score || a.rank - b.rank);
scored.forEach((s, i) => { s.overall = i + 1; });

const PHASES = [
  { phase: 1, weeks: "1-5", count: 50, label: "Publish first — flagship posts (weeks 1-5)" },
  { phase: 2, weeks: "6-15", count: 100, label: "Second wave — strong supporting posts (weeks 6-15)" },
  { phase: 3, weeks: "16-30", count: 150, label: "Third wave — long-tail library (weeks 16-30)" },
  { phase: 4, weeks: "31-50", count: 200, label: "Final wave — remainder, publish selectively (weeks 31-50)" },
];
let idx = 0;
for (const ph of PHASES) {
  for (let k = 0; k < ph.count && idx < scored.length; k++, idx++) {
    scored[idx].phase = ph.phase;
    scored[idx].phaseLabel = ph.label;
  }
}

// ── Phase-split import envelopes (Option B from docs/content-500-publish-order.md) ──
// Envelope shape intentionally identical to posts.json — the importer cannot
// tell the difference. Posts keep their original publishedAt (all in the past,
// so importing a phase activates it immediately) and are ordered by
// publish-first position. Reassign publishedAt yourself if you want them
// to drip out on the 10/week cadence instead.
const original = JSON.parse(fs.readFileSync(path.join(ROOT, "data/content-500/posts.json"), "utf8"));
const envelopePosts = original.records.posts;
const postBySlug = new Map(envelopePosts.map((p) => [p.slug, p]));
const phasesDir = path.join(ROOT, "data/content-500/phases");
fs.mkdirSync(phasesDir, { recursive: true });
const phaseManifest = [];
for (const ph of PHASES) {
  const members = scored.filter((s) => s.phase === ph.phase);
  const phasePosts = members
    .map((s) => postBySlug.get(s.slug))
    .filter(Boolean);
  if (phasePosts.length !== members.length) {
    console.error(`phase ${ph.phase}: ${members.length - phasePosts.length} post(s) failed slug lookup`);
    process.exit(1);
  }
  const envelope = {
    sourceLabel: "content-plan-500",
    kind: "seed",
    records: {
      categories: original.records.categories,
      tags: original.records.tags,
      authors: original.records.authors,
      posts: phasePosts,
    },
  };
  fs.writeFileSync(path.join(phasesDir, `phase-${ph.phase}.json`), JSON.stringify(envelope) + "\n");
  phaseManifest.push({
    phase: ph.phase,
    weeks: ph.weeks,
    label: ph.label,
    count: phasePosts.length,
    overallFrom: members[0]?.overall,
    overallTo: members[members.length - 1]?.overall,
    sourceIds: phasePosts.map((p) => p.sourceId),
  });
}
fs.writeFileSync(path.join(phasesDir, "manifest.json"), JSON.stringify({ generated: new Date().toISOString().slice(0, 10), phases: phaseManifest }, null, 2) + "\n");

const OUT_JSON = path.join(ROOT, "data/content-500/publish-first.json");
const OUT_CSV = path.join(ROOT, "data/content-500/publish-first.csv");
fs.writeFileSync(OUT_JSON, JSON.stringify({ generated: "2026-11-28", phases: PHASES, posts: scored }, null, 2) + "\n");

const csvCell = (v) => { const s = String(v ?? ""); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const header = "overall,phase,phase_weeks,rank,score,sibling_similarity,slug,title,tier,category,words,reasons";
const rows = scored.map((s) => [s.overall, s.phase, PHASES[s.phase - 1].weeks, s.rank, s.score, s.siblingSimilarity, s.slug, s.title, s.tier, s.category, s.words, s.reasons.join("; ")].map(csvCell).join(","));
fs.writeFileSync(OUT_CSV, [header, ...rows].join("\n") + "\n");

console.log(`Ranked 500 posts → phases: ${PHASES.map((p) => `P${p.phase}=${p.count}`).join(" ")}`);
console.log("Top 15 to publish first:");
for (const s of scored.slice(0, 15)) console.log(`  ${String(s.overall).padStart(3)}  score ${s.score}  ${s.slug}`);
