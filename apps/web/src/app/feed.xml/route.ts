import { NextResponse } from "next/server";
import { siteUrl } from "@/lib/api";
import { ALL_POSTS } from "@/lib/content";

export const revalidate = 300;

/**
 * RSS 2.0 feed generated from the frontend-local 500-post library.
 * Latest 25 posts by published date, full HTML in content:encoded.
 */
export async function GET() {
  const base = siteUrl().replace(/\/+$/, "");
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const cdate = (iso: string) => new Date(iso).toUTCString();

  const items = ALL_POSTS.slice(0, 25)
    .map((p) => {
      const link = `${base}/blog/${p.slug}`;
      const content = (p.contentHtml ?? p.excerpt ?? "").replace(/]]>/g, "]]&gt;");
      return [
        `    <item>`,
        `      <title>${esc(p.title)}</title>`,
        `      <link>${esc(link)}</link>`,
        `      <guid isPermaLink="true">${esc(link)}</guid>`,
        `      <pubDate>${esc(cdate(p.publishedAt ?? new Date().toISOString()))}</pubDate>`,
        p.authorName ? `      <author>${esc(p.authorName)}</author>` : null,
        p.excerpt ? `      <description>${esc(p.excerpt)}</description>` : null,
        p.categoryName ? `      <category>${esc(p.categoryName)}</category>` : null,
        `      <content:encoded><![CDATA[${content}]]></content:encoded>`,
        `    </item>`,
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>FreeGameplay — Free Games, Guides &amp; Writing</title>
    <link>${esc(base)}</link>
    <atom:link href="${esc(base)}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Free browser games, guides and writing from FreeGameplay.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, must-revalidate",
    },
  });
}
