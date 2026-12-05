"use client";

import { ArrowRight } from "@phosphor-icons/react";

export interface EditorialPublication {
  date: string;
  category: string;
  title: string;
  href?: string;
}

const DEFAULT_PUBLICATIONS: readonly EditorialPublication[] = [
  {
    date: "Nov 18, 2026",
    category: "Safety",
    title: "Structured Citation Verification in Long-Horizon Synthesis",
  },
  {
    date: "Oct 29, 2026",
    category: "Research",
    title: "Interpretable Circuits for Sparse Token Routing",
  },
  {
    date: "Oct 04, 2026",
    category: "Policy",
    title: "Standardizing Evaluation Cards for Regulated Workspaces",
  },
];

export interface ResearchSplitEditorialProps {
  publications?: readonly EditorialPublication[];
}

/**
 * Warm alabaster 50/50 editorial spotlight paired with a 1px hairline publication index.
 */
export function ResearchSplitEditorial({
  publications = DEFAULT_PUBLICATIONS,
}: ResearchSplitEditorialProps = {}) {
  return (
    <section className="space-y-8 text-[var(--foreground)]">
      <div className="grid grid-cols-1 gap-6 rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-6 lg:grid-cols-12 lg:p-8">
        <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
          <div className="space-y-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
              Featured Paper
            </span>
            <h3 className="al-display text-2xl leading-snug tracking-[-0.015em] sm:text-3xl">
              Research and products that put human clarity first
            </h3>
            <p className="max-w-[60ch] text-sm leading-relaxed text-[var(--muted-foreground)]">
              Calm warm parchment surfaces, serif display rhythm, and restrained terracotta focal points keep long-form synthesis legible across extended reading sessions.
            </p>
          </div>
          <div>
            <a
              href="#research-index"
              className="al-arrow-cta inline-flex items-center gap-1.5 rounded-full bg-[var(--primary)] px-4 py-2 text-xs font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
            >
              <span>Read the paper</span>
              <ArrowRight className="al-chevron h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-5 lg:col-span-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
            Key Evaluation Benchmarks
          </div>
          <div className="my-4 space-y-2.5 font-mono text-xs tabular-nums">
            <div className="flex justify-between border-b border-[var(--border)] pb-2">
              <span className="text-[var(--muted-foreground)]">Citation Precision</span>
              <span className="font-semibold">98.4%</span>
            </div>
            <div className="flex justify-between border-b border-[var(--border)] pb-2">
              <span className="text-[var(--muted-foreground)]">Long-Context Recall</span>
              <span className="font-semibold text-[var(--accent)]">99.1%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted-foreground)]">Refusal Calibration</span>
              <span className="font-semibold">96.8%</span>
            </div>
          </div>
          <div className="text-[11px] text-[var(--muted-foreground)]">
            Measured across 128k context windows
          </div>
        </div>
      </div>

      <div
        id="research-index"
        className="divide-y divide-[var(--border)] border-y border-[var(--border)]"
      >
        {publications.map((pub) => (
          <a
            key={pub.title}
            href={pub.href ?? "#research-index"}
            className="al-arrow-cta grid grid-cols-1 items-center gap-2 py-4 transition-colors hover:bg-[var(--surface)]/60 px-2 sm:grid-cols-[120px_100px_1fr_auto]"
          >
            <span className="font-mono text-xs text-[var(--muted-foreground)] tabular-nums">
              {pub.date}
            </span>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
              {pub.category}
            </span>
            <span className="al-display text-base font-medium text-[var(--foreground)]">
              {pub.title}
            </span>
            <ArrowRight className="al-chevron hidden h-4 w-4 text-[var(--muted-foreground)] sm:block" />
          </a>
        ))}
      </div>
    </section>
  );
}
