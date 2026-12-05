"use client";

import { useState, type FormEvent } from "react";
import { PaperPlaneTilt, WarningCircle } from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export type CheckinPaperStock = "mint" | "lilac" | "peach" | "sky";

export interface CheckinEntry {
  id: string;
  author: string;
  role: string;
  timestamp: string;
  topic: string;
  headline: string;
  body: string;
  highlight?: string;
  stock: CheckinPaperStock;
}

export interface ProjectCheckinFeedProps {
  initialEntries?: readonly CheckinEntry[];
  showHighlights?: boolean;
  onPostEntry?: (entry: CheckinEntry) => void;
}

const DEFAULT_ENTRIES: readonly CheckinEntry[] = [
  {
    id: "LP-108",
    author: "Devon Park",
    role: "Design Systems",
    timestamp: "Today · 09:40",
    topic: "Handbook",
    headline: "Finalized paper margin rules for long-form exports",
    body: "Adjusted print and web line heights so two-page letters break naturally without orphan headings. ",
    highlight: "All studio letters now default to 64ch measure.",
    stock: "mint",
  },
  {
    id: "LP-107",
    author: "Hannah Okafor",
    role: "Product Writing",
    timestamp: "Yesterday · 16:15",
    topic: "Release Note",
    headline: "Autumn reader digest shipped to 1,284 subscribers",
    body: "Zero layout shifts across narrow mobile viewports and faster keyboard jump-to-section navigation. ",
    highlight: "Reader completion rose 18% after removing sidebar noise.",
    stock: "peach",
  },
  {
    id: "LP-106",
    author: "Tomas Lind",
    role: "Operations",
    timestamp: "Oct 12 · 11:05",
    topic: "Check-in",
    headline: "Quiet Fridays extended through Q4",
    body: "No recurring status calls before noon on Fridays—post your weekly studio check-in card instead.",
    stock: "sky",
  },
];

const STOCK_SURFACE_VAR: Record<CheckinPaperStock, string> = {
  mint: "var(--lp-pastel-mint)",
  lilac: "var(--lp-pastel-lilac)",
  peach: "var(--lp-pastel-peach)",
  sky: "var(--lp-pastel-sky)",
};

const STOCK_CYCLE: readonly CheckinPaperStock[] = ["mint", "lilac", "peach", "sky"];

/**
 * Pastel stationery async check-in feed with inline validated composer.
 */
export function ProjectCheckinFeed({
  initialEntries = DEFAULT_ENTRIES,
  showHighlights = true,
  onPostEntry,
}: ProjectCheckinFeedProps) {
  const [entries, setEntries] = useState<CheckinEntry[]>([...initialEntries]);
  const [headline, setHeadline] = useState("");
  const [body, setBody] = useState("");
  const [stock, setStock] = useState<CheckinPaperStock>("lilac");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanHeadline = headline.trim();
    const cleanBody = body.trim();

    if (!cleanHeadline) {
      setError("Add a short headline before posting your check-in.");
      return;
    }

    const nextEntry: CheckinEntry = {
      id: `LP-${109 + entries.length}`,
      author: "Priya Nair",
      role: "Editorial Desk",
      timestamp: "Just now",
      topic: "Check-in",
      headline: cleanHeadline,
      body: cleanBody || "Logged async update for the weekly studio sheet.",
      highlight: cleanBody ? cleanHeadline : undefined,
      stock,
    };

    setEntries((prev) => [nextEntry, ...prev]);
    onPostEntry?.(nextEntry);
    setHeadline("");
    setBody("");
    setError(null);
    const nextIdx = (STOCK_CYCLE.indexOf(stock) + 1) % STOCK_CYCLE.length;
    setStock(STOCK_CYCLE[nextIdx]);
  }

  return (
    <div className="space-y-5">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="lp-sheet bg-[var(--card)] p-5"
        aria-label="Post a studio check-in"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            New Pastel Check-in
          </p>
          <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Note paper tint">
            {STOCK_CYCLE.map((option) => {
              const active = stock === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setStock(option)}
                  className={`inline-flex items-center gap-1 rounded-[6px] border px-2 py-0.5 text-[11px] capitalize transition-colors cursor-pointer ${
                    active
                      ? "border-[var(--accent)] bg-[var(--lp-surface-selected)] font-semibold text-[var(--foreground)]"
                      : "border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)]"
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full border border-[var(--input)]"
                    style={{ backgroundColor: STOCK_SURFACE_VAR[option] }}
                    aria-hidden="true"
                  />
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3 space-y-2.5">
          <div>
            <label htmlFor="lp-checkin-headline" className="sr-only">
              Check-in headline
            </label>
            <input
              id="lp-checkin-headline"
              type="text"
              value={headline}
              onChange={(e) => {
                setHeadline(e.target.value);
                if (error) setError(null);
              }}
              placeholder="What moved forward today?"
              className="w-full rounded-[8px] border border-[var(--input)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="lp-checkin-body" className="sr-only">
              Check-in details
            </label>
            <textarea
              id="lp-checkin-body"
              rows={2}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Share two plain sentences of context for the team..."
              className="w-full resize-none rounded-[8px] border border-[var(--input)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-[var(--lp-destructive-ink)]"
          >
            <WarningCircle className="h-4 w-4 shrink-0 text-[var(--destructive)]" aria-hidden="true" />
            {error}
          </p>
        )}

        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
            {entries.length} check-ins in feed
          </span>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-foreground)] transition-opacity hover:opacity-92 cursor-pointer"
          >
            <PaperPlaneTilt className="h-3.5 w-3.5" aria-hidden="true" />
            Publish check-in
          </button>
        </div>
      </form>

      <ol className="space-y-3.5">
        {entries.map((entry) => (
          <li
            key={entry.id}
            className="lp-pastel-fade rounded-[12px] border border-[var(--border)] p-5"
            style={{ backgroundColor: STOCK_SURFACE_VAR[entry.stock] }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-[var(--foreground)]">{entry.author}</span>
                <span className="text-[var(--muted-foreground)]">{entry.role}</span>
                <span className="font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
                  · {entry.timestamp}
                </span>
              </div>
              <StatusBadge tone="published" label={entry.topic} />
            </div>

            <h3 className="mt-2.5 text-[16px] font-semibold tracking-[-0.015em] text-[var(--foreground)]">
              {entry.headline}
            </h3>
            <p className="mt-1.5 text-sm leading-[1.65] text-[var(--lp-ink-soft)]">
              {entry.body}
              {entry.highlight && (
                <mark
                  className={
                    showHighlights
                      ? "lp-mark"
                      : "bg-transparent font-semibold text-[var(--foreground)]"
                  }
                >
                  {entry.highlight}
                </mark>
              )}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
