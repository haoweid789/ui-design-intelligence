"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowsClockwise, BookOpen, CheckCircle, Globe, WarningCircle } from "@phosphor-icons/react";

export interface KnowledgeSource {
  id: string;
  title: string;
  url: string;
  pages: number;
  status: "Indexed" | "Syncing" | "Needs Review";
  confidence: number;
}

const INITIAL_SOURCES: KnowledgeSource[] = [
  { id: "kb-1", title: "Help Center Articles", url: "https://docs.example.com/help", pages: 142, status: "Indexed", confidence: 96 },
  { id: "kb-2", title: "SAML & SSO Recovery Guide", url: "https://docs.example.com/security", pages: 28, status: "Indexed", confidence: 93 },
  { id: "kb-3", title: "Billing & Refunds Policy", url: "https://docs.example.com/billing", pages: 14, status: "Needs Review", confidence: 71 },
];

/**
 * Interactive AI agent grounding knowledge base manager with semantic crawl status
 * tags, live confidence threshold slider, source-card hover lift, and one-click re-indexing.
 */
export function KnowledgeBaseSources({
  initialSources = INITIAL_SOURCES,
}: {
  initialSources?: KnowledgeSource[];
}) {
  const [sources, setSources] = useState<KnowledgeSource[]>(initialSources);
  const [minThreshold, setMinThreshold] = useState(80);
  const [syncingId, setSyncingId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function reindexSource(id: string) {
    setSyncingId(id);
    setSources((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, status: "Indexed", confidence: Math.max(s.confidence, 92) } : s,
      ),
    );
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setSyncingId(null);
      timerRef.current = null;
    }, 1200);
  }

  return (
    <section
      aria-label="AI Grounding Knowledge Base Sources"
      className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--rl-shadow-card)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--foreground)]">
          <BookOpen className="h-4 w-4 text-[var(--primary)]" weight="fill" aria-hidden="true" />
          <span>
            AI Agent Grounding Sources ·{" "}
            <span className="font-mono tabular-nums">
              {sources.reduce((s, x) => s + x.pages, 0)} docs
            </span>
          </span>
        </div>

        <label className="flex items-center gap-2 font-mono text-[11px] tabular-nums">
          <span className="text-[var(--muted-foreground)]">Min Confidence {minThreshold}%</span>
          <input
            type="range"
            min={50}
            max={95}
            value={minThreshold}
            onChange={(e) => setMinThreshold(Number(e.target.value))}
            className="w-24 accent-[var(--primary)] cursor-pointer"
          />
        </label>
      </div>

      <div className="divide-y divide-[var(--border)]">
        {sources.map((src) => {
          const passesThreshold = src.confidence >= minThreshold;
          const isIndexed = passesThreshold && src.status === "Indexed";
          return (
            <div
              key={src.id}
              className="rl-source-card flex flex-wrap items-center justify-between gap-3 bg-[var(--card)] px-4 py-3 text-xs hover:bg-[var(--surface)]"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2 font-semibold text-[var(--foreground)]">
                  <Globe className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  <span className="truncate">{src.title}</span>
                </div>
                <div className="truncate font-mono text-[10.5px] text-[var(--muted-foreground)]">
                  {src.url} · <span className="tabular-nums">{src.pages} pages</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 font-mono text-[11px] tabular-nums">
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-semibold ${
                    isIndexed
                      ? "border-[var(--rl-success-border)] bg-[var(--rl-success-bg)] text-[var(--rl-success)]"
                      : "border-[var(--rl-warning-border)] bg-[var(--rl-warning-bg)] text-[var(--warning)]"
                  }`}
                >
                  {isIndexed ? (
                    <CheckCircle className="h-3 w-3" weight="fill" aria-hidden="true" />
                  ) : (
                    <WarningCircle className="h-3 w-3" weight="fill" aria-hidden="true" />
                  )}
                  <span>{src.confidence}%</span>
                </span>

                <button
                  type="button"
                  onClick={() => reindexSource(src.id)}
                  className="inline-flex items-center gap-1 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[10.5px] text-[var(--foreground)] transition-colors hover:border-[var(--primary)] cursor-pointer"
                >
                  <ArrowsClockwise
                    className={`h-3 w-3 ${syncingId === src.id ? "animate-spin" : ""}`}
                    aria-hidden="true"
                  />
                  <span>{syncingId === src.id ? "Synced" : "Re-index"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
