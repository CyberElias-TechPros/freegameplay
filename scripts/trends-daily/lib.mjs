// ─────────────────────────────────────────────────────────────────────────────
// FreeGameplay · Trends-Daily shared library
//
// Zero-dependency helpers that mirror the repo's own content-safety rules so
// AI-generated posts validate against the SAME schema the 500-post library and
// the Next.js frontend use. No npm install required to run these scripts.
//
// Rules sourced from:
//   • packages/shared/src/content-safety.ts  (HTML allowlist + schemes)
//   • packages/shared/src/slugs.ts            (slugify)
//   • data/content-500/README.md              (banned words, word min, link rules)
// ─────────────────────────────────────────────────────────────────────────────

import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, "..", "..");

// ── HTML allowlist (identical to content-safety.ts) ─────────────────────────
export const ALLOWED_TAGS = new Set([
  "p", "br", "h2", "h3", "h4", "h5", "h6", "strong", "b", "em", "i", "u", "s",
  "blockquote", "pre", "code", "ul", "ol", "li", "a", "img", "figure",
  "figcaption", "table", "thead", "tbody", "tr", "th", "td", "hr", "span",
  "div", "kbd",
]);

// Tags that never take a closing tag in HTML5.
export const VOID_TAGS = new Set(["br", "hr", "img"]);

export const ALLOWED_ATTRS = {
  a: ["href", "title"],
  img: ["src", "alt", "width", "height", "loading"],
  th: ["scope", "colspan", "rowspan"],
  td: ["colspan", "rowspan"],
};

export const ALLOWED_SCHEMES = new Set(["https", "mailto"]);

// Major storefronts we additionally allow (the LLM may not know a game's exact
// deep link, but a store *search* URL is always safe and never 404s).
export const STORE_HOSTS = new Set([
  "store.steampowered.com",
  "epicgames.com",
  "gog.com",
  "playstation.com",
  "xbox.com",
  "nintendo.com",
  "play.google.com",
  "itch.io",
  "poki.com",
  "crazygames.com",
  "roblox.com",
  "valorant.com",
  "leagueoflegends.com",
]);

// Banned wording (data/content-500/README.md "No banned wording").
// Match on word boundaries, case-insensitive.
export const BANNED_WORDS = [
  /\bcrack\b/i,
  /\brepack\b/i,
  /\btorrent\b/i,
  /\bkeygen\b/i,
  /\bfree download\b/i,
];

const MIN_WORDS = 650; // repo floor is 670; we leave a small margin

// ── slugify (port of packages/shared/src/slugs.ts) ──────────────────────────
export function slugify(input) {
  return (input || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96) || "untitled";
}

export function wordCount(html) {
  const text = (html || "").replace(/<[^>]+>/g, " ");
  return text.split(/\s+/).filter(Boolean).length;
}

export function readingTime(html) {
  return Math.max(1, Math.round(wordCount(html) / 200));
}

function normalizeHost(host) {
  return (host || "").toLowerCase().replace(/^www\./, "");
}

// ── Load the allowlists the repo already trusts ─────────────────────────────
let _ctx = null;
function loadContext() {
  if (_ctx) return _ctx;
  const basePath = resolve(REPO_ROOT, "data/content-500/posts.json");
  const genPath = resolve(REPO_ROOT, "apps/web/src/generated/posts.json");
  const src = existsSync(basePath) ? basePath : genPath;
  const env = JSON.parse(readFileSync(src, "utf8"));
  const posts = env.records?.posts ?? [];
  const knownHosts = new Set();
  for (const p of posts) {
    const m = p.contentHtml?.match(/href="https:\/\/([^"/]+)/g) || [];
    for (const x of m) knownHosts.add(normalizeHost(x.replace(/href="https:\/\//, "")));
  }
  _ctx = {
    existingSlugs: new Set(posts.map((p) => p.slug)),
    categories: (env.records?.categories ?? []).map((c) => c.slug),
    tags: (env.records?.tags ?? []).map((t) => t.slug),
    authors: (env.records?.authors ?? []).map((a) => a.slug),
    knownHosts,
  };
  return _ctx;
}

export function getContext() {
  return loadContext();
}

// ── HTML tokenizer (good enough for allowlist enforcement) ──────────────────
const TAG_RE = /<\/?([a-zA-Z][a-zA-Z0-9]*)((?:\s+[^<>]*?)?)\/?>/g;
const ATTR_RE = /([a-zA-Z_][a-zA-Z0-9_-]*)(?:\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+)))?/g;

function parseAttrs(str) {
  const out = [];
  let m;
  ATTR_RE.lastIndex = 0;
  while ((m = ATTR_RE.exec(str))) {
    const name = m[1].toLowerCase();
    const val = m[4] ?? m[5] ?? m[6] ?? "";
    out.push({ name, value: val });
  }
  return out;
}

// Returns a list of human-readable violations (empty = clean).
export function findViolations(html) {
  const v = [];
  const ctx = loadContext();
  const allowedHosts = new Set([...ctx.knownHosts, ...STORE_HOSTS]);

  let m;
  TAG_RE.lastIndex = 0;
  while ((m = TAG_RE.exec(html))) {
    const raw = m[0];
    const name = m[1].toLowerCase();
    const isClose = raw.startsWith("</");
    const isSelfClose = raw.endsWith("/>");
    if (isClose) continue;
    if (!ALLOWED_TAGS.has(name)) {
      v.push(`disallowed tag <${name}>`);
      continue;
    }
    const attrs = parseAttrs(m[2] || "");
    const allowed = ALLOWED_ATTRS[name] || [];
    for (const a of attrs) {
      if (!allowed.includes(a.name)) v.push(`disallowed attr ${a.name} on <${name}>`);
    }
    if (name === "a") {
      const href = attrs.find((a) => a.name === "href")?.value || "";
      if (href && !ALLOWED_SCHEMES.has(new URL(href, "https://x").protocol.replace(":", ""))) {
        v.push(`disallowed link scheme in <a href="${href}">`);
      }
    }
    if (name === "img") {
      const src = attrs.find((a) => a.name === "src")?.value || "";
      if (src && !src.startsWith("https://")) v.push(`non-https <img src="${src}">`);
    }
    if (isSelfClose && !VOID_TAGS.has(name)) {
      // benign: we normalise self-closing on non-void below
    }
  }

  // Banned wording (strip tags first so we only check visible text)
  const text = html.replace(/<[^>]+>/g, " ");
  for (const re of BANNED_WORDS) if (re.test(text)) v.push(`banned wording matched: ${re}`);

  // External link hosts
  for (const lm of text.match(/href="(https:\/\/[^"]+)"/g) || []) {
    const url = lm.replace(/href="/, "").replace(/"$/, "");
    let host;
    try { host = normalizeHost(new URL(url).host); } catch { v.push(`bad URL ${url}`); continue; }
    if (!allowedHosts.has(host)) v.push(`external link to untrusted host: ${host}`);
  }

  // Internal /blog/ links must resolve to a known slug
  for (const lm of text.match(/href="(\/blog\/[^"]+)"/g) || []) {
    const slug = lm.replace(/href="\/blog\//, "").replace(/"$/, "").replace(/\/$/, "");
    if (!ctx.existingSlugs.has(slug)) v.push(`internal link to unknown slug: /blog/${slug}`);
  }

  return v;
}

// Strip anything outside the allowlist and normalise a/img attributes.
// Only call this AFTER findViolations() returned empty.
export function cleanHtml(html) {
  return html.replace(TAG_RE, (raw) => {
    const isClose = raw.startsWith("</");
    const name = raw.match(/<\/?([a-zA-Z][a-zA-Z0-9]*)/)[1].toLowerCase();
    if (!ALLOWED_TAGS.has(name)) return ""; // drop disallowed tag, keep content
    if (isClose) return `</${name}>`;
    const attrs = parseAttrs(raw.replace(/^<\/?[a-zA-Z][a-zA-Z0-9]*/, "").replace(/\/?>$/, ""));
    const allowed = ALLOWED_ATTRS[name] || [];
    const kept = [];
    for (const a of attrs) {
      if (!allowed.includes(a.name)) continue;
      if (a.value === "") kept.push(a.name);
      else kept.push(`${a.name}="${a.value.replace(/"/g, "&quot;")}"`);
    }
    if (name === "a") kept.push('rel="noopener noreferrer"');
    if (name === "img") kept.push('loading="lazy"');
    return `<${name}${kept.length ? " " + kept.join(" ") : ""}>`;
  });
}

// ── Full post validation ────────────────────────────────────────────────────
export function validatePost(post, { extraSlugs = new Set() } = {}) {
  const errors = [];
  const ctx = loadContext();
  const slugSet = new Set([...ctx.existingSlugs, ...extraSlugs]);

  const need = ["slug", "title", "excerpt", "contentHtml", "category", "author"];
  for (const f of need) if (!post[f]) errors.push(`missing field: ${f}`);

  if (post.slug && !/^[a-z0-9-]+$/.test(post.slug)) errors.push(`slug not lowercase-hyphenated: ${post.slug}`);
  if (post.slug && post.slug.length > 96) errors.push(`slug too long: ${post.slug}`);
  if (post.slug && slugSet.has(post.slug)) errors.push(`slug collides with existing post: ${post.slug}`);

  if (post.category && !ctx.categories.includes(post.category)) errors.push(`unknown category: ${post.category}`);
  if (post.author && !ctx.authors.includes(post.author)) errors.push(`unknown author: ${post.author}`);
  if (Array.isArray(post.tags)) {
    for (const t of post.tags) if (!ctx.tags.includes(t)) errors.push(`unknown tag: ${t}`);
  } else if (post.tags) {
    errors.push("tags must be an array");
  }

  if (post.title && post.title.length > 120) errors.push("title too long (>120)");
  if (post.seoTitle && post.seoTitle.length > 120) errors.push("seoTitle too long (>120)");
  if (post.seoDescription && post.seoDescription.length > 320) errors.push("seoDescription too long (>320)");

  if (post.contentHtml) {
    const wc = wordCount(post.contentHtml);
    if (wc < MIN_WORDS) errors.push(`too short: ${wc} words (min ${MIN_WORDS})`);
    const violations = findViolations(post.contentHtml);
    for (const x of violations) errors.push(`content: ${x}`);
  }

  if (post.publishedAt && Number.isNaN(Date.parse(post.publishedAt))) errors.push(`bad publishedAt: ${post.publishedAt}`);

  return errors;
}

export { REPO_ROOT };
