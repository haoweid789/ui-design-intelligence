"use client";

import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowsClockwise, Gauge, Lightning } from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface BenchmarkEntry {
  id: string;
  label: string;
  durationMs: number;
  highlight?: boolean;
  note?: string;
}

export interface BenchmarkScenario {
  id: string;
  label: string;
  summary: string;
  entries: BenchmarkEntry[];
}

export interface HmrBenchmarkPanelProps {
  scenarios?: BenchmarkScenario[];
  environmentLabel?: string;
  className?: string;
}

const DEFAULT_SCENARIOS: BenchmarkScenario[] = [
  {
    id: "hmr-update",
    label: "HMR Update",
    summary: "Single leaf component edit across 10,000 TypeScript ESM modules.",
    entries: [
      { id: "spark", label: "Spark v4.2", durationMs: 14, highlight: true, note: "Native ESM graph diff" },
      { id: "bundler-a", label: "Legacy Bundler A", durationMs: 258, note: "Incremental chunk re-pack" },
      { id: "bundler-b", label: "Legacy Bundler B", durationMs: 412, note: "Full dependency traversal" },
      { id: "baseline", label: "Full Rebuild Baseline", durationMs: 890, note: "Unoptimized rebuild" },
    ],
  },
  {
    id: "cold-start",
    label: "Cold Start",
    summary: "Dev server boot until first interactive HTTP response on port 5173.",
    entries: [
      { id: "spark", label: "Spark v4.2", durationMs: 118, highlight: true, note: "Lazy on-demand route compile" },
      { id: "bundler-a", label: "Legacy Bundler A", durationMs: 1480, note: "Pre-bundle full graph" },
      { id: "bundler-b", label: "Legacy Bundler B", durationMs: 2640, note: "Monolithic startup pass" },
      { id: "baseline", label: "Full Rebuild Baseline", durationMs: 4120, note: "Sequential disk emit" },
    ],
  },
  {
    id: "prod-build",
    label: "Prod Build",
    summary: "Minified production bundle + CSS extraction + source maps for Northstar Web.",
    entries: [
      { id: "spark", label: "Spark v4.2", durationMs: 1840, highlight: true, note: "Parallel worker transform" },
      { id: "bundler-a", label: "Legacy Bundler A", durationMs: 8420, note: "Single-pass JS pipeline" },
      { id: "bundler-b", label: "Legacy Bundler B", durationMs: 14650, note: "Legacy minifier chain" },
      { id: "baseline", label: "Full Rebuild Baseline", durationMs: 21300, note: "Uncached serial build" },
    ],
  },
];

function formatDuration(ms: number): string {
  if (ms >= 1000) {
    return `${(ms / 1000).toFixed(2)} s`;
  }
  return `${ms} ms`;
}

export function HmrBenchmarkPanel({
  scenarios = DEFAULT_SCENARIOS,
  environmentLabel = "10,000 TypeScript ESM modules · 8-core workstation · Warm cache",
  className = "",
}: HmrBenchmarkPanelProps) {
  const [activeId, setActiveId] = useState(scenarios[0]?.id ?? "hmr-update");
  const [runKey, setRunKey] = useState(0);

  const activeScenario =
    scenarios.find((s) => s.id === activeId) ?? scenarios[0];

  if (!activeScenario) return null;

  const maxMs = Math.max(...activeScenario.entries.map((e) => e.durationMs), 1);
  const sparkEntry =
    activeScenario.entries.find((e) => e.highlight) ?? activeScenario.entries[0];
  const nextFastest = activeScenario.entries
    .filter((e) => e.id !== sparkEntry.id)
    .sort((a, b) => a.durationMs - b.durationMs)[0];

  const speedup =
    sparkEntry && nextFastest && sparkEntry.durationMs > 0
      ? (nextFastest.durationMs / sparkEntry.durationMs).toFixed(1)
      : null;

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = scenarios[(idx + 1) % scenarios.length];
      if (next) {
        setActiveId(next.id);
        setRunKey((k) => k + 1);
      }
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = scenarios[(idx - 1 + scenarios.length) % scenarios.length];
      if (prev) {
        setActiveId(prev.id);
        setRunKey((k) => k + 1);
      }
    }
  };

  return (
    <section
      aria-label="HMR and build performance benchmarks"
      className={`sp-ruled-cell sp-tick-frame rounded-[var(--radius)] overflow-hidden ${className}`.trim()}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Gauge
              className="h-4 w-4 text-[var(--sp-mint-text)]"
              weight="regular"
              aria-hidden="true"
            />
            <span className="sp-eyebrow">Benchmark Telemetry</span>
          </div>
          <p className="text-sm text-[var(--muted-foreground)]">
            {activeScenario.summary}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {speedup ? (
            <StatusBadge key={`speed-${activeScenario.id}-${runKey}`} tone="mint" spring>
              {speedup}x faster
            </StatusBadge>
          ) : null}
          <button
            type="button"
            onClick={() => setRunKey((k) => k + 1)}
            className="sp-btn-outline h-8 px-3 text-xs cursor-pointer"
          >
            <ArrowsClockwise className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            <span>Re-run benchmark</span>
          </button>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Benchmark scenarios"
        className="flex items-center gap-1 border-b border-[var(--border)] bg-[var(--app-bg)] px-4"
      >
        {scenarios.map((scenario, idx) => {
          const isActive = scenario.id === activeScenario.id;
          return (
            <button
              key={scenario.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-active={isActive ? "true" : "false"}
              tabIndex={isActive ? 0 : -1}
              onKeyDown={(e) => onTabKeyDown(e, idx)}
              onClick={() => {
                setActiveId(scenario.id);
                setRunKey((k) => k + 1);
              }}
              className={`sp-code-tab px-3 py-3 text-xs font-medium cursor-pointer ${
                isActive
                  ? "text-[var(--foreground)]"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              {scenario.label}
            </button>
          );
        })}
      </div>

      <div key={`${activeScenario.id}-${runKey}`} className="space-y-4 p-5">
        {activeScenario.entries.map((entry, idx) => {
          const pct = Math.max(4, Math.round((entry.durationMs / maxMs) * 100));
          return (
            <div key={entry.id} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  {entry.highlight ? (
                    <Lightning
                      className="h-3.5 w-3.5 shrink-0 text-[var(--sp-mint-text)]"
                      weight="fill"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span
                    className={`truncate text-[13px] ${
                      entry.highlight
                        ? "font-semibold text-[var(--foreground)]"
                        : "font-medium text-[var(--muted-foreground)]"
                    }`}
                  >
                    {entry.label}
                  </span>
                  {entry.note ? (
                    <span className="hidden truncate text-[12px] text-[var(--sp-faint)] sm:inline">
                      · {entry.note}
                    </span>
                  ) : null}
                </div>
                <span
                  className={`sp-mono shrink-0 text-[13px] font-semibold ${
                    entry.highlight
                      ? "text-[var(--sp-mint-text)]"
                      : "text-[var(--muted-foreground)]"
                  }`}
                >
                  {formatDuration(entry.durationMs)}
                </span>
              </div>

              <div className="sp-meter-track" aria-hidden="true">
                <div
                  className="sp-hmr-bar"
                  style={
                    {
                      width: `${pct}%`,
                      background: entry.highlight
                        ? "var(--sp-bar-spark)"
                        : "var(--sp-bar-legacy)",
                      animationDelay: `${idx * 55}ms`,
                    } as CSSProperties
                  }
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--app-bg)] px-5 py-2.5">
        <span className="sp-mono text-[11px] text-[var(--muted-foreground)]">
          {environmentLabel}
        </span>
        <span className="sp-mono text-[11px] text-[var(--sp-faint)]">
          Lower latency is faster
        </span>
      </div>
    </section>
  );
}
