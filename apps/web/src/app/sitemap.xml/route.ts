import { NextResponse } from "next/server";
import { apiBase, siteUrl } from "@/lib/api";
import { ALL_POSTS, allCategories, listAuthors, listTags } from "@/lib/content";

export const revalidate = 300;

/**
 * Sitemap = frontend-local posts/tags/categories/authors (the 500-post library)
 * + backend-hosted routes (games, guides, pages) merged in from the API
 * sitemap when reachable. Either side may fail independently.
 */
export async function GET() {
  const base = siteUrl().replace(/\/+$/, "");
  const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const date = (iso: string | null | undefined) => (iso ? escape(iso.slice(0, 10)) : undefined);

  const urls: { loc: string; lastmod?: string; priority?: string }[] = [];
  const push = (loc: string, lastmod?: string | undefined, priority?: string) =>
    urls.push({ loc, lastmod: lastmod ? lastmod.slice(0, 10) : undefined, priority });

  // Static indexes (canonical set — backend duplicates are dropped below).
  push(`${base}/`, undefined, "1.0");
  push(`${base}/games`, undefined, "0.9");
  push(`${base}/blog`, undefined, "0.8");
  push(`${base}/guides`, undefined, "0.8");
  push(`${base}/categories`, undefined, "0.5");
  push(`${base}/tags`, undefined, "0.4");
  push(`${base}/authors`, undefined, "0.4");

  // Frontend-local 500-post library.
  for (const c of allCategories()) push(`${base}/categories/${c.slug}`, undefined, "0.6");
  for (const a of listAuthors()) push(`${base}/authors/${a.slug}`, undefined, "0.5");
  for (const t of listTags()) push(`${base}/tags/${t.slug}`, undefined, "0.4");
  for (const p of ALL_POSTS) push(`${base}/blog/${p.slug}`, date(p.publishedAt) ?? undefined, "0.7");

  // Backend-hosted routes: keep only games/guides/pages detail URLs. Everything
  // else in the backend sitemap (blog/tags/categories/authors/…) is superseded
  // by the frontend-local entries above.
  try {
    const res = await fetch(`${apiBase()}/api/sitemap.xml`, { next: { revalidate: 600 }, signal: AbortSignal.timeout(8000) });
    if (res.ok) {
      const xml = await res.text();
      const entryRe = /<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g;
      let m: RegExpExecArray | null;
      while ((m = entryRe.exec(xml))) {
        const loc = m[1];
        const path = new URL(loc).pathname;
        const isLocalDomain = path === "/" || ["/games", "/blog", "/guides", "/categories", "/tags", "/authors"].includes(path);
        const isFrontendTaxonomy =
          path.startsWith("/blog/") || path.startsWith("/tags/") || path.startsWith("/categories/") || path.startsWith("/authors/");
        const isBackendContent =
          /^\/games\/[^/]+$/.test(path) || /^\/guides\/[^/]+$/.test(path) || (/^\/[^/]+$/.test(path) && !isLocalDomain);
        if (isBackendContent) push(`${base}${path}`, m[2], undefined);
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
        (u.priority ? `\n    <priority>${u.priority}</priority>` : "") +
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
      },
    },
  );
}
