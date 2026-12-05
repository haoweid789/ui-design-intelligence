"use client";

import { useEffect, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Globe,
  Quotes,
  X,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface CitationSource {
  id: number;
  title: string;
  domain: string;
  publishedAt: string;
  excerpt: string;
  verified?: boolean;
  url?: string;
}

export interface GroundedParagraph {
  id: string;
  heading?: string;
  text: string;
  citations: readonly number[];
}

export interface CitationThreadPanelProps {
  question?: string;
  retrievalSeconds?: number;
  citationStyle?: "numeric" | "domain";
  sources?: readonly CitationSource[];
  paragraphs?: readonly GroundedParagraph[];
  followUps?: readonly string[];
  onSelectFollowUp?: (question: string) => void;
}

const DEFAULT_SOURCES: readonly CitationSource[] = [
  {
    id: 1,
    title: "2026 Utility-Scale Storage Cost Benchmark & Cycle Degradation",
    domain: "arbor.example.com",
    publishedAt: "2026-09-14",
    excerpt:
      "Four-hour lithium iron phosphate (LFP) installations reached a median installed capital cost of $218/kWh across 14 regional transmission queues in Q3 2026.",
    verified: true,
    url: "https://arbor.example.com/reports/storage-2026",
  },
  {
    id: 2,
    title: "Grid-Forming Inverter Performance in Municipal Microgrids",
    domain: "kestrel.example.com",
    publishedAt: "2026-08-29",
    excerpt:
      "Sodium-ion demonstration feeders delivered 94.2% round-trip efficiency at -10°C ambient operation, cutting auxiliary enclosure heating demand by 38%.",
    verified: true,
    url: "https://kestrel.example.com/papers/cold-climate-storage",
  },
  {
    id: 3,
    title: "Interconnection Queue Reform and Storage Dispatch Telemetry",
    domain: "helios.example.com",
    publishedAt: "2026-10-02",
    excerpt:
      "Clustered transmission studies shortened median battery interconnection timelines from 46 months to 29 months across participating public utilities.",
    verified: true,
    url: "https://helios.example.com/filings/queue-telemetry",
  },
];

const DEFAULT_PARAGRAPHS: readonly GroundedParagraph[] = [
  {
    id: "p-cost",
    text: "Utility-scale lithium iron phosphate (LFP) installations continue to set the baseline for four-hour municipal storage procurement, reaching a median turnkey cost of $218/kWh in Q3 2026.",
    citations: [1],
  },
  {
    id: "p-climate",
    heading: "Cold-Climate Operating Margin",
    text: "In northern service territories, sodium-ion pilot deployments narrow total lifecycle cost gaps by preserving 94.2% round-trip efficiency at -10°C while trimming thermal conditioning loads by 38%.",
    citations: [2],
  },
  {
    id: "p-queue",
    heading: "Interconnection Cadence",
    text: "Clustered grid-study reforms have compressed battery interconnection schedules from 46 months to 29 months, allowing utilities to pair shorter hardware procurement cycles with verifiable dispatch telemetry.",
    citations: [1, 3],
  },
];

const DEFAULT_FOLLOW_UPS: readonly string[] = [
  "Compare 20-year augmentation schedules for LFP and sodium-ion packs",
  "Summarize regional fire-code setbacks for urban battery enclosures",
];

/**
 * Grounded Clarity answer brief pairing a horizontal source verification shelf with
 * <= 68ch synthesized reading prose, synchronized [1]..[n] inline citation pills,
 * an Escape-dismissible passage inspector, and accessible Copy confirmation.
 */
export function CitationThreadPanel({
  question = "How do utility-scale LFP and sodium-ion battery storage economics compare in 2026?",
  retrievalSeconds = 1.14,
  citationStyle = "numeric",
  sources = DEFAULT_SOURCES,
  paragraphs = DEFAULT_PARAGRAPHS,
  followUps = DEFAULT_FOLLOW_UPS,
  onSelectFollowUp,
}: CitationThreadPanelProps) {
  const [selectedSourceId, setSelectedSourceId] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const activeSource = sources.find((src) => src.id === selectedSourceId) ?? null;

  useEffect(() => {
    if (selectedSourceId === null) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.stopPropagation();
        setSelectedSourceId(null);
      }
    }
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [selectedSourceId]);

  async function handleCopyBrief() {
    const body = paragraphs
      .map((p) => {
        const citeText = p.citations.map((id) => `[${id}]`).join("");
        return `${p.heading ? `${p.heading}\n` : ""}${p.text} ${citeText}`;
      })
      .join("\n\n");
    const refs = sources
      .map((s) => `[${s.id}] ${s.title} — ${s.domain} (${s.publishedAt})`)
      .join("\n");
    const fullText = `${question}\n\n${body}\n\nSources:\n${refs}`;

    try {
      await navigator.clipboard?.writeText(fullText);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; still provide user feedback.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <article className="mx-auto w-full max-w-[760px] space-y-6">
      <header className="space-y-3 border-b border-[var(--border)] pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge
              label={`${sources.length} primary sources · ${retrievalSeconds.toFixed(2)}s`}
              tone="verified"
            />
          </div>

          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface)]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
                <span>Copied with citations</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[var(--muted-foreground)]" aria-hidden="true" />
                <span>Copy brief</span>
              </>
            )}
          </button>
        </div>

        <h1 className="cl-display text-[28px] leading-[1.18] text-[var(--foreground)] sm:text-[34px]">
          {question}
        </h1>

        <span role="status" aria-live="polite" className="sr-only">
          {copied ? `Copied brief with ${sources.length} citations.` : ""}
        </span>
      </header>

      <section aria-labelledby="clarity-sources-heading" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2
            id="clarity-sources-heading"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]"
          >
            <BookOpen className="h-3.5 w-3.5 text-[var(--cl-accent-ink)]" aria-hidden="true" />
            <span>Grounded Sources ({sources.length})</span>
          </h2>
          {activeSource && (
            <span className="font-mono text-[11px] text-[var(--cl-accent-ink)] cl-tabular">
              Inspecting [{activeSource.id}]
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {sources.map((source, idx) => {
            const isSelected = source.id === selectedSourceId;
            return (
              <button
                key={source.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedSourceId((prev) => (prev === source.id ? null : source.id))
                }
                style={{ "--cl-delay": `${Math.min(idx * 45, 225)}ms` } as CSSProperties}
                className={`cl-surface-card cl-source-card flex flex-col justify-between p-3.5 text-left ${
                  isSelected
                    ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/25"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--muted-foreground)] cl-tabular">
                    <Globe className="h-3.5 w-3.5 shrink-0 text-[var(--cl-accent-ink)]" aria-hidden="true" />
                    <span className="truncate">{source.domain}</span>
                  </span>
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--cl-accent-soft)] px-1.5 font-mono text-[10px] font-semibold text-[var(--cl-accent-ink)] cl-tabular">
                    {source.id}
                  </span>
                </div>

                <div className="mt-2 line-clamp-2 text-[13.5px] font-medium leading-snug text-[var(--foreground)]">
                  {source.title}
                </div>

                <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-[var(--muted-foreground)] cl-tabular">
                  <span>{source.publishedAt}</span>
                  {source.verified && (
                    <span className="text-[var(--success)]">Primary</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {activeSource && (
          <div
            role="region"
            aria-label={`Source ${activeSource.id} passage excerpt`}
            className="cl-focus-settle rounded-[var(--radius)] border border-[var(--cl-accent-border)] bg-[var(--card)] p-4 shadow-[var(--cl-shadow-card)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <Quotes className="h-4 w-4 shrink-0 text-[var(--cl-accent-ink)]" aria-hidden="true" />
                <span className="text-xs font-medium text-[var(--foreground)]">
                  [{activeSource.id}] {activeSource.title}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close source excerpt inspector"
                onClick={() => setSelectedSourceId(null)}
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius-xs)] text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--cl-ink-secondary)]">
              &ldquo;{activeSource.excerpt}&rdquo;
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--muted-foreground)] cl-tabular">
              <span>
                {activeSource.domain} · Published {activeSource.publishedAt}
              </span>
              {activeSource.url && (
                <a
                  href={activeSource.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--cl-accent-ink)] underline-offset-2 hover:underline"
                >
                  <span>Open source</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}
      </section>

      <section aria-label="Synthesized answer" className="max-w-[68ch] space-y-5">
        {paragraphs.map((para, idx) => (
          <div
            key={para.id}
            style={{ "--cl-delay": `${Math.min(idx * 60, 240)}ms` } as CSSProperties}
            className="cl-answer-stream space-y-1.5"
          >
            {para.heading && (
              <h3 className="text-lg font-medium tracking-[-0.015em] text-[var(--foreground)]">
                {para.heading}
              </h3>
            )}
            <p className="text-[16px] leading-[1.65] text-[var(--cl-ink-secondary)]">
              {para.text}{" "}
              <span className="inline-flex flex-wrap items-center gap-1 align-baseline">
                {para.citations.map((cid, cIdx) => {
                  const matched = sources.find((s) => s.id === cid);
                  const active = selectedSourceId === cid;
                  const chipLabel =
                    citationStyle === "domain" && matched ? matched.domain : `${cid}`;
                  return (
                    <button
                      key={cid}
                      type="button"
                      aria-pressed={active}
                      aria-label={
                        matched
                          ? `Inspect source ${cid}: ${matched.title}`
                          : `Inspect source ${cid}`
                      }
                      onClick={() =>
                        setSelectedSourceId((prev) => (prev === cid ? null : cid))
                      }
                      style={{ "--cl-delay": `${Math.min(cIdx * 35, 175)}ms` } as CSSProperties}
                      className={`cl-citation-pill cl-citation-chip px-2 py-0.5 text-[11px] font-semibold ${
                        active
                          ? "bg-[var(--accent)] text-[var(--accent-foreground)]"
                          : ""
                      }`}
                    >
                      {chipLabel}
                    </button>
                  );
                })}
              </span>
            </p>
          </div>
        ))}
      </section>

      {followUps.length > 0 && (
        <section
          aria-label="Related follow-up inquiries"
          className="border-t border-[var(--border)] pt-5"
        >
          <div className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            Related follow-ups
          </div>
          <div className="space-y-1.5">
            {followUps.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => onSelectFollowUp?.(item)}
                className="flex w-full items-center justify-between gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-left text-sm text-[var(--foreground)] transition-colors hover:border-[var(--cl-hairline-strong)] hover:bg-[var(--card)]"
              >
                <span>{item}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[var(--cl-accent-ink)]"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
