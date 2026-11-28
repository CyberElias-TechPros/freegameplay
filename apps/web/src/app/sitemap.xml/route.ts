import { NextResponse } from "next/server";
import { apiBase, siteUrl } from "@/lib/api";
import {
  ALL_POSTS,
  allCategories,
  listAuthors,
  listTags,
  categoryUpdatedAt,
  tagUpdatedAt,
  authorUpdatedAt,
  latestUpdatedAt,
} from "@/lib/content";

export const revalidate = 300;

/**
 * Sitemap = frontend-local posts/tags/categories/authors (the 500-post library)
 * + backend-hosted routes (games, guides, pages) merged in from the API
 * sitemap when reachable. Either side may fail independently.
 *
 * Guarantees:
 *  • every published post in the local library appears (all 500), newest first
 *  • lastmod everywhere it can be known (posts + taxonomy archives)
 *  • no duplicates — backend blog/tags/categories/authors/… are dropped
 *  • URLs are escaped and the output is always well-formed XML
 */
export async function GET() {
  const base = siteUrl().replace(/\/+$/, "");
  const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  // Accept only an ISO date prefix (YYYY-MM-DD); anything else is dropped.
  const day = (iso: string | null | undefined): string | undefined => {
    if (!iso) return undefined;
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
    return m ? `${m[1]}-${m[2]}-${m[3]}` : undefined;
  };

  const urls: { loc: string; lastmod?: string; priority: string }[] = [];
  const seen = new Set<string>();
  const push = (path: string, lastmod: string | undefined, priority: string) => {
    const loc = `${base}${path}`;
    if (seen.has(loc)) return; // never emit the same URL twice
    seen.add(loc);
    urls.push({ loc, lastmod: day(lastmod), priority });
  };

  const postsSince = latestUpdatedAt();

  // Static indexes. lastmod = freshest content behind each index so crawlers
  // get a truthful "something changed" signal.
  push("/", postsSince ?? undefined, "1.0");
  push("/games", undefined, "0.9");
  push("/blog", postsSince ?? undefined, "0.8");
  push("/guides", undefined, "0.8");
  push("/categories", postsSince ?? undefined, "0.5");
  push("/tags", postsSince ?? undefined, "0.4");
  push("/authors", postsSince ?? undefined, "0.4");

  // Frontend-local 500-post library (newest first).
  for (const c of allCategories()) push(`/categories/${c.slug}`, categoryUpdatedAt(c.slug) ?? undefined, "0.6");
  for (const a of listAuthors()) push(`/authors/${a.slug}`, authorUpdatedAt(a.slug) ?? undefined, "0.5");
  for (const t of listTags()) push(`/tags/${t.slug}`, tagUpdatedAt(t.slug) ?? undefined, "0.4");
  for (const p of ALL_POSTS) push(`/blog/${p.slug}`, p.publishedAt ?? undefined, "0.7");

  // Backend-hosted routes: keep only games/guides/pages detail URLs. Everything
  // else in the backend sitemap (blog/tags/categories/authors/…) is superseded
  // by the frontend-local entries above.
  try {
    const res = await fetch(`${apiBase()}/api/sitemap.xml`, {
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const xml = await res.text();
      // Parse per <url> block; a single bad entry must not sink the sitemap.
      const blockRe = /<url>([\s\S]*?)<\/url>/g;
      const locRe = /<loc>([^<]+)<\/loc>/;
      const lastmodRe = /<lastmod>([^<]+)<\/lastmod>/;
      let block: RegExpExecArray | null;
      while ((block = blockRe.exec(xml))) {
        const locMatch = locRe.exec(block[1]);
        if (!locMatch) continue;
        let path: string;
        try {
          path = new URL(locMatch[1]).pathname;
        } catch {
          continue; // skip non-absolute loc entries
        }
        const lastmod = lastmodRe.exec(block[1])?.[1];
        const isIndex = ["/", "/games", "/blog", "/guides", "/categories", "/tags", "/authors"].includes(path);
        const isFrontendTaxonomy =
          path.startsWith("/blog/") || path.startsWith("/tags/") || path.startsWith("/categories/") || path.startsWith("/authors/");
        const isBackendContent =
          /^\/games\/[^/]+$/.test(path) || /^\/guides\/[^/]+$/.test(path) || (/^\/[^/]+$/.test(path) && !isIndex);
        if (isBackendContent) push(path, lastmod, "0.6");
      }
    }
  } catch {
    // Backend unreachable — a posts-only sitemap is still valid.
  }

  const body = urls
    .map(
      (u) =>
        `  <url>\n    <loc>${escape(u.loc)}</loc>` +
        (u.lastmod ? `\n    <lastmod>${escape(u.lastmod)}</lastmod>` : "") +
        `\n    <priority>${u.priority}</priority>` +
        `\n  </url>`,
    )
    .join("\n");

  return new NextResponse(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=300, must-revalidate",
        "X-Sitemap-URLs": String(urls.length),
      },
    },
  );
}
