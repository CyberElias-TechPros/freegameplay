"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { clientSearch, resolveMedia, siteUrl } from "@/lib/api";
import type { SearchHit, SearchPayload } from "@fg/shared";

const TYPE_LABEL: Record<string, string> = {
  games: "Games",
  posts: "Blog",
  guides: "Guides",
};

// The 500-post library ships as a slim static index (public/search-index.json).
// Loaded lazily the first time the palette opens — never bundled, never blocking.
interface IndexEntry { slug: string; title: string; excerpt: string | null; tags: string[] }
let indexPromise: Promise<IndexEntry[]> | null = null;
function loadIndex(): Promise<IndexEntry[]> {
  if (!indexPromise) {
    indexPromise = fetch("/search-index.json")
      .then((r) => (r.ok ? (r.json() as Promise<IndexEntry[]>) : []))
      .catch(() => []);
  }
  return indexPromise;
}

function scoreEntry(entry: IndexEntry, tokens: string[]): number {
  const title = entry.title.toLowerCase();
  const excerpt = (entry.excerpt ?? "").toLowerCase();
  const tags = entry.tags.join(" ").toLowerCase();
  let score = 0;
  for (const t of tokens) {
    if (title.includes(t)) score += title.startsWith(t) ? 6 : 4;
    if (excerpt.includes(t)) score += 2;
    if (tags.includes(t)) score += 2;
  }
  return score;
}

function localHits(entries: IndexEntry[], rawQuery: string, limit: number): SearchHit[] {
  const tokens = rawQuery.toLowerCase().match(/[\p{L}\p{N}]+/gu)?.filter((t) => t.length >= 2) ?? [];
  if (tokens.length === 0) return [];
  const hits: SearchHit[] = [];
  for (const entry of entries) {
    const score = scoreEntry(entry, tokens);
    if (score > 0) {
      hits.push({
        type: "posts",
        id: 0, // local posts have no server id; palette keys use slug below
        slug: entry.slug,
        title: entry.title,
        excerpt: entry.excerpt,
        coverUrl: null,
        url: `/blog/${entry.slug}`,
        score,
        publishedAt: null,
      });
    }
  }
  hits.sort((a, b) => b.score - a.score);
  return hits.slice(0, limit);
}

export function SearchPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [payload, setPayload] = useState<SearchPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(0);
  const requestRef = useRef<AbortController | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("fg:open-search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("fg:open-search", onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    void loadIndex(); // warm the cache for instant results
    const previous = document.activeElement as HTMLElement | null;
    setQuery(""); setPayload(null); setSelected(0);
    const timer = setTimeout(() => inputRef.current?.focus(), 30);
    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const items = dialogRef.current?.querySelectorAll<HTMLElement>('input, button, a[href]');
      if (!items?.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', trap);
    return () => { clearTimeout(timer); requestRef.current?.abort(); document.removeEventListener('keydown', trap); previous?.focus(); };
  }, [open]);

  const runSearch = useCallback(async (value: string) => {
    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;
    setQuery(value);
    if (value.trim().length < 2) {
      setPayload(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const [entries, apiRes] = await Promise.all([
        loadIndex(),
        clientSearch(value, "games,guides", controller.signal).catch(() => ({ q: value, hits: [] as SearchHit[], tookMs: 0 })),
      ]);
      if (controller.signal.aborted) return;
      const posts = localHits(entries, value, 8);
      const hits = [...posts, ...(apiRes?.hits ?? [])]
        .sort((a, b) => b.score - a.score)
        .slice(0, 24);
      setPayload({ q: value, hits, tookMs: apiRes?.tookMs ?? 0 });
      setSelected(0);
    } catch {
      if (!controller.signal.aborted) setPayload(null);
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, []);

  const hits: SearchHit[] = payload?.hits ?? [];
  const grouped = hits.reduce<Record<string, SearchHit[]>>((acc, h) => {
    (acc[h.type] = acc[h.type] ?? []).push(h);
    return acc;
  }, {});

  const go = (hit: SearchHit) => {
    setOpen(false);
    window.location.href = hit.url;
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((s) => Math.min(s + 1, hits.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter" && Object.values(grouped).flat()[selected]) {
      go(Object.values(grouped).flat()[selected]);
    }
  };

  let flatIndex = -1;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="palette-backdrop"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <motion.div
            ref={dialogRef}
            className="palette"
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            initial={reduce ? false : { y: -14, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={reduce ? undefined : { y: -10, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="palette-input-row">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={inputRef}
                className="palette-input"
                placeholder="Search games, posts, guides…"
                value={query}
                onChange={(e) => runSearch(e.target.value)}
                onKeyDown={onInputKey}
                aria-label="Search query"
              />
              <button className="palette-hint" aria-label="Close search" onClick={() => setOpen(false)}>Close</button>
            </div>

            <div className="palette-results">
              {query.trim().length < 2 ? (
                <p className="palette-empty">Type at least 2 characters</p>
              ) : loading ? (
                <p className="palette-loading">Scanning…</p>
              ) : hits.length === 0 ? (
                <p className="palette-empty">No hits for “{query}” — try “arcade” or “guide”</p>
              ) : (
                Object.entries(grouped).map(([type, items]) => (
                  <div key={type}>
                    <p className="palette-group-label">{TYPE_LABEL[type] ?? type}</p>
                    {items.map((hit) => {
                      flatIndex++;
                      const idx = flatIndex;
                      return (
                        <button key={`${hit.type}-${hit.slug}`} className={`palette-hit${idx === selected ? " selected" : ""}`} onClick={() => go(hit)} onMouseEnter={() => setSelected(idx)}>
                          {hit.coverUrl ? (
                            <img src={resolveMedia(hit.coverUrl) ?? undefined} alt="" />
                          ) : (
                            <span className="palette-hit-ph">{hit.type.slice(0, 3).toUpperCase()}</span>
                          )}
                          <span style={{ minWidth: 0, flex: 1 }}>
                            <b>{hit.title}</b>
                            <span>{hit.excerpt ?? ""}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="palette-footer">
              <span>↑↓ navigate</span>
              <span>↵ open</span>
              <span style={{ marginLeft: "auto" }}>{hits.length > 0 ? `${hits.length} result${hits.length === 1 ? "" : "s"}` : siteUrl().replace(/^https?:\/\//, "")}</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
