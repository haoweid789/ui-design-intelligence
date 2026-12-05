"use client";

import { ArrowUpRight, BookmarkSimple, Clock } from "@phosphor-icons/react";
import { StatusBadge, type WireStatusVariant } from "./StatusBadge";

export interface BroadsheetStory {
  id: string;
  desk: string;
  headline: string;
  deck: string;
  bureau: string;
  timeUtc: string;
  correspondent: string;
  status?: WireStatusVariant;
  reads?: number;
}

export interface BroadsheetLeadGridProps {
  leadStory: BroadsheetStory;
  secondaryStories: BroadsheetStory[];
  mostRead: BroadsheetStory[];
  savedIds?: string[];
  onSelectStory?: (story: BroadsheetStory) => void;
  onToggleSave?: (id: string) => void;
}

/**
 * Dense 3-column broadsheet front-page grid:
 * Left Lead Feature + Center Secondary Stack + Right Most-Read Index Box.
 */
export function BroadsheetLeadGrid({
  leadStory,
  secondaryStories,
  mostRead,
  savedIds = [],
  onSelectStory,
  onToggleSave,
}: BroadsheetLeadGridProps) {
  const isLeadSaved = savedIds.includes(leadStory.id);

  return (
    <section aria-label="Front page broadsheet" className="border-t-2 border-[var(--nw-rule-ink)] pt-5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="nw-section-eyebrow">Top Stories</h2>
        <span className="nw-tabular font-mono text-xs text-[var(--nw-faint)]">
          {leadStory.bureau} · {leadStory.timeUtc}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Lead Feature Column */}
        <article className="lg:col-span-5 lg:border-r lg:border-[var(--border)] lg:pr-6">
          <div className="flex items-center gap-2">
            {leadStory.status && <StatusBadge variant={leadStory.status} />}
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--nw-amber-text)]">
              {leadStory.desk}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelectStory?.(leadStory)}
            className="mt-3 block w-full cursor-pointer text-left font-[family-name:var(--font-display)] text-3xl leading-[1.08] tracking-tight text-[var(--foreground)] transition-colors hover:text-[var(--primary)] sm:text-4xl"
          >
            {leadStory.headline}
          </button>

          <p className="mt-3 text-[15px] leading-relaxed text-[var(--nw-ink-body)]">
            {leadStory.deck}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
            <span className="nw-tabular inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--nw-faint)]">
              <Clock size={12} aria-hidden="true" />
              {leadStory.correspondent} · {leadStory.timeUtc}
            </span>
            <div className="flex items-center gap-2">
              {onToggleSave && (
                <button
                  type="button"
                  onClick={() => onToggleSave(leadStory.id)}
                  aria-pressed={isLeadSaved}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] px-3 py-1 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--surface)]"
                >
                  <BookmarkSimple size={13} weight={isLeadSaved ? "fill" : "regular"} aria-hidden="true" />
                  {isLeadSaved ? "Saved" : "Save"}
                </button>
              )}
              <button
                type="button"
                onClick={() => onSelectStory?.(leadStory)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--nw-action-pill)] px-3.5 py-1.5 text-xs font-semibold text-[var(--nw-action-pill-ink)] hover:bg-[var(--nw-action-pill-hover)]"
              >
                Read dispatch
                <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>

        {/* Secondary Dispatch Stack */}
        <div className="divide-y divide-[var(--border)] lg:col-span-4 lg:border-r lg:border-[var(--border)] lg:pr-6">
          {secondaryStories.map((story) => (
            <article key={story.id} className="py-3.5 first:pt-0 last:pb-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                  {story.desk}
                </span>
                <span className="nw-tabular font-mono text-[11px] text-[var(--nw-faint)]">
                  {story.timeUtc}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onSelectStory?.(story)}
                className="mt-1.5 block w-full cursor-pointer text-left text-base font-bold leading-snug tracking-tight text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
              >
                {story.headline}
              </button>
              <p className="mt-1 text-xs leading-relaxed text-[var(--muted-foreground)]">
                {story.deck}
              </p>
            </article>
          ))}
        </div>

        {/* Most Read Index Rail */}
        <aside
          aria-label="Most read dispatches"
          className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 lg:col-span-3"
        >
          <h3 className="nw-section-eyebrow mb-3 text-xs">Most Read</h3>
          <ol className="divide-y divide-[var(--border)]">
            {mostRead.map((story, index) => (
              <li key={story.id} className="flex items-start gap-3 py-3 first:pt-1 last:pb-0">
                <span className="nw-tabular font-mono text-lg font-bold leading-none text-[var(--nw-faint)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => onSelectStory?.(story)}
                    className="block w-full cursor-pointer text-left text-sm font-bold leading-snug text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
                  >
                    {story.headline}
                  </button>
                  {typeof story.reads === "number" && (
                    <span className="nw-tabular mt-1 block font-mono text-[11px] text-[var(--nw-faint)]">
                      {story.reads.toLocaleString("en-US")} reads
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}
