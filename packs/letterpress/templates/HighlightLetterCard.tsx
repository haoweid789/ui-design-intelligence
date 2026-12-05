"use client";

import { useState } from "react";
import { ArrowCounterClockwise, Highlighter, PenNib } from "@phosphor-icons/react";

export interface HighlightLetterCardProps {
  issueStamp?: string;
  dateLabel?: string;
  headline?: string;
  leadParagraph?: string;
  highlightedClause?: string;
  closingParagraph?: string;
  authorName?: string;
  authorRole?: string;
  readersCount?: number;
  initialHighlightsOn?: boolean;
  className?: string;
}

/**
 * Flagship Letterpress editorial letter sheet featuring layered paper edges,
 * toggleable hard-edged yellow highlighter wash, and replayable SVG ink signature.
 */
export function HighlightLetterCard({
  issueStamp = "ISSUE NO. 042 · AUTUMN LETTER",
  dateLabel = "Oct 14, 2026",
  headline = "Write fewer updates, say what actually matters.",
  leadParagraph = "Most software tools reward immediate replies over clear thinking. Across Northstar Press we moved our weekly product reviews onto single-page letters—plain sentences set on warm paper, where ",
  highlightedClause = "every key decision sits inside one calm sheet instead of forty chat notifications.",
  closingParagraph = "Teams read at their own pace, mark the two clauses that shape next week, and close the tab with their afternoon still intact.",
  authorName = "CLARA SATO",
  authorRole = "Editorial Lead · Northstar Press",
  readersCount = 1284,
  initialHighlightsOn = true,
  className = "",
}: HighlightLetterCardProps) {
  const [highlightsOn, setHighlightsOn] = useState(initialHighlightsOn);
  const [signatureKey, setSignatureKey] = useState(0);

  return (
    <div className={`relative ${className}`.trim()}>
      {/* Offset backing sheets for subtle stacked-paper craft */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 -bottom-2 top-3 rounded-[12px] border border-[var(--border)] bg-[var(--lp-linen)]"
      />

      <article className="lp-sheet lp-page-settle relative z-10 overflow-hidden bg-[var(--card)] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)] tabular-nums">
              {issueStamp}
            </span>
            <span className="text-[var(--border)]" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
              {dateLabel}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setHighlightsOn((prev) => !prev)}
              aria-pressed={highlightsOn}
              className={`inline-flex items-center gap-1.5 rounded-[6px] border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                highlightsOn
                  ? "border-[var(--lp-highlight-ink)]/20 bg-[var(--lp-highlight)] text-[var(--lp-highlight-ink)]"
                  : "border-[var(--border)] bg-[var(--muted)]/60 text-[var(--foreground)] hover:bg-[var(--muted)]"
              }`}
            >
              <Highlighter className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{highlightsOn ? "Marker on" : "Marker off"}</span>
            </button>
            <button
              type="button"
              onClick={() => setSignatureKey((k) => k + 1)}
              aria-label="Replay calligraphic signature"
              className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-xs font-medium text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
            >
              <ArrowCounterClockwise className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign</span>
            </button>
          </div>
        </div>

        <h2 className="lp-display mt-5 text-[28px] font-normal leading-[1.14] tracking-[-0.02em] text-[var(--foreground)] sm:text-[36px]">
          {headline}
        </h2>

        <div className="mt-4 max-w-[64ch] space-y-3.5 text-[15.5px] leading-[1.68] text-[var(--lp-ink-soft)]">
          <p>
            {leadParagraph}
            <mark
              className={
                highlightsOn
                  ? "lp-mark"
                  : "bg-transparent font-semibold text-[var(--foreground)]"
              }
            >
              {highlightedClause}
            </mark>
          </p>
          <p>{closingParagraph}</p>
        </div>

        <footer className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-[var(--border)] pt-5">
          <div>
            <svg
              key={signatureKey}
              viewBox="0 0 210 44"
              width={168}
              height={35}
              role="img"
              aria-label={`Handwritten signature of ${authorName}`}
              className="text-[var(--foreground)]"
            >
              <path
                className="lp-signature-path"
                d="M10 31 C 22 9, 34 7, 36 25 C 38 35, 48 16, 58 24 C 66 30, 74 12, 86 24 C 95 33, 108 18, 122 23 C 138 28, 152 15, 168 22 C 180 27, 192 20, 200 17"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--foreground)]">
              {authorName}
            </p>
            <p className="text-xs text-[var(--muted-foreground)]">{authorRole}</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border)] bg-[var(--app-bg)] px-2.5 py-1 font-mono text-[11px] tabular-nums text-[var(--foreground)]">
              <PenNib className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              {readersCount.toLocaleString("en-US")} readers
            </span>
          </div>
        </footer>
      </article>
    </div>
  );
}
