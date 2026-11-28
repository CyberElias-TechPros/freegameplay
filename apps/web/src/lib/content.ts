// ─────────────────────────────────────────────────────────────────────────────
// Local post library — the 500-post content-plan corpus lives HERE, in the
// frontend, generated at build time. No network fetch, no D1, no API.
// Source of truth: data/content-500/ (plan, generator).
// Generator emits apps/web/src/generated/posts.json (same envelope the admin
// import uses) — re-run `node scripts/generate-content-500.mjs` to refresh.
// Server-side only: never import from a client component (3.5 MB of HTML).
// ─────────────────────────────────────────────────────────────────────────────
import { readingTime } from "@fg/shared";
import type { AuthorSummary, Category, Post, SearchHit, Tag } from "@fg/shared";
import library from "@/generated/posts.json";

interface EnvelopePost {
  slug: string;
  title: string;
  excerpt?: string | null;
  contentHtml?: string | null;
  author?: string | null;
  category?: string | null;
  featured?: boolean | null;
  tags?: string[] | null;
  sourceId?: string | null;
  publishedAt?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
}

interface EnvelopeCategory { slug: string; name: string; description?: string | null; sortOrder?: number | null }
interface EnvelopeTag { slug: string; name: string }
interface EnvelopeAuthor { slug: string; name: string; bio?: string | null }
interface Envelope {
  records?: {
    categories?: EnvelopeCategory[];
    tags?: EnvelopeTag[];
    authors?: EnvelopeAuthor[];
    posts?: EnvelopePost[];
  };
}

const records = (library as unknown as Envelope).records ?? {};
const envelopeCategories = records.categories ?? [];
const envelopeTags = records.tags ?? [];
const envelopeAuthors = records.authors ?? [];
const envelopePosts = records.posts ?? [];

const categoryBySlug = new Map(envelopeCategories.map((c, i) => [c.slug, { ...c, id: i + 1 }]));
const tagBySlug = new Map(envelopeTags.map((t, i) => [t.slug, { ...t, id: i + 1 }]));
const authorBySlug = new Map(envelopeAuthors.map((a, i) => [a.slug, { ...a, id: i + 1 }]));

function toTag(slug: string): Tag | null {
  const t = tagBySlug.get(slug);
  return t ? { id: t.id, slug: t.slug, name: t.name } : null;
}

/** Internal editorial tags that should never render as public chips or pages. */
export function isPublicTag(slug: string): boolean {
  return !/^tier-\d+$/.test(slug);
}
export function publicTags(tags: Tag[]): Tag[] {
  return tags.filter((t) => isPublicTag(t.slug));
}

function mapPost(p: EnvelopePost, index: number): Post {
  const contentHtml = p.contentHtml ?? "";
  const author = p.author ? authorBySlug.get(p.author) : undefined;
  const category = p.category ? categoryBySlug.get(p.category) : undefined;
  const tags = (p.tags ?? []).map(toTag).filter((t): t is Tag => t !== null);
  const publishedAt = p.publishedAt ?? null;
  return {
    id: 100_000 + index,
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt ?? null,
    contentHtml,
    featuredImageUrl: null,
    authorId: author?.id ?? null,
    authorName: author?.name ?? null,
    authorSlug: author?.slug ?? null,
    categoryId: category?.id ?? null,
    categoryName: category?.name ?? null,
    featured: p.featured === true,
    source: "seed",
    sourceId: p.sourceId ?? null,
    legacyUrl: null,
    publishedAt,
    updatedAt: publishedAt,
    readingMinutes: readingTime(contentHtml),
    seoTitle: p.seoTitle ?? null,
    seoDescription: p.seoDescription ?? null,
    tags,
  };
}

/** All 500 posts, newest first. `contentHtml` included. */
export const ALL_POSTS: Post[] = envelopePosts
  .map(mapPost)
  .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "") || a.slug.localeCompare(b.slug));

const postBySlug = new Map(ALL_POSTS.map((p) => [p.slug, p]));

function summary(p: Post): Post {
  // List payloads never need the HTML body (mirrors the API behavior).
  return { ...p, contentHtml: undefined };
}

export interface ListParams {
  page?: number;
  pageSize?: number;
  category?: string;
  author?: string;
  tag?: string;
}
export interface ListResult {
  items: Post[];
  total: number;
  page: number;
  pageSize: number;
  pages: number;
}

export function listPosts({ page = 1, pageSize = 8, category, author, tag }: ListParams = {}): ListResult {
  const size = Math.min(48, Math.max(1, Math.floor(pageSize) || 8));
  const current = Math.max(1, Math.floor(page) || 1);
  let filtered = ALL_POSTS;
  if (category) filtered = filtered.filter((p) => categoryBySlug.get(category)?.id === p.categoryId);
  if (author) filtered = filtered.filter((p) => p.authorSlug === author);
  if (tag) filtered = filtered.filter((p) => p.tags.some((t) => t.slug === tag));
  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / size));
  const start = (current - 1) * size;
  return {
    items: filtered.slice(start, start + size).map(summary),
    total,
    page: Math.min(current, pages),
    pageSize: size,
    pages,
  };
}

export function getPost(slug: string): Post | null {
  return postBySlug.get(slug) ?? null;
}

export function postSlugs(): string[] {
  return ALL_POSTS.map((p) => p.slug);
}

export function latestPosts(n: number): Post[] {
  return ALL_POSTS.slice(0, n).map(summary);
}

export function relatedPosts(post: Post, n = 4): Post[] {
  // Same category first, then fall back to the newest posts overall.
  const sameCategory = ALL_POSTS.filter((p) => p.slug !== post.slug && p.categoryId === post.categoryId);
  const others = ALL_POSTS.filter((p) => p.slug !== post.slug && p.categoryId !== post.categoryId);
  return [...sameCategory, ...others].slice(0, n).map(summary);
}

// ── Categories ───────────────────────────────────────────────────────────────

export function allCategories(): Category[] {
  return envelopeCategories
    .map((c) => categoryBySlug.get(c.slug)!)
    .map((c) => ({ id: c.id, slug: c.slug, name: c.name, description: c.description ?? null, sortOrder: c.sortOrder ?? 99 }))
    .sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name));
}

export function getCategory(slug: string): Category | null {
  const c = categoryBySlug.get(slug);
  return c
    ? { id: c.id, slug: c.slug, name: c.name, description: c.description ?? null, sortOrder: c.sortOrder ?? 99 }
    : null;
}

export function postsForCategory(slug: string, limit = 8): Post[] {
  const c = categoryBySlug.get(slug);
  if (!c) return [];
  return ALL_POSTS.filter((p) => p.categoryId === c.id).slice(0, limit).map(summary);
}

export function categoryPostCount(slug: string): number {
  const c = categoryBySlug.get(slug);
  return c ? ALL_POSTS.filter((p) => p.categoryId === c.id).length : 0;
}

// ── Tags (public only — tier-* are internal editorial markers) ───────────────

export interface TagWithCount extends Tag { postCount: number }

export function listTags(): TagWithCount[] {
  return envelopeTags
    .filter((t) => isPublicTag(t.slug))
    .map((t) => {
      const tag = tagBySlug.get(t.slug)!;
      const postCount = ALL_POSTS.filter((p) => p.tags.some((x) => x.slug === tag.slug)).length;
      return { id: tag.id, slug: tag.slug, name: tag.name, postCount };
    })
    .filter((t) => t.postCount > 0)
    .sort((a, b) => b.postCount - a.postCount || a.name.localeCompare(b.name));
}

export function getTag(slug: string): TagWithCount | null {
  return listTags().find((t) => t.slug === slug) ?? null;
}

export function postsForTag(slug: string): Post[] {
  return ALL_POSTS.filter((p) => p.tags.some((t) => t.slug === slug)).map(summary);
}

// ── Authors ──────────────────────────────────────────────────────────────────

export function listAuthors(): AuthorSummary[] {
  return envelopeAuthors
    .map((a) => {
      const author = authorBySlug.get(a.slug)!;
      const postCount = ALL_POSTS.filter((p) => p.authorSlug === author.slug).length;
      return { id: author.id, slug: author.slug, name: author.name, bio: author.bio ?? null, avatarUrl: null, postCount };
    })
    .filter((a) => a.postCount > 0)
    .sort((a, b) => b.postCount - a.postCount || a.name.localeCompare(b.name));
}

export function getAuthor(slug: string): { author: AuthorSummary; posts: Post[] } | null {
  const a = authorBySlug.get(slug);
  if (!a) return null;
  const posts = ALL_POSTS.filter((p) => p.authorSlug === slug).map(summary);
  if (posts.length === 0) return null;
  return {
    author: { id: a.id, slug: a.slug, name: a.name, bio: a.bio ?? null, avatarUrl: null, postCount: posts.length },
    posts,
  };
}

// ── Freshness helpers (sitemap lastmod) ──────────────────────────────────────

function maxPublishedAt(posts: Post[]): string | null {
  let max: string | null = null;
  for (const p of posts) {
    const d = p.publishedAt;
    if (d && (max === null || d > max)) max = d;
  }
  return max;
}

/** Newest post date in a category (null when the category has no posts). */
export function categoryUpdatedAt(slug: string): string | null {
  const c = categoryBySlug.get(slug);
  if (!c) return null;
  return maxPublishedAt(ALL_POSTS.filter((p) => p.categoryId === c.id));
}

/** Newest post date carrying a tag (null when the tag has no posts). */
export function tagUpdatedAt(slug: string): string | null {
  return maxPublishedAt(ALL_POSTS.filter((p) => p.tags.some((t) => t.slug === slug)));
}

/** Newest post date by an author (null when no posts). */
export function authorUpdatedAt(slug: string): string | null {
  return maxPublishedAt(ALL_POSTS.filter((p) => p.authorSlug === slug));
}

/** Newest post date across the whole library. */
export function latestUpdatedAt(): string | null {
  return maxPublishedAt(ALL_POSTS);
}

// ── Search (server-side, titles/excerpts/tags) ───────────────────────────────

export function searchPosts(rawQuery: string, limit = 8): SearchHit[] {
  const tokens = rawQuery.toLowerCase().match(/[\p{L}\p{N}]+/gu)?.filter((t) => t.length >= 2) ?? [];
  if (tokens.length === 0) return [];
  const hits: SearchHit[] = [];
  for (const p of ALL_POSTS) {
    const title = p.title.toLowerCase();
    const excerpt = (p.excerpt ?? "").toLowerCase();
    const tagText = p.tags.map((t) => t.name.toLowerCase()).join(" ");
    const html = (p.contentHtml ?? "").toLowerCase();
    let score = 0;
    for (const t of tokens) {
      // Title matches weigh most; body spot-checks keep recall honest.
      if (title.includes(t)) score += title.startsWith(t) ? 6 : 4;
      if (excerpt.includes(t)) score += 2;
      if (tagText.includes(t)) score += 2;
      if (html.includes(t)) score += 1;
    }
    if (score > 0) {
      hits.push({
        type: "posts",
        id: p.id,
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt,
        coverUrl: null,
        url: `/blog/${p.slug}`,
        score,
        publishedAt: p.publishedAt,
      });
    }
  }
  hits.sort((a, b) => b.score - a.score || (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
  return hits.slice(0, Math.max(1, Math.min(24, limit)));
}
