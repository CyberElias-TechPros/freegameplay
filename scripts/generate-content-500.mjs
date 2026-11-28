#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// FreeGameplay 500-post library generator.
// Reads scripts/content-500/plan-data.mjs + game-db.mjs + templates.mjs and
// writes import-ready drafts to data/content-500/:
//   posts.json   — POST /api/admin/import envelope (publishedAt scheduled across the year)
//   + copies     — apps/web/src/generated/posts.json (imported at build by the frontend,
//                  the 500 posts render as static pages with no backend) and
//                  apps/web/public/search-index.json (slim client search index)
//   plan.json    — structured plan with slugs/titles for review
//   manifest.csv — rank, slug, title, tier, week, words, status
//   preview.html — browsable index of all 500 drafts
// Usage: node scripts/generate-content-500.mjs [--validate]
// ─────────────────────────────────────────────────────────────────────────────
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parsePlan } from "./content-500/plan-data.mjs";
import { GAME_DB, GAME_BY_NAME } from "./content-500/game-db.mjs";
import { tipsFor, faqsFor, themeFor, progressionFor, monetizationCheck, modelMistakesFor, genericFaqsFor, SPECIAL_CONTENT, SPECIAL_EXTRA, SAFETY_FOOTER, OFFICIAL_ROUTE_NOTE } from "./content-500/templates.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "data", "content-500");

// ── Helpers (mirror packages/shared/src/slugs.ts) ──
function slugify(input) {
  return input.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "").slice(0, 96) || "untitled";
}
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function aAn(word) { return /^[aeiou]/i.test(word) ? "an" : "a"; }
function cleanTopic(t) {
  // Strip markdown links like [itch.io](http://itch.io) → itch.io
  return t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\s+/g, " ").trim();
}
function wordCount(html) { return html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length; }
function readingMinutes(html) { return Math.max(1, Math.round(wordCount(html) / 200)); }

// ── Categories ──
const CATEGORIES = [
  { slug: "roundups", name: "Roundups", description: "Curated lists of the best free games, each with its official route.", sortOrder: 1 },
  { slug: "alternatives", name: "Alternatives", description: "The best free games like the paid games you love.", sortOrder: 2 },
  { slug: "game-guides", name: "Is It Free? Game Guides", description: "Is it really free? What you get, what costs, and how to start.", sortOrder: 3 },
  { slug: "browser-games", name: "Browser Games", description: "How to play free in your browser, with tips and similar games.", sortOrder: 4 },
  { slug: "open-source", name: "Open Source & Freeware", description: "Free and open-source games from their official sources.", sortOrder: 5 },
  { slug: "guides", name: "Guides & Explainers", description: "How free games work, how to stay safe, and how to never miss a giveaway.", sortOrder: 6 },
  { slug: "seasonal", name: "Seasonal", description: "Holiday, new-year and gift-test picks.", sortOrder: 7 },
  { slug: "free-this-week", name: "Free This Week", description: "Weekly and monthly free games, giveaways and promos.", sortOrder: 8 },
];

function categoryFor(row) {
  if (row.kind === "Game") {
    if (row.access === "Browser / free") return "browser-games";
    if (row.access.startsWith("Open source")) return "open-source";
    return "game-guides";
  }
  switch (row.category) {
    case "Roundup": return "roundups";
    case "Alternatives": return "alternatives";
    case "Weekly Series": case "Monthly Series": return "free-this-week";
    case "Guide": case "Safety Guide": case "Explainer": return "guides";
    case "Seasonal": return "seasonal";
    default: return "guides";
  }
}

// ── Titles / SEO / excerpts ──
function gameEntry(row) {
  // Plan topics for games are the game name (sometimes with suffixes).
  // Look up by exact topic, then by stripping parenthetical suffixes.
  if (GAME_BY_NAME.has(row.topic)) return GAME_BY_NAME.get(row.topic);
  const stripped = row.topic.replace(/\s*\([^)]*\)\s*$/, "").trim();
  if (GAME_BY_NAME.has(stripped)) return GAME_BY_NAME.get(stripped);
  // Special cases
  if (row.topic.startsWith("Lego Fortnite Odyssey")) return GAME_BY_NAME.get("Lego Fortnite Odyssey (see Fortnite)");
  if (row.topic.startsWith("Counter-Strike: Global Offensive")) return GAME_BY_NAME.get("Counter-Strike: Global Offensive (legacy)");
  if (row.topic.startsWith("Gran Turismo Sport")) return GAME_BY_NAME.get("Gran Turismo Sport (legacy)");
  if (row.topic.startsWith("XDefiant")) return GAME_BY_NAME.get("XDefiant (legacy)");
  if (row.topic.startsWith("Gundam Evolution")) return GAME_BY_NAME.get("Gundam Evolution (legacy)");
  if (row.topic.startsWith("Final Fantasy XIV")) return GAME_BY_NAME.get("Final Fantasy XIV (free trial)");
  if (row.topic.startsWith("The Sims 4")) return GAME_BY_NAME.get("The Sims 4 (free base game)");
  if (row.topic.startsWith("Trackmania")) return GAME_BY_NAME.get("Trackmania (free starter)");
  if (row.topic.startsWith("Among Us (mobile)")) return GAME_BY_NAME.get("Among Us (mobile)");
  if (row.topic.startsWith("Last Epoch")) return GAME_BY_NAME.get("Last Epoch (demo/free trial)");
  if (row.topic.startsWith("Grim Dawn")) return GAME_BY_NAME.get("Grim Dawn (demo)");
  if (row.topic.startsWith("Deltarune")) return GAME_BY_NAME.get("Deltarune Chapter 1 (free demo)");
  if (row.topic.startsWith("GeoGuessr")) return GAME_BY_NAME.get("GeoGuessr (free tier)");
  if (row.topic.startsWith("Town of Salem")) return GAME_BY_NAME.get("Town of Salem (free)");
  if (row.topic.startsWith("Surviv.io")) return GAME_BY_NAME.get("Surviv.io style games");
  if (row.topic.startsWith("Wordle alternatives")) return GAME_BY_NAME.get("Wordle alternatives (Quordle, Octordle, Worldle)");
  if (row.topic.startsWith("Chess (free")) return GAME_BY_NAME.get("Chess (free online)");
  if (row.topic.startsWith("Tetris (free")) return GAME_BY_NAME.get("Tetris (free browser versions)");
  if (row.topic.startsWith("Pac-Man (free")) return GAME_BY_NAME.get("Pac-Man (free browser versions)");
  if (row.topic.startsWith("Flappy Bird")) return GAME_BY_NAME.get("Flappy Bird clones");
  if (row.topic.startsWith("Crazygames")) return GAME_BY_NAME.get("Crazygames top games");
  if (row.topic.startsWith("Poki")) return GAME_BY_NAME.get("Poki top games");
  if (row.topic.startsWith("Genshin-like")) return GAME_BY_NAME.get("Genshin-like: Tarisland");
  if (row.topic.startsWith("Steam Next Fest")) return GAME_BY_NAME.get("Steam Next Fest demos guide");
  if (row.topic.startsWith("itch.io top")) return GAME_BY_NAME.get("itch.io top free games");
  if (row.topic.startsWith("Luanti")) return GAME_BY_NAME.get("Luanti (Minetest)");
  if (row.topic.startsWith("Sid Meier")) return GAME_BY_NAME.get("Sid Meier's Civilization VI mobile");
  return null;
}

function titleFor(row, entry) {
  if (row.kind !== "Game") return cleanTopic(row.topic);
  const name = entry ? entry.n : cleanTopic(row.topic);
  const model = entry ? entry.m : (row.access === "Browser / free" ? "browser" : row.access.startsWith("Open source") ? "oss" : row.access === "Free-to-play" ? "f2p" : "paid");
  if (model === "f2p") return `Is ${name} Free? What You Get, What Costs, and How to Start`;
  if (model === "paid") return `Is ${name} Free? Demos, Trials, Free Weekends, and Free Alternatives`;
  if (model === "browser") return `How to Play ${name} Free in Your Browser: Tips and Similar Games`;
  if (model === "oss" || model === "demo") return `${name}: What It Is, How to Get It Free, and Beginner Tips`;
  return cleanTopic(row.topic);
}

function seoTitleFor(row, entry, title) {
  if (row.kind !== "Game") return title.length <= 60 ? title : title.slice(0, 57) + "...";
  const name = entry ? entry.n : cleanTopic(row.topic);
  const model = entry ? entry.m : "paid";
  if (model === "f2p") return `Is ${name} Free? (2026 Guide)`.slice(0, 60);
  if (model === "paid") return `Is ${name} Free? Demos & Free Alternatives`.slice(0, 60);
  if (model === "browser") return `How to Play ${name} Free in Your Browser`.slice(0, 60);
  return `${name} Free: Official Source & Tips`.slice(0, 60);
}

function seoDescFor(row, entry, title) {
  if (row.kind !== "Game") {
    const t = cleanTopic(row.topic);
    return `${t} — curated picks with official routes only. No fake download sites, no fluff. FreeGameplay.`.slice(0, 155);
  }
  const name = entry ? entry.n : cleanTopic(row.topic);
  const model = entry ? entry.m : "paid";
  if (model === "f2p") return `Is ${name} really free? What you get, what costs, and how to start from the official source. Beginner tips inside.`.slice(0, 155);
  if (model === "paid") return `Is ${name} free? Legit demos, trials, free weekends and the best free alternatives — from the official source only.`.slice(0, 155);
  if (model === "browser") return `How to play ${name} free in your browser — official site, controls, tips and similar free games. No download needed.`.slice(0, 155);
  return `${name}: what it is, how to get it free from the official source, and beginner tips. Open source, free forever.`.slice(0, 155);
}

function excerptFor(row, entry, title) {
  if (row.kind !== "Game") {
    const t = cleanTopic(row.topic);
    const map = {
      "Roundup": `${t} — our curated picks, each free from its official source. How we chose them, how to pick yours, and what to avoid.`,
      "Alternatives": `${t} — free games that capture what you love, each with its official route. Which to start with and why.`,
      "Weekly Series": `${t} — how it works, how to claim, and how to never miss it again.`,
      "Monthly Series": `${t} — how it works, how to claim, and how to never miss a month again.`,
      "Guide": `${t} — a practical guide from FreeGameplay. Official routes only, no fluff.`,
      "Safety Guide": `${t} — how to spot scams and get every game safely from its official source.`,
      "Explainer": `${t} — what it actually means, in plain English, with examples.`,
      "Seasonal": `${t} — seasonal picks, each free from its official source.`,
    };
    return (map[row.category] ?? `${t} — from FreeGameplay. Official routes only.`).slice(0, 160);
  }
  const name = entry ? entry.n : cleanTopic(row.topic);
  const model = entry ? entry.m : "paid";
  if (model === "f2p") return `Is ${name} really free? What you get, what costs, and how to start from the official source — with beginner tips.`.slice(0, 160);
  if (model === "paid") return `Is ${name} free? Legit demos, trials, free weekends and the best free alternatives. Official routes only.`.slice(0, 160);
  if (model === "browser") return `How to play ${name} free in your browser — official site, controls, tips and similar free games. No download.`.slice(0, 160);
  return `${name}: what it is, how to get it free from the official source, and beginner tips. Free forever.`.slice(0, 160);
}

function tagsFor(row, entry) {
  const tags = new Set();
  tags.add(`tier-${row.tier}`);
  if (row.kind === "Game" && entry) {
    if (entry.m === "f2p") tags.add("free-to-play");
    if (entry.m === "paid") tags.add("paid-angle");
    if (entry.m === "browser") tags.add("browser-games");
    if (entry.m === "oss" || entry.m === "demo") tags.add("open-source");
    for (const t of entry.tags) tags.add(t);
  } else {
    tags.add("free-to-play");
    const t = cleanTopic(row.topic).toLowerCase();
    if (t.includes("browser")) tags.add("browser-games");
    if (t.includes("open-source") || t.includes("open source")) tags.add("open-source");
    if (t.includes("steam")) tags.add("steam");
    if (t.includes("epic")) tags.add("epic-games");
    if (t.includes("linux")) tags.add("linux");
    if (t.includes("mac")) tags.add("mac");
    if (t.includes("android")) tags.add("android");
    if (t.includes("iphone") || t.includes("ipad")) tags.add("ios");
    if (t.includes("ps5")) tags.add("ps5");
    if (t.includes("xbox")) tags.add("xbox");
    if (t.includes("switch")) tags.add("switch");
    if (t.includes("mobile")) tags.add("mobile");
    if (t.includes("vr")) tags.add("vr");
    if (t.includes("fps")) tags.add("fps");
    if (t.includes("rpg")) tags.add("rpg");
    if (t.includes("moba")) tags.add("moba");
    if (t.includes("battle royale")) tags.add("battle-royale");
    if (t.includes("mmorpg")) tags.add("mmorpg");
    if (t.includes("racing")) tags.add("racing");
    if (t.includes("horror")) tags.add("horror");
    if (t.includes("puzzle")) tags.add("puzzle");
    if (t.includes("strategy")) tags.add("strategy");
    if (t.includes("simulation")) tags.add("simulation");
    if (t.includes("survival")) tags.add("survival");
    if (t.includes("sandbox")) tags.add("sandbox");
    if (t.includes("card")) tags.add("card");
    if (t.includes("fighting")) tags.add("fighting");
    if (t.includes("sports")) tags.add("sports");
    if (t.includes("co-op")) tags.add("co-op");
    if (t.includes("multiplayer")) tags.add("multiplayer");
    if (t.includes("roguelike")) tags.add("roguelike");
    if (t.includes("platformer")) tags.add("platformer");
    if (t.includes("farming")) tags.add("farming");
    if (t.includes("fishing")) tags.add("fishing");
    if (t.includes("word")) tags.add("word");
    if (t.includes("idle")) tags.add("idle");
    if (t.includes("arcade")) tags.add("arcade");
    if (t.includes("party")) tags.add("party");
    if (t.includes("rhythm")) tags.add("rhythm");
    if (t.includes("visual novel")) tags.add("visual-novel");
    if (t.includes("tower defense")) tags.add("tower-defense");
    if (t.includes("city builder")) tags.add("simulation");
    if (t.includes("open-world")) tags.add("open-world");
    if (t.includes("hero shooter")) tags.add("hero-shooter");
    if (t.includes("extraction")) tags.add("extraction");
    if (t.includes("auto battler")) tags.add("auto-battler");
    if (t.includes("metroidvania")) tags.add("metroidvania");
    if (t.includes("tactics")) tags.add("tactics");
    if (t.includes("cozy")) tags.add("simulation");
    if (t.includes("story")) tags.add("rpg");
    if (t.includes("zombie")) tags.add("survival");
    if (t.includes("anime")) tags.add("rpg");
    if (t.includes("pixel")) tags.add("roguelike");
    if (t.includes("space")) tags.add("pc");
    if (t.includes("medieval")) tags.add("rpg");
    if (t.includes("crafting")) tags.add("survival");
    if (t.includes("turn-based")) tags.add("strategy");
    if (t.includes("kids")) tags.add("kids");
    if (t.includes("offline")) tags.add("offline");
    if (t.includes("low-end")) tags.add("low-spec");
    if (t.includes("1gb")) tags.add("small");
    if (t.includes("steam deck")) tags.add("deck");
    if (t.includes("slow internet")) tags.add("offline");
  }
  return [...tags].sort();
}

function authorFor(row) {
  return row.kind === "Game" ? "elias" : "freegameplay-team";
}

// ── Roundup pick selection ──
function picksFor(row) {
  const theme = themeFor(cleanTopic(row.topic));
  let names = [];
  if (theme && theme.explicit && theme.explicit.length) {
    names = [...new Set(theme.explicit)];
  } else {
    // Tag-based fallback: free-route games matching theme tags
    const want = theme ? theme.tags : ["pc"];
    const scored = GAME_DB
      .filter((g) => ["f2p", "browser", "oss", "demo"].includes(g.m) || (g.m === "paid" && /free (version|trial|weekend|route|base game|starter)/i.test(g.free)))
      .map((g) => ({ g, score: want.filter((t) => g.tags.includes(t)).length }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score || a.g.n.localeCompare(b.g.n))
      .map((x) => x.g.n);
    names = [...new Set(scored)].slice(0, 12);
  }
  // Resolve to entries, drop unknown. If explicit list is thin, fill from tag pool.
  let entries = names.map((n) => GAME_BY_NAME.get(n)).filter(Boolean);
  if (entries.length < 10) {
    const want = theme ? theme.tags : ["pc"];
    const have = new Set(entries.map((e) => e.n));
    const fill = GAME_DB
      .filter((g) => !have.has(g.n))
      .filter((g) => ["f2p", "browser", "oss", "demo"].includes(g.m) || (g.m === "paid" && /free (version|trial|weekend|route|base game|starter)/i.test(g.free)))
      .map((g) => ({ g, score: want.filter((x) => g.tags.includes(x)).length }))
      // No score filter on fill: a roundup needs 10 picks even for niche genres.
      // Genre match still ranks first via the sort below.
      .sort((a, b) => b.score - a.score || a.g.n.localeCompare(b.g.n))
      .map((x) => x.g);
    entries = [...entries, ...fill].slice(0, 12);
  }
  return entries.slice(0, 12);
}

// ── Body templates ──
function progressionHtml(model, name) {
  const steps = progressionFor(model).map(([h, d]) => `<h3>${esc(h)}</h3><p>${esc(d)}</p>`).join("");
  return `<h2>Your progression path in ${esc(name) || model}</h2>${steps}`;
}
function monetizationHtml(model, tags, name) {
  return `<h2>The honest money math</h2><p>${esc(monetizationCheck(model, tags, name))}</p>`;
}
function modelMistakesItems(model) {
  return modelMistakesFor(model).map(([x, d]) => `<li><strong>${esc(x)}.</strong> ${esc(d)}</li>`).join("");
}
function link(url, text) { return `<a href="${esc(url)}">${esc(text)}</a>`; }
function officialLink(entry) { return link(entry.u, `official ${entry.n} page`); }

function faqHtml(faqs) {
  return "<h2>Frequently asked questions</h2>" + faqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("");
}

function altsHtml(entry, relatedPosts) {
  const alts = (entry.alts ?? []).map((n) => GAME_BY_NAME.get(n)).filter(Boolean).slice(0, 4);
  if (!alts.length) return "";
  const items = alts.map((a) => `<li><strong>${esc(a.n)}</strong> — ${esc(a.free)} Get it from the ${officialLink(a)}.</li>`).join("");
  return `<h2>Free alternatives</h2><p>If ${esc(entry.n)} is not for you, these free games give you a similar experience:</p><ul>${items}</ul>`;
}

function relatedHtml(relatedPosts) {
  if (!relatedPosts.length) return "";
  const items = relatedPosts.map((r) => `<li>${link(`/blog/${r.slug}`, r.title)}</li>`).join("");
  return `<h2>Keep reading</h2><ul>${items}</ul>`;
}

function f2pBody(row, entry, relatedPosts) {
  const tips = tipsFor(entry.g, row.rank);
  const faqs = faqsFor("f2p", row.rank);
  const tipItems = tips.map(([t, d]) => `<li><strong>${esc(t)}.</strong> ${esc(d)}</li>`).join("");
  const legacy = entry.note ? `<p><strong>Status note:</strong> ${esc(entry.note)}</p>` : "";
  return `
<p>${esc(entry.n)} is ${aAn(entry.g)} ${esc(entry.g.toLowerCase())} game by ${esc(entry.dev)} for ${esc(entry.p)}. It is free to play from the official source — no purchase required to start.</p>
<p>This guide answers the question everyone asks first: is ${esc(entry.n)} really free? We explain what you get for free, what costs money, how to start from the official source, and the beginner mistakes to avoid.</p>
<blockquote><p><strong>Quick answer:</strong> Yes, ${esc(entry.n)} is free to play. ${esc(entry.free)}</p></blockquote>
${legacy}
<h2>What ${esc(entry.n)} is</h2>
<p>${esc(entry.n)} is ${aAn(entry.g)} ${esc(entry.g.toLowerCase())} game developed by ${esc(entry.dev)}. It runs on ${esc(entry.p)}. ${esc(entry.free)}</p>
<h2>What is free</h2>
<p>${esc(entry.free)}</p>
<h2>What costs money</h2>
<p>${esc(entry.paid)}</p>
<table><thead><tr><th scope="col">Free</th><th scope="col">Paid (optional)</th></tr></thead><tbody><tr><td>The full game to start and play</td><td>Cosmetics, passes and convenience</td></tr><tr><td>Multiplayer with friends</td><td>Battle passes and premium currency</td></tr><tr><td>All core content and modes</td><td>Nothing that wins matches</td></tr></tbody></table>
${monetizationHtml("f2p", entry.tags, entry.n)}
<h2>How to start from the official source</h2>
<ol><li>Go to the ${officialLink(entry)}.</li><li>Create a free account if asked. The account is free.</li><li>Install the official client or open the game in your browser.</li><li>Play the tutorial or opening missions before jumping into ranked or multiplayer.</li><li>Invite friends from inside the game. Multiplayer is free for everyone.</li></ol>
${OFFICIAL_ROUTE_NOTE}
<h2>What to expect in your first hour</h2>
<p>Your first hour in ${esc(entry.n)} is about learning, not winning. Play the tutorial, learn the controls, and try one mode or one area properly. Do not judge the game by its opening minutes — judge it by whether you want to play again tomorrow. If you do, you have found your game.</p>
<p>Set your settings before you play: sensitivity, graphics, and audio. A few minutes of setup saves hours of frustration. Lower graphics if your device struggles — the game is still fun on lower settings.</p>
<h2>Who ${esc(entry.n)} is for</h2>
<p>${esc(entry.n)} is for players who like ${esc(entry.g.toLowerCase())} games and want a free game they can play for a long time. If you enjoy ${esc(entry.g.toLowerCase())} and you want to play free, start here. If you prefer single-player story games with no multiplayer, look at the free alternatives below instead.</p>
<h2>Platforms and performance</h2>
<p>${esc(entry.n)} runs on ${esc(entry.p)}. Check the official page for system requirements before you install. If your device is below the minimum, try the lowest graphics settings first — most free games run well on older hardware.</p>
${progressionHtml("f2p", entry.n)}
<h2>Beginner tips</h2>
<ul>${tipItems}</ul>
<h2>Common mistakes to avoid</h2>
<ul><li><strong>Spending on day one.</strong> Play free for a week before you consider any purchase. Most players never need to spend.</li><li><strong>Ignoring the tutorial.</strong> The tutorial teaches the systems that matter. Finish it before you judge the game.</li><li><strong>Using unofficial sites.</strong> Never get ${esc(entry.n)} from a download site. Always use the official source.</li>${modelMistakesItems("f2p")}</ul>
${altsHtml(entry, relatedPosts)}
${faqHtml(faqs)}
<h2>Verdict</h2>
<p>${esc(entry.n)} is free to play from the official source, and it is worth trying. Start free, play the tutorial, and decide later whether any optional purchase is worth it. For most players, it never is.</p>
<h2>Final checklist</h2>
<ol><li>Get it from the official source only.</li><li>Play the tutorial before you judge the game.</li><li>Play free for a week before you consider any purchase.</li><li>Invite friends — multiplayer is free for everyone.</li></ol>
${relatedHtml(relatedPosts)}
${SAFETY_FOOTER}`;
}

function paidBody(row, entry, relatedPosts) {
  const tips = tipsFor(entry.g, row.rank);
  const faqs = faqsFor("paid", row.rank);
  const tipItems = tips.slice(0, 4).map(([t, d]) => `<li><strong>${esc(t)}.</strong> ${esc(d)}</li>`).join("");
  const legacy = entry.note ? `<p><strong>Status note:</strong> ${esc(entry.note)}</p>` : "";
  return `
<p>${esc(entry.n)} is ${aAn(entry.g)} ${esc(entry.g.toLowerCase())} game by ${esc(entry.dev)} for ${esc(entry.p)}. People search for it with the word free constantly — so let us answer honestly.</p>
<p>This guide explains whether ${esc(entry.n)} is free, what legitimate free routes exist (demos, trials, free weekends), and the best free alternatives if you do not want to pay.</p>
<blockquote><p><strong>Quick answer:</strong> No, ${esc(entry.n)} is not free. ${esc(entry.free)}</p></blockquote>
${legacy}
<h2>What ${esc(entry.n)} is</h2>
<p>${esc(entry.n)} is ${aAn(entry.g)} ${esc(entry.g.toLowerCase())} game developed by ${esc(entry.dev)}. It runs on ${esc(entry.p)}. ${esc(entry.free)}</p>
<h2>Legitimate free routes</h2>
<p>${esc(entry.free)}</p>
<ul><li><strong>Demo or trial:</strong> Check the official store page. If a demo or trial is available, it will be listed there.</li><li><strong>Free weekend:</strong> Publishers often run free weekends. Check the official page for current dates.</li><li><strong>Subscription:</strong> Game Pass, PlayStation Plus and similar services sometimes include the game. Check your subscription library.</li><li><strong>Free sibling game:</strong> Some paid games have a free companion (a free mode, a free mobile version, or a free base game). Check the official page.</li><li><strong>Free base game editions:</strong> A few big paid games have genuinely free base versions (The Sims 4, Star Wars: The Old Republic, Halo Infinite multiplayer). Check whether ${esc(entry.n)} has one.</li></ul>
${monetizationHtml("paid", entry.tags, entry.n)}
<h2>How to buy smart</h2>
<ul><li><strong>Wait for a sale.</strong> Paid games go on sale often. The official store is the place to buy.</li><li><strong>Check editions.</strong> Standard editions are usually enough. Deluxe editions add cosmetics, not gameplay.</li><li><strong>Avoid grey-market keys.</strong> Cheap key sites often sell stolen or region-locked keys. Buy from the official store only.</li><li><strong>Check your subscription first.</strong> You may already have access through Game Pass or PlayStation Plus.</li></ul>
<h2>What to expect if you buy it</h2>
<p>If you buy ${esc(entry.n)}, expect a full ${esc(entry.g.toLowerCase())} game with no paywalls inside. What you pay for is the game itself. There is no subscription and no required purchase after that.</p>
${progressionHtml("paid", entry.n)}
<h2>Before you pay: try these free alternatives</h2>
${altsHtml(entry, relatedPosts)}
<h2>Who ${esc(entry.n)} is for</h2>
<p>${esc(entry.n)} is for players who like ${esc(entry.g.toLowerCase())} games and want the full experience. If you are unsure, try a free route first — a demo, a trial, or a free alternative. If you love it, buy it during a sale.</p>
<h2>Tips if you do buy it</h2>
<ul>${tipItems}</ul>
<h2>Common buying mistakes</h2>
<ul>${modelMistakesItems("paid")}<li><strong>Grey-market keys.</strong> Cheap keys are often stolen or revoked. The official store is the only safe route.</li></ul>
${faqHtml(faqs)}
<h2>Verdict</h2>
<p>${esc(entry.n)} is a paid game, and it is worth the price if you love the genre. But try the free routes first — a demo, a trial, a free weekend, or a free alternative. If you still want it, buy from the official store during a sale.</p>
${relatedHtml(relatedPosts)}
${SAFETY_FOOTER}`;
}

function browserBody(row, entry, relatedPosts) {
  const tips = tipsFor(entry.g, row.rank);
  const faqs = faqsFor("browser", row.rank);
  const tipItems = tips.map(([t, d]) => `<li><strong>${esc(t)}.</strong> ${esc(d)}</li>`).join("");
  const alts = (entry.alts ?? []).map((n) => GAME_BY_NAME.get(n)).filter(Boolean).slice(0, 5);
  const altItems = alts.map((a) => `<li><strong>${esc(a.n)}</strong> — ${esc(a.free)} Play it free at the ${officialLink(a)}.</li>`).join("");
  const legacy = entry.note ? `<p><strong>Status note:</strong> ${esc(entry.note)}</p>` : "";
  return `
<p>${esc(entry.n)} is ${aAn(entry.g)} ${esc(entry.g.toLowerCase())} game you can play free in your browser. No download, no install, no account — just open the official page and play.</p>
<p>This guide explains how to play ${esc(entry.n)} free, how it works, the tips that matter, and similar free browser games.</p>
<blockquote><p><strong>Quick answer:</strong> Yes, ${esc(entry.n)} is free in your browser. ${esc(entry.free)}</p></blockquote>
${legacy}
<h2>What ${esc(entry.n)} is</h2>
<p>${esc(entry.n)} is ${aAn(entry.g)} ${esc(entry.g.toLowerCase())} game. ${esc(entry.free)}</p>
<h2>How to play free in your browser</h2>
<ol><li>Go to the ${officialLink(entry)}.</li><li>Wait for the game to load. No download is needed.</li><li>Read the on-screen instructions and play.</li><li>Bookmark the official page so you always land on the real game.</li></ol>
${OFFICIAL_ROUTE_NOTE}
<h2>What to expect</h2>
<p>${esc(entry.n)} is a short-session game. Play it for a few minutes, a few times a day, and it is perfect. There is no campaign to finish and no grind to endure — just play, enjoy, and come back tomorrow.</p>
<h2>Who it is for</h2>
<p>${esc(entry.n)} is for anyone who wants a free game right now with no download. If you have a few minutes and a browser, you can play it. If you want a deep, long game, look at the similar games below instead.</p>
${monetizationHtml("browser", entry.tags, entry.n)}
${progressionHtml("browser", entry.n)}
<h2>Tips</h2>
<ul>${tipItems}</ul>
<h2>Common mistakes to avoid</h2>
<ul>${modelMistakesItems("browser")}</ul>
<h2>Similar free browser games</h2>
<ul>${altItems}</ul>
${faqHtml(faqs)}
<h2>Verdict</h2>
<p>${esc(entry.n)} is free in your browser from the official source. Open it, play it, and bookmark it. If you want more, try the similar games above — they are all free too.</p>
${relatedHtml(relatedPosts)}
${SAFETY_FOOTER}`;
}

function ossBody(row, entry, relatedPosts) {
  const tips = tipsFor(entry.g, row.rank);
  const faqs = faqsFor("oss", row.rank);
  const tipItems = tips.map(([t, d]) => `<li><strong>${esc(t)}.</strong> ${esc(d)}</li>`).join("");
  const alts = (entry.alts ?? []).map((n) => GAME_BY_NAME.get(n)).filter(Boolean).slice(0, 4);
  const altItems = alts.map((a) => `<li><strong>${esc(a.n)}</strong> — ${esc(a.free)} Get it from the ${officialLink(a)}.</li>`).join("");
  const legacy = entry.note ? `<p><strong>Status note:</strong> ${esc(entry.note)}</p>` : "";
  return `
<p>${esc(entry.n)} is ${aAn(entry.g)} ${esc(entry.g.toLowerCase())} game by ${esc(entry.dev)} for ${esc(entry.p)}. It is free and open source — free forever from its official source.</p>
<p>This guide explains what ${esc(entry.n)} is, why it is free, how to get it from the official source, and the beginner tips that matter.</p>
<blockquote><p><strong>Quick answer:</strong> Yes, ${esc(entry.n)} is free. ${esc(entry.free)}</p></blockquote>
${legacy}
<h2>What ${esc(entry.n)} is</h2>
<p>${esc(entry.n)} is ${aAn(entry.g)} ${esc(entry.g.toLowerCase())} game developed by ${esc(entry.dev)}. It runs on ${esc(entry.p)}. ${esc(entry.free)}</p>
<h2>Why it is free</h2>
<p>Open-source games are made by communities who share their work. The code is public, anyone can inspect it, improve it and share it. That is why it costs nothing and why it stays free forever. You are not getting a trial or a demo — you are getting the full game.</p>
<h2>How to get it from the official source</h2>
<ol><li>Go to the ${officialLink(entry)}.</li><li>Download the build for your system (PC, Mac or Linux).</li><li>Install and play. No account, no payment, no activation.</li><li>Read the quickstart or getting-started page on the official site.</li></ol>
${OFFICIAL_ROUTE_NOTE}
<h2>What to expect</h2>
<p>${esc(entry.n)} is a full game, not a demo. Expect a complete ${esc(entry.g.toLowerCase())} experience with no paywalls, no ads and no account. The first session is about learning the controls and the core loop. Give it an hour before you judge it.</p>
<h2>Who it is for</h2>
<p>${esc(entry.n)} is for players who like ${esc(entry.g.toLowerCase())} games and want a free game they own outright. If you like the idea of a game that is free forever, with no company able to take it away, start here.</p>
${monetizationHtml("oss", entry.tags, entry.n)}
${progressionHtml("oss", entry.n)}
<h2>Beginner tips</h2>
<ul>${tipItems}</ul>
<h2>Common mistakes to avoid</h2>
<ul>${modelMistakesItems("oss")}</ul>
<h2>Similar free games</h2>
<ul>${altItems}</ul>
${faqHtml(faqs)}
<h2>Verdict</h2>
<p>${esc(entry.n)} is free and open source from its official source. Get it there, play it, and consider contributing — code, art, translations and bug reports all help.</p>
${relatedHtml(relatedPosts)}
${SAFETY_FOOTER}`;
}

function roundupBody(row, picks, relatedPosts) {
  const topic = cleanTopic(row.topic);
  const pickHtml = picks.map((p, i) => {
    const bestFor = p.tags.includes("multiplayer") ? "Best for: playing with friends" : p.tags.includes("offline") ? "Best for: offline play" : p.tags.includes("browser") ? "Best for: instant play, no download" : p.tags.includes("mobile") || p.tags.includes("android") || p.tags.includes("ios") ? "Best for: mobile play" : p.tags.includes("pc") ? "Best for: PC play" : "Best for: trying something new";
    const watch = p.m === "paid" ? "Watch out: this one is paid, but it has a free route — check the official page for a demo, trial or free weekend." : p.tags.includes("mobile") ? "Watch out: mobile games push store pop-ups. Play free and ignore them." : "Watch out: play free first. Optional purchases are never required.";
    return `<h3>${i + 1}. ${esc(p.n)}</h3><p>${esc(p.free)}</p><p>${bestFor}. Get it from the ${officialLink(p)}.</p><p>${watch}</p>`;
  }).join("");
  return `
<p>${esc(topic)} — every pick below is free from its official source. No fake download sites, no paywalls, no fluff. Just free games you can play today.</p>
<p>We chose these games because they are genuinely free (not trials in disguise), they work well, and they have a clear official route. Each pick explains why it is free and links to its official source.</p>
<p>Use this list as a shortlist, not a homework assignment. Pick the one that sounds most fun, play it free, and come back for the next. Every game here is free, so there is no risk in trying.</p>
<blockquote><p><strong>How we picked:</strong> Only games with a legitimate free route. Only official sources. Only games we would recommend to a friend.</p></blockquote>
<h2>How we chose these picks</h2>
<ul><li><strong>Free means free.</strong> Every pick is free to play, free in your browser, free and open source, or has a free demo or trial.</li><li><strong>Official routes only.</strong> Every link goes to the publisher's site or a major store. Never to a download site.</li><li><strong>Quality over quantity.</strong> We picked games that are good, not just available.</li></ul>
${pickHtml}
<h2>How to choose yours</h2>
<ul><li><strong>Want instant play?</strong> Pick a browser game. No download, no install.</li><li><strong>Want depth?</strong> Pick a free-to-play or open-source game. Hundreds of hours, free forever.</li><li><strong>Want to play with friends?</strong> Pick a multiplayer game and invite them. Multiplayer is free for everyone.</li><li><strong>Want offline play?</strong> Pick an offline or browser game. No connection needed.</li></ul>
<h2>Traps to avoid</h2>
<ul><li><strong>Fake download sites.</strong> If a site offers a paid game for free, it is a scam. Use the official source.</li><li><strong>Pay-to-win.</strong> Check what the store sells. Fair games sell cosmetics, not power.</li><li><strong>Day-one spending.</strong> Play free for a week before you consider any purchase.</li></ul>
<h2>Frequently asked questions</h2>
<h3>Are these games really free?</h3><p>Yes. Every pick has a legitimate free route from its official source. Optional purchases exist in some, but nothing required to play.</p>
<h3>Do I need to download anything?</h3><p>Browser games need no download. Free-to-play and open-source games install from their official sites. All installs are from official sources only.</p>
<h3>Which should I start with?</h3><p>Start with the first pick that matches your device and mood. If you are unsure, pick a browser game — it is the fastest way to play something free right now.</p>
${genericFaqsFor(row.rank, 4).filter(([q]) => !/really free/i.test(q) && !/download anything/i.test(q)).map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("")}
<h2>Verdict</h2>
<p>${esc(topic)} — pick one, play it free from its official source, and enjoy. Every game above is free. Start with the one that sounds most fun.</p>
${relatedHtml(relatedPosts)}
${SAFETY_FOOTER}`;
}

function alternativesBody(row, picks, relatedPosts) {
  const topic = cleanTopic(row.topic);
  const pickHtml = picks.map((p, i) => {
    const share = p.tags.includes("multiplayer") ? "Shares multiplayer and social play" : p.tags.includes("open-world") ? "Shares exploration and freedom" : p.tags.includes("survival") ? "Shares survival and crafting" : p.tags.includes("fps") ? "Shares fast, skill-based combat" : p.tags.includes("rpg") ? "Shares progression and story" : "Shares the core experience";
    return `<h3>${i + 1}. ${esc(p.n)}</h3><p>${esc(p.free)}</p><p>${share}. What is different: a different style, a different pace, or a different platform — but the same reason to play. Get it from the ${officialLink(p)}.</p>`;
  }).join("");
  return `
<p>${esc(topic)} — free games that capture what you love, each free from its official source. No fake download sites, no paywalls.</p>
<p>We picked free games that share the core experience: the same genre, the same feeling, or the same reason you play. Each pick explains what it shares, what is different, and where to get it officially.</p>
<p>What makes a game great is rarely one thing. It is the loop, the feeling, the reason you keep coming back. The free games below capture those things in different ways. Start with the first one that matches your device and mood.</p>
<blockquote><p><strong>Quick answer:</strong> You do not need to pay to get the experience you want. Start with the first pick that matches your device.</p></blockquote>
<h2>The free alternatives</h2>
${pickHtml}
<h2>Which should you start with?</h2>
<ul><li><strong>Want the closest match?</strong> Start with the first pick. It shares the most with the game you love.</li><li><strong>Want instant play?</strong> Pick a browser game. No download.</li><li><strong>Want depth?</strong> Pick a free-to-play or open-source game. Hundreds of hours, free forever.</li><li><strong>Want to play with friends?</strong> Pick a multiplayer game and invite them.</li></ul>
<h2>Frequently asked questions</h2>
<h3>Are these games really free?</h3><p>Yes. Every pick is free from its official source.</p>
<h3>Do I need to download anything?</h3><p>Browser games need no download. Others install from their official sites only.</p>
<h3>What if I still want the original?</h3><p>Check the official store page for a demo, trial, free weekend or sale. Paid games go on sale often.</p>
${genericFaqsFor(row.rank + 3, 4).filter(([q]) => !/download anything/i.test(q)).map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("")}
<h2>Verdict</h2>
<p>${esc(topic)} — pick one, play it free from its official source, and enjoy. The experience you want is available for free.</p>
${relatedHtml(relatedPosts)}
${SAFETY_FOOTER}`;
}

const QUICK_ANSWERS = {
  3: "Yes — the Epic Games Store gives away full games free every week. Claim on the official store page and they are yours forever.",
  8: "Yes — there are seven legitimate free routes (free-to-play, browser, open source, demos, free weekends, giveaways, free base games). This guide maps them all.",
  9: "Never trust a download-site offer of a paid game for free — but every game is available safely from its official source. Here is how to tell the difference.",
  83: "Steam free weekends are real and publisher-funded. Play the paid game free for the weekend, keep your progress, and buy on sale if you love it.",
  84: "Prime Gaming gives real free games and loot every month with a Prime membership — claim them on gaming.amazon.com linked to your game accounts.",
  85: "GOG gives away DRM-free games several times a year; once added to your library they are yours forever — no DRM, no expiry.",
  87: "Pay-to-win sells power that wins matches; fair games sell cosmetics and convenience. Learn the five questions that expose the difference.",
  88: "Free-to-play, freemium, battle pass, gacha and subscription are different models with different rules — here is how to read them in minutes.",
  89: "Cloud gaming free tiers are real but limited (queues, caps, lower resolution). They shine for trying games — not for competitive play.",
};
function specialBody(row, relatedPosts) {
  const spec = SPECIAL_CONTENT[row.rank];
  if (!spec) return null;
  const quick = QUICK_ANSWERS[row.rank] ? `<blockquote><p><strong>Quick answer:</strong> ${esc(QUICK_ANSWERS[row.rank])}</p></blockquote>` : "";
  const intro = spec.intro.map((p) => `<p>${esc(p)}</p>`).join("");
  const sections = spec.sections.map(([h, html]) => `<h2>${esc(h)}</h2>${html}`).join("");
  const specQs = new Set(spec.faqs.map(([q]) => q.toLowerCase()));
  const merged = [...spec.faqs, ...genericFaqsFor(row.rank, 12).filter(([q]) => !specQs.has(q.toLowerCase()))].slice(0, 8);
  const faqs = merged.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("");
  const extra = (SPECIAL_EXTRA[row.rank] ?? []).map(([h, html]) => `<h2>${esc(h)}</h2>${html}`).join("");
  const checklist = `<h2>The 60-second checklist</h2><ol><li>Use the official source linked in this guide — never a download site.</li><li>Do it the minute you read it: claim the giveaway, start the free tier, install the demo.</li><li>Bookmark this page and the official page so you never hunt for them again.</li><li>Claim first, decide later — deciding is free.</li></ol>`;
  return `${intro}${quick}${sections}${extra}${checklist}<h2>Frequently asked questions</h2>${faqs}${relatedHtml(relatedPosts)}${SAFETY_FOOTER}`;
}

// ── Main ──
const plan = parsePlan();
const drafts = [];
const slugSeen = new Map();
const tagDefs = new Map();

for (const row of plan) {
  const entry = row.kind === "Game" ? gameEntry(row) : null;
  const title = titleFor(row, entry);
  let slug = slugify(title);
  if (slugSeen.has(slug)) {
    slug = slugify(`${title} ${row.rank}`);
  }
  slugSeen.set(slug, row.rank);
  const category = categoryFor(row);
  const tags = tagsFor(row, entry);
  for (const t of tags) {
    if (!tagDefs.has(t)) {
      const name = t.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
      tagDefs.set(t, { slug: t, name });
    }
  }
  drafts.push({
    row, entry, title, slug, category, tags,
    seoTitle: seoTitleFor(row, entry, title),
    seoDescription: seoDescFor(row, entry, title),
    excerpt: excerptFor(row, entry, title),
    author: authorFor(row),
    featured: row.tier === 1,
    sourceId: `content-plan-500:${row.rank}`,
  });
}

// Second pass: related posts (same category, then same tags, then adjacent ranks)
for (const d of drafts) {
  const sameCat = drafts.filter((x) => x.slug !== d.slug && x.category === d.category);
  const sameTag = drafts.filter((x) => x.slug !== d.slug && x.tags.some((t) => d.tags.includes(t)));
  const nearby = drafts.filter((x) => x.slug !== d.slug && Math.abs(x.row.rank - d.row.rank) <= 5);
  const pool = [...sameCat, ...sameTag, ...nearby];
  const seen = new Set();
  const related = [];
  for (const c of pool) {
    if (seen.has(c.slug)) continue;
    seen.add(c.slug);
    related.push(c);
    if (related.length >= 3) break;
  }
  d.related = related;
}

// Third pass: bodies
for (const d of drafts) {
  const relatedPosts = d.related.map((r) => ({ slug: r.slug, title: r.title }));
  let html = "";
  if (d.row.kind === "Game") {
    const entry = d.entry;
    if (!entry) {
      // Fallback: generic game guide (should not happen; validation will flag)
      html = `<p>${esc(cleanTopic(d.row.topic))} — a game covered by FreeGameplay. Get it from its official source only.</p>${SAFETY_FOOTER}`;
    } else if (entry.m === "f2p") html = f2pBody(d.row, entry, relatedPosts);
    else if (entry.m === "paid") html = paidBody(d.row, entry, relatedPosts);
    else if (entry.m === "browser") html = browserBody(d.row, entry, relatedPosts);
    else html = ossBody(d.row, entry, relatedPosts);
  } else if (SPECIAL_CONTENT[d.row.rank]) {
    html = specialBody(d.row, relatedPosts);
  } else if (d.row.category === "Alternatives") {
    html = alternativesBody(d.row, picksFor(d.row), relatedPosts);
  } else if (d.row.category === "Roundup" || d.row.category === "Seasonal") {
    html = roundupBody(d.row, picksFor(d.row), relatedPosts);
  } else {
    // Guide / Explainer / Series without bespoke content: structured 1,000+ word guide
    const topic = cleanTopic(d.row.topic);
    const gfaqs = genericFaqsFor(d.row.rank, 8).map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("");
    html = `
<p>${esc(topic)} — a practical guide from FreeGameplay. Official routes only, no fluff.</p>
<p>This guide explains what you need to know, how to get started, and the mistakes to avoid. Everything here is legal, safe and from an official source. By the end you will know exactly what to do, how long it takes, and what to watch out for.</p>
<blockquote><p><strong>Quick answer:</strong> Use official sources only. Every free route in this guide is legal and safe — and there is nothing to install except the real game.</p></blockquote>
<h2>What you need to know</h2>
<p>Free games come from seven legitimate routes: free-to-play games, browser games, open-source games, demos and trials, free weekends, giveaways, and free base games. This guide covers the route that applies to ${esc(topic.toLowerCase())} and shows you how to use it properly — step by step, official sources only.</p>
<p>The single rule that makes everything work: <strong>the official source is always the answer</strong>. The publisher's site, a major store, or the project's own repository. Every link in this guide points there. If you find a page offering the same thing elsewhere, close it — it cannot be the real thing.</p>
<h2>How to get started, step by step</h2>
<ol><li>Start from the official source for this route. For giveaways that is the store's free-games page; for open-source games it is the project's site; for trials it is the game's Steam or publisher page.</li><li>Create a free account if the service asks. Legitimate free routes never charge you to claim them.</li><li>Claim or install the free thing while it is actually available — free weekends and giveaways expire on a schedule.</li><li>Bookmark the official page so you always land on the real game or offer.</li><li>Play the tutorial or opening content before you judge the game — most "this game is boring" stories end at minute ten.</li></ol>
${OFFICIAL_ROUTE_NOTE}
<h2>A simple weekly routine that works</h2>
<p>If you do three things a week, you will never miss free games again:</p>
<ul><li><strong>Check the big giveaway rotations</strong> — the Epic store rotates every Thursday, GOG and Steam rotate with sales. Two minutes, and your library grows for free.</li><li><strong>Claim first, install later.</strong> Claiming costs nothing and keeps the game forever on most stores. Install only what you will play this week.</li><li><strong>Review one free game a week.</strong> Play it for an hour, and if it is good, tell a friend. Free games spread by word of mouth — that is how the good ones survive.</li></ul>
<h2>Why free games exist (and why that is fine)</h2>
<p>Free games are not piracy and they are not charity. Stores give games away to bring players onto their platform, publishers move older titles or build hype for new ones, and communities share open-source projects because they love them. You win because you get real games for free from people who want you to play them. No one involved is cheated — except the scammers who pretend to offer the same thing outside the official sources.</p>
<h2>Common mistakes to avoid</h2>
<ul><li><strong>Using unofficial sites.</strong> They are unsafe and often illegal. Always use the official source — the one linked in this guide.</li><li><strong>Spending on day one.</strong> Play free first. Most players never need to spend, and the players who do are happier after a week of free play taught them what matters.</li><li><strong>Ignoring the tutorial.</strong> The tutorial teaches the systems that matter. Finish it before you judge the game.</li><li><strong>Hanging onto claims you will never install.</strong> Claiming is free, so claim generously — but uninstall or archive regularly so your library stays usable.</li></ul>
<h2>Frequently asked questions</h2>
${gfaqs}
<h2>Verdict</h2>
<p>${esc(topic)} — use official sources only, play free first, and enjoy. Every free route in this guide is legal and safe, and the two minutes it takes to start are the best-value gaming decision you will make this week.</p>
${relatedHtml(relatedPosts)}
${SAFETY_FOOTER}`;
  }
  d.contentHtml = html.trim();
  d.words = wordCount(d.contentHtml);
  d.readingMinutes = readingMinutes(d.contentHtml);
}

// ── Scheduling: 50 weeks ending today, 10 posts/week in plan order ──
// Week 50 spans [today-6, today]; week 1 starts ~Dec 2025. Within each week,
// posts spread across 7 days (2,1,2,1,2,1,1) at 09:00 UTC + 30 min steps so
// ordering is deterministic. All dates are in the past (≤ today), so posts
// become visible immediately on import — visibility is governed by publishedAt.
const TODAY = new Date("2026-11-27T00:00:00.000Z");
const WEEK_COUNT = 50;
const DAY_MS = 86400000;
const weekPos = new Map();
for (const d of drafts) {
  const w = d.row.week;
  const i = weekPos.get(w) ?? 0;
  weekPos.set(w, i + 1);
  const dayOffset = Math.floor((i * 7) / 10); // 0,0,1,2,2,3,4,4,5,6
  const minutes = 9 * 60 + i * 30; // 09:00, 09:30, ... 13:30 UTC
  const date = new Date(TODAY.getTime() - (WEEK_COUNT - w) * 7 * DAY_MS - 6 * DAY_MS + dayOffset * DAY_MS);
  date.setUTCHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
  d.publishedAt = date.toISOString();
}

// ── Outputs ──
fs.mkdirSync(OUT, { recursive: true });
const WEB_GENERATED = path.join(ROOT, "apps", "web", "src", "generated");
const WEB_PUBLIC = path.join(ROOT, "apps", "web", "public");
fs.mkdirSync(WEB_GENERATED, { recursive: true });
fs.mkdirSync(WEB_PUBLIC, { recursive: true });

// posts.json — import envelope (drafts: publishedAt=null)
const posts = drafts.map((d) => ({
  slug: d.slug,
  title: d.title,
  excerpt: d.excerpt,
  contentHtml: d.contentHtml,
  author: d.author,
  category: d.category,
  featured: d.featured,
  tags: d.tags,
  sourceId: d.sourceId,
  publishedAt: d.publishedAt,
  seoTitle: d.seoTitle,
  seoDescription: d.seoDescription,
}));
const envelope = {
  sourceLabel: "content-plan-500",
  kind: "seed",
  records: {
    categories: CATEGORIES,
    tags: [...tagDefs.values()].sort((a, b) => a.slug.localeCompare(b.slug)),
    authors: [
      { slug: "elias", name: "Elias", bio: "Founder of FreeGameplay. Spent the 2000s saving hi-scores on LAN parties and the 2010s building game websites. Writes about arcade design, free-to-play models and the web we could still have." },
      { slug: "freegameplay-team", name: "FreeGameplay Team", bio: "The editors, testers and score-chasers behind the platform." },
    ],
    posts,
  },
};
fs.writeFileSync(path.join(OUT, "posts.json"), JSON.stringify(envelope, null, 2) + "\n");
// Frontend consumes the exact same envelope at build time (SSG/ISR). Committed
// so the web app can build without running this generator.
fs.writeFileSync(path.join(WEB_GENERATED, "posts.json"), JSON.stringify(envelope) + "\n");
// Slim client-side search index (~100 KB): fetched lazily by the search
// palette when it opens, so the browser never downloads full post HTML.
const searchIndex = drafts.map((d) => ({
  slug: d.slug,
  title: d.title,
  excerpt: d.excerpt,
  tags: d.tags.filter((t) => !/^tier-/.test(t)).slice(0, 6),
}));
fs.writeFileSync(path.join(WEB_PUBLIC, "search-index.json"), JSON.stringify(searchIndex) + "\n");

// plan.json — structured plan for review
const planOut = drafts.map((d) => ({
  rank: d.row.rank, topic: d.row.topic, kind: d.row.kind, category: d.row.category,
  access: d.row.access, tier: d.row.tier, angle: d.row.angle, evidence: d.row.evidence,
  week: d.row.week, slug: d.slug, title: d.title, seoTitle: d.seoTitle,
  seoDescription: d.seoDescription, excerpt: d.excerpt, categorySlug: d.category,
  tags: d.tags, author: d.author, featured: d.featured, words: d.words,
  readingMinutes: d.readingMinutes, publishedAt: d.publishedAt, status: "Scheduled — not imported",
}));
fs.writeFileSync(path.join(OUT, "plan.json"), JSON.stringify(planOut, null, 2) + "\n");

// manifest.csv
function csvCell(v) {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
const manifest = [
  "rank,slug,title,tier,publish_week,published_at,words,reading_minutes,category,author,status",
  ...drafts.map((d) => [d.row.rank, d.slug, d.title, d.row.tier, d.row.week, d.publishedAt, d.words, d.readingMinutes, d.category, d.author, "Scheduled"].map(csvCell).join(",")),
].join("\n") + "\n";
fs.writeFileSync(path.join(OUT, "manifest.csv"), manifest);

// preview.html — browsable index
const rows = drafts.map((d) => `<tr><td>${d.row.rank}</td><td><a href="/blog/${esc(d.slug)}">${esc(d.title)}</a><br><small>${esc(d.slug)}</small></td><td>Tier ${d.row.tier}</td><td>Week ${d.row.week}</td><td>${d.publishedAt.slice(0, 10)}</td><td>${d.words}</td><td>${esc(d.category)}</td><td>${esc(d.excerpt)}</td></tr>`).join("\n");
const preview = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>FreeGameplay 500-post library — preview index</title><style>body{font-family:system-ui,sans-serif;max-width:1100px;margin:2rem auto;padding:0 1rem;line-height:1.5}table{border-collapse:collapse;width:100%;font-size:14px}th,td{border:1px solid #ccc;padding:6px 8px;text-align:left;vertical-align:top}th{background:#111;color:#fff}tr:nth-child(even){background:#f5f5f5}small{color:#666}</style></head><body><h1>FreeGameplay 500-post library — preview index</h1><p>All 500 drafts. Status: <strong>Scheduled — not imported</strong>. Dates span Dec 2025 → today (Nov 27, 2026), 10/week in plan order. Full text is in <code>posts.json</code> (import-ready). This page is for review only.</p><table><thead><tr><th>#</th><th>Title / slug</th><th>Tier</th><th>Week</th><th>Date</th><th>Words</th><th>Category</th><th>Excerpt</th></tr></thead><tbody>${rows}</tbody></table></body></html>`;
fs.writeFileSync(path.join(OUT, "preview.html"), preview);

// ── Validation ──
const BANNED_TITLE = [/crack/i, /repack/i, /torrent/i, /keygen/i, /free download/i, /apk download/i];
const BANNED_BODY = [/crack/i, /repack/i, /torrent/i, /keygen/i, /free download/i];
let errors = [];
const slugs = new Set();
for (const d of drafts) {
  if (slugs.has(d.slug)) errors.push(`Duplicate slug: ${d.slug}`);
  slugs.add(d.slug);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.slug)) errors.push(`Bad slug: ${d.slug}`);
  if (d.slug.length > 96) errors.push(`Slug too long: ${d.slug}`);
  for (const re of BANNED_TITLE) if (re.test(d.title)) errors.push(`Banned in title [${d.title}]: ${re}`);
  for (const re of BANNED_BODY) if (re.test(d.contentHtml)) errors.push(`Banned in body [${d.slug}]: ${re}`);
  if (!d.contentHtml.includes("https://")) errors.push(`No https link: ${d.slug}`);
  if (d.contentHtml.includes("http://")) errors.push(`Non-https link: ${d.slug}`);
  if (d.contentHtml.includes("<h1")) errors.push(`h1 in body: ${d.slug}`);
  if (d.contentHtml.includes("<script")) errors.push(`script in body: ${d.slug}`);
  if (d.words < 300) errors.push(`Too short (${d.words}w): ${d.slug}`);
  if (!d.excerpt || d.excerpt.length < 80) errors.push(`Short excerpt: ${d.slug}`);
  if (!d.seoDescription || d.seoDescription.length < 80) errors.push(`Short SEO desc: ${d.slug}`);
  if (d.row.kind === "Game" && !d.entry) errors.push(`No DB entry for game: ${d.row.topic} (rank ${d.row.rank})`);
  if (d.row.kind !== "Game" && (d.row.category === "Roundup" || d.row.category === "Alternatives")) {
    const picks = picksFor(d.row);
    if (picks.length < 8) errors.push(`Too few picks (${picks.length}): ${d.row.topic}`);
  }
}
if (drafts.length !== 500) errors.push(`Expected 500 drafts, got ${drafts.length}`);
// Dates: ascending with rank, all in the past (≤ today), all ISO format.
const TODAY_ISO = "2026-11-27T23:59:59.999Z";
let prevDate = null;
for (const d of drafts) {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(d.publishedAt)) errors.push(`Bad publishedAt format: ${d.slug}`);
  if (d.publishedAt > TODAY_ISO) errors.push(`Future date: ${d.slug} ${d.publishedAt}`);
  if (prevDate && d.publishedAt < prevDate) errors.push(`Date out of order: ${d.slug} ${d.publishedAt} < ${prevDate}`);
  prevDate = d.publishedAt;
}

const totalWords = drafts.reduce((s, d) => s + d.words, 0);
console.log(`Generated ${drafts.length} drafts · ${totalWords.toLocaleString()} words total · avg ${Math.round(totalWords / drafts.length)}w`);
console.log(`Wrote: data/content-500/posts.json, plan.json, manifest.csv, preview.html`);
if (errors.length) {
  console.log(`\n✗ ${errors.length} validation error(s):`);
  for (const e of errors.slice(0, 50)) console.log("  - " + e);
  if (errors.length > 50) console.log(`  ... and ${errors.length - 50} more`);
  process.exit(1);
} else {
  console.log(`✓ Validation passed: slugs unique, no banned wording, https links, min length, picks ≥8, dates ascending Dec 2025 → today.`);
}
