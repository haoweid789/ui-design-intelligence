"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Funnel,
  MagnifyingGlass,
  Star,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type EditorialBadgeTone } from "./StatusBadge";

export type StreamTileTone = "default" | "mint" | "violet" | "spotlight";

export interface StoryStreamEntry {
  id: string;
  timestamp: string;
  category: string;
  kicker: string;
  headline: string;
  deck: string;
  author: string;
  readTime: string;
  permalink: string;
  statusLabel?: string;
  statusTone?: EditorialBadgeTone;
  tileTone?: StreamTileTone;
}

const DEFAULT_STORIES: StoryStreamEntry[] = [
  {
    id: "bs-101",
    timestamp: "14:42 UTC",
    category: "Hardware",
    kicker: "SILICON BRIEF",
    headline: "Kestrel M4 workstation cards cut local inference draw by 41 percent",
    deck: "Benchmarks from our thermal chamber show sustained 118 tokens per second inside a single-slot chassis.",
    author: "Mara Chen",
    readTime: "4 MIN",
    permalink: "https://broadsheet.example.com/dispatches/kestrel-m4-thermal",
    statusLabel: "LIVE WIRE",
    statusTone: "live",
    tileTone: "default",
  },
  {
    id: "bs-102",
    timestamp: "13:55 UTC",
    category: "AI",
    kicker: "DEEP DIVE",
    headline: "Inside the headless editorial graph powering ten million daily push updates",
    deck: "Why structured block schemas replaced legacy monolith pages across independent tech newsrooms.",
    author: "Devon Alverez",
    readTime: "7 MIN",
    permalink: "https://broadsheet.example.com/dispatches/headless-editorial-graph",
    statusLabel: "EXCLUSIVE",
    statusTone: "exclusive",
    tileTone: "violet",
  },
  {
    id: "bs-103",
    timestamp: "12:18 UTC",
    category: "Reviews",
    kicker: "FIELD REVIEW",
    headline: "Vesper Pocket Synth earns 9.2 for tactile encoders and zero-latency MIDI",
    deck: "Machined aluminum dials and a high-contrast monochrome screen make it the portable synth to beat.",
    author: "Tessa Lindholm",
    readTime: "6 MIN",
    permalink: "https://broadsheet.example.com/reviews/vesper-pocket-synth",
    statusLabel: "SCORE 9.2",
    statusTone: "review",
    tileTone: "mint",
  },
  {
    id: "bs-104",
    timestamp: "10:40 UTC",
    category: "Policy",
    kicker: "REGULATION",
    headline: "Arbor Municipal Fiber coalition opens 10 Gbps dark-fiber leases to indie ISPs",
    deck: "New open-access peering rules require transparent uptime logs and standardized hardware diagnostics.",
    author: "Soren Patel",
    readTime: "5 MIN",
    permalink: "https://broadsheet.example.com/dispatches/arbor-open-fiber",
    statusLabel: "UPDATED",
    statusTone: "neutral",
    tileTone: "default",
  },
];

const CATEGORIES = ["All", "Hardware", "AI", "Reviews", "Policy"];

/**
 * Chronological Broadsheet StoryStream vertical feed with 1px dashed ultraviolet rail,
 * mono uppercase timestamps, color-block tiles, live bookmarking, and safe clipboard copy.
 */
export function StoryStreamTimeline({
  entries = DEFAULT_STORIES,
  categories = CATEGORIES,
  selectedId,
  onSelectStory,
}: {
  entries?: StoryStreamEntry[];
  categories?: string[];
  selectedId?: string;
  onSelectStory?: (entry: StoryStreamEntry) => void;
}) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({ "bs-101": true });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [clipboardNotice, setClipboardNotice] = useState<string | null>(null);
  const [lastSnappedId, setLastSnappedId] = useState<string | null>(null);

  const filtered = entries.filter((entry) => {
    const matchesCategory = activeCategory === "All" || entry.category === activeCategory;
    const matchesSaved = !savedOnly || Boolean(savedIds[entry.id]);
    const needle = query.trim().toLowerCase();
    const matchesQuery =
      !needle ||
      `${entry.headline} ${entry.deck} ${entry.kicker} ${entry.author} ${entry.category}`
        .toLowerCase()
        .includes(needle);
    return matchesCategory && matchesSaved && matchesQuery;
  });

  const savedCount = Object.values(savedIds).filter(Boolean).length;

  function toggleBookmark(id: string) {
    setSavedIds((prev) => {
      const nextSaved = !prev[id];
      if (nextSaved) setLastSnappedId(id);
      return { ...prev, [id]: nextSaved };
    });
  }

  async function copyPermalink(entry: StoryStreamEntry) {
    setClipboardNotice(null);
    try {
      if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(entry.permalink);
      setCopiedId(entry.id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === entry.id ? null : cur));
      }, 1800);
    } catch {
      setClipboardNotice(`Clipboard blocked — copy URL manually: ${entry.permalink}`);
    }
  }

  function resetFilters() {
    setActiveCategory("All");
    setQuery("");
    setSavedOnly(false);
  }

  function getTileSurfaceClasses(tone: StreamTileTone = "default", isSelected: boolean): string {
    if (tone === "mint") {
      return `border-[var(--bs-tile-mint)] bg-[var(--bs-tile-mint)] text-[var(--bs-tile-mint-ink)] ${
        isSelected ? "bs-tile-pop" : ""
      }`;
    }
    if (tone === "violet") {
      return `border-[var(--bs-tile-violet)] bg-[var(--bs-tile-violet)] text-[var(--bs-tile-violet-ink)] ${
        isSelected ? "bs-tile-pop" : ""
      }`;
    }
    if (tone === "spotlight") {
      return `border-[var(--bs-border-strong)] bg-[var(--bs-tile-spotlight)] text-[var(--bs-tile-spotlight-ink)] ${
        isSelected ? "bs-tile-pop" : ""
      }`;
    }
    return `bs-story-tile ${isSelected ? "bs-tile-pop border-[var(--primary)]" : ""}`;
  }

  return (
    <section aria-label="Chronological StoryStream feed" className="space-y-5">
      {/* Editorial Filter & Search Toolbar */}
      <div className="flex flex-col gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter stream by desk">
            <span className="mr-1 inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
              <Funnel className="h-3.5 w-3.5" aria-hidden="true" />
              <span>DESK</span>
            </span>
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`bs-category-pill px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.09em] cursor-pointer ${
                    active
                      ? "bs-pill-shift border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:border-[var(--bs-border-strong)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-pressed={savedOnly}
            onClick={() => setSavedOnly((v) => !v)}
            className={`bs-category-pill inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.09em] tabular-nums cursor-pointer ${
              savedOnly
                ? "border-[var(--highlight)] bg-[var(--highlight)] text-[var(--highlight-foreground)]"
                : "border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:border-[var(--highlight)] hover:text-[var(--foreground)]"
            }`}
          >
            <Star className="h-3.5 w-3.5" weight={savedOnly ? "fill" : "regular"} aria-hidden="true" />
            <span>Saved ({savedCount})</span>
          </button>
        </div>

        <div className="relative">
          <MagnifyingGlass
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter StoryStream dispatches"
            placeholder="Filter dispatches by headline, author, or beat..."
            className="w-full rounded-[var(--radius-input)] border border-[var(--input)] bg-[var(--background)] py-2 pl-9 pr-9 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear stream search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {clipboardNotice && (
          <div
            role="status"
            className="rounded-[var(--radius-sm)] border border-[var(--warning-border)] bg-[var(--warning-wash)] px-3 py-2 font-mono text-[11px] text-[var(--warning)]"
          >
            {clipboardNotice}
          </div>
        )}
      </div>

      {/* Empty Stream State */}
      {filtered.length === 0 ? (
        <div className="rounded-[var(--radius)] border border-dashed border-[var(--bs-border-strong)] bg-[var(--surface)] p-8 text-center space-y-3">
          <p className="bs-display text-xl font-bold text-[var(--foreground)]">
            No dispatches match that filter.
          </p>
          <p className="text-sm text-[var(--muted-foreground)]">
            Clear your search query or return to the full chronological StoryStream wire.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="bs-btn-primary inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.09em] cursor-pointer"
          >
            Reset Stream Filters
          </button>
        </div>
      ) : (
        <ol className="relative space-y-4 border-l border-dashed border-[var(--bs-rail)] pl-4 sm:pl-6">
          {filtered.map((entry) => {
            const isSaved = Boolean(savedIds[entry.id]);
            const isSelected = selectedId === entry.id;
            const isColorBlock = entry.tileTone && entry.tileTone !== "default";
            const isCopied = copiedId === entry.id;

            return (
              <li key={entry.id} className="relative">
                {/* Timeline Spine Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[21px] sm:-left-[29px] top-6 h-2.5 w-2.5 rounded-full border border-[var(--bs-rail)] bg-[var(--primary)]"
                />

                <article
                  className={`rounded-[var(--radius)] border p-5 sm:p-6 ${getTileSurfaceClasses(
                    entry.tileTone,
                    isSelected,
                  )}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <time
                        className={`bs-mono-caps text-[11px] font-semibold ${
                          isColorBlock ? "opacity-85" : "text-[var(--muted-foreground)]"
                        }`}
                      >
                        {entry.timestamp}
                      </time>
                      <span
                        className={`bs-mono-caps text-[11px] font-bold ${
                          isColorBlock ? "underline underline-offset-4" : "text-[var(--primary)]"
                        }`}
                      >
                        {entry.kicker}
                      </span>
                      {entry.statusLabel && !isColorBlock && (
                        <StatusBadge
                          label={entry.statusLabel}
                          tone={entry.statusTone ?? "neutral"}
                        />
                      )}
                      {entry.statusLabel && isColorBlock && (
                        <span className="rounded-full border border-current px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.09em] tabular-nums">
                          {entry.statusLabel}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => copyPermalink(entry)}
                        aria-label={`Copy link for ${entry.headline}`}
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-full border cursor-pointer transition-colors ${
                          isColorBlock
                            ? "border-current/40 hover:border-current"
                            : "border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--foreground)]"
                        }`}
                      >
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        aria-pressed={isSaved}
                        aria-label={
                          isSaved ? `Remove bookmark for ${entry.headline}` : `Bookmark ${entry.headline}`
                        }
                        onClick={() => toggleBookmark(entry.id)}
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-full border cursor-pointer transition-colors ${
                          lastSnappedId === entry.id && isSaved ? "bs-bookmark-snap" : ""
                        } ${
                          isColorBlock
                            ? "border-current/40 hover:border-current"
                            : isSaved
                              ? "border-[var(--primary)] bg-[var(--accent-wash)] text-[var(--primary)]"
                              : "border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--foreground)]"
                        }`}
                      >
                        <Star
                          className="h-3.5 w-3.5"
                          weight={isSaved ? "fill" : "regular"}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectStory?.(entry)}
                    className="mt-3 block w-full text-left cursor-pointer group"
                  >
                    <h3
                      className={`bs-display text-xl sm:text-2xl font-bold leading-[1.08] tracking-[-0.025em] ${
                        isColorBlock ? "group-hover:underline" : "bs-story-headline"
                      }`}
                    >
                      {entry.headline}
                    </h3>
                  </button>

                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isColorBlock ? "opacity-90" : "text-[var(--bs-ink-secondary)]"
                    }`}
                  >
                    {entry.deck}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-current/15 pt-3">
                    <div
                      className={`bs-mono-caps flex items-center gap-2 text-[10.5px] font-medium ${
                        isColorBlock ? "opacity-85" : "text-[var(--muted-foreground)]"
                      }`}
                    >
                      <span>BY {entry.author}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.readTime}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectStory?.(entry)}
                      className={`bs-arrow-cta inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.09em] cursor-pointer ${
                        isColorBlock ? "" : "text-[var(--primary)] hover:text-[var(--bs-link-hover)]"
                      }`}
                    >
                      <span>Read Dispatch</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
