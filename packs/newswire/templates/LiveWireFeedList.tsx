"use client";

import { useMemo, useState } from "react";
import { BookmarkSimple, Clock, Globe } from "@phosphor-icons/react";
import { StatusBadge, type WireStatusVariant } from "./StatusBadge";

export interface WireDispatchItem {
  id: string;
  timeUtc: string;
  minutesAgo: number;
  desk: string;
  bureau: string;
  headline: string;
  summary: string;
  correspondent: string;
  status: WireStatusVariant;
}

export interface LiveWireFeedListProps {
  dispatches: WireDispatchItem[];
  desks?: string[];
  savedIds?: string[];
  onToggleSave?: (id: string) => void;
  onSelectDispatch?: (dispatch: WireDispatchItem) => void;
  headlineScale?: "standard" | "large";
}

/**
 * Chronological Live Wire stream with continuous left timeline rail,
 * crimson active beacons, region filter chips, and save toggles.
 */
export function LiveWireFeedList({
  dispatches,
  desks = ["All", "World", "Economy", "Tech", "Climate"],
  savedIds = [],
  onToggleSave,
  onSelectDispatch,
  headlineScale = "standard",
}: LiveWireFeedListProps) {
  const [selectedDesk, setSelectedDesk] = useState<string>("All");

  const filtered = useMemo(() => {
    if (selectedDesk === "All") return dispatches;
    return dispatches.filter((item) => item.desk === selectedDesk);
  }, [dispatches, selectedDesk]);

  return (
    <section aria-label="Chronological live wire" className="w-full">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--nw-rule-ink)] pb-3">
        <h2 className="nw-section-eyebrow">Live Wire Dispatches</h2>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by desk">
          {desks.map((desk) => {
            const active = selectedDesk === desk;
            return (
              <button
                key={desk}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedDesk(desk)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[var(--nw-action-pill)] text-[var(--nw-action-pill-ink)]"
                    : "border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                }`}
              >
                {desk}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-6 text-center">
          <p className="text-sm font-semibold text-[var(--foreground)]">
            No dispatches filed under {selectedDesk} right now.
          </p>
          <button
            type="button"
            onClick={() => setSelectedDesk("All")}
            className="mt-3 cursor-pointer rounded-full bg-[var(--nw-action-pill)] px-4 py-1.5 text-xs font-semibold text-[var(--nw-action-pill-ink)]"
          >
            Reset desk filter
          </button>
        </div>
      ) : (
        <ol className="relative ml-2 border-l border-[var(--nw-rail)] pl-6">
          {filtered.map((item, idx) => {
            const isRecent = item.minutesAgo <= 15 || item.status === "live" || item.status === "breaking";
            const isSaved = savedIds.includes(item.id);
            return (
              <li
                key={item.id}
                style={{ "--nw-delay": `${Math.min(idx * 35, 210)}ms` } as React.CSSProperties}
                className="nw-headline-enter relative border-b border-[var(--border)] py-4 last:border-b-0"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[29px] top-5 h-2.5 w-2.5 rounded-full border-2 border-[var(--background)] ${
                    isRecent ? "nw-live-dot bg-[var(--primary)]" : "bg-[var(--nw-rail)]"
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge variant={item.status} />
                    <span className="nw-tabular inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--nw-faint)]">
                      <Clock size={12} aria-hidden="true" />
                      {item.timeUtc}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase text-[var(--muted-foreground)]">
                      <Globe size={12} aria-hidden="true" />
                      {item.bureau}
                    </span>
                    <span className="rounded-[var(--radius-xs)] bg-[var(--surface)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--muted-foreground)]">
                      {item.desk}
                    </span>
                  </div>

                  {onToggleSave && (
                    <button
                      type="button"
                      onClick={() => onToggleSave(item.id)}
                      aria-pressed={isSaved}
                      aria-label={isSaved ? `Remove ${item.headline} from saved` : `Save ${item.headline}`}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        isSaved
                          ? "border-[var(--nw-action-pill)] bg-[var(--nw-action-pill)] text-[var(--nw-action-pill-ink)]"
                          : "border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      <BookmarkSimple size={12} weight={isSaved ? "fill" : "regular"} aria-hidden="true" />
                      {isSaved ? "Saved" : "Save"}
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectDispatch?.(item)}
                  className={`mt-2 block w-full cursor-pointer text-left font-bold tracking-tight text-[var(--foreground)] transition-colors hover:text-[var(--primary)] ${
                    headlineScale === "large" ? "text-xl leading-snug" : "text-base leading-snug"
                  }`}
                >
                  {item.headline}
                </button>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--nw-ink-body)]">
                  {item.summary}
                </p>
                <p className="mt-2 font-mono text-[11px] text-[var(--nw-faint)]">
                  Filed by {item.correspondent} · {item.id}
                </p>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
