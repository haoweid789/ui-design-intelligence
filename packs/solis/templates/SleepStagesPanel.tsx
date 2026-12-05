"use client";

import { useState } from "react";
import { Bed, Moon, Sparkle } from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export type SleepStageKey = "deep" | "rem" | "light" | "awake";

export interface SleepStageDatum {
  key: SleepStageKey;
  label: string;
  minutes: number;
  baselinePct: number;
  insight: string;
}

export interface HypnogramBlock {
  stage: SleepStageKey;
  span: number;
}

export interface SleepStagesPanelProps {
  totalDuration?: string;
  windowLabel?: string;
  efficiencyPct?: number;
  latencyMinutes?: number;
  stages?: readonly SleepStageDatum[];
  hypnogram?: readonly HypnogramBlock[];
  className?: string;
}

const DEFAULT_STAGES: readonly SleepStageDatum[] = [
  {
    key: "deep",
    label: "Deep",
    minutes: 108,
    baselinePct: 20,
    insight:
      "Deep slow-wave sleep reached 23% of total rest (+3% over 14d baseline), supporting tissue recovery.",
  },
  {
    key: "rem",
    label: "REM",
    minutes: 112,
    baselinePct: 22,
    insight:
      "REM cycles consolidated smoothly in the final two sleep hours, supporting memory integration and mood clarity.",
  },
  {
    key: "light",
    label: "Light",
    minutes: 224,
    baselinePct: 50,
    insight:
      "Balanced light sleep transitions linked early slow-wave recovery with morning circadian awakening.",
  },
  {
    key: "awake",
    label: "Awake",
    minutes: 24,
    baselinePct: 8,
    insight:
      "Minimal nocturnal wakefulness (5% total window) kept overnight sleep continuity calm and uninterrupted.",
  },
];

const DEFAULT_HYPNOGRAM: readonly HypnogramBlock[] = [
  { stage: "awake", span: 4 },
  { stage: "light", span: 10 },
  { stage: "deep", span: 15 },
  { stage: "light", span: 9 },
  { stage: "rem", span: 7 },
  { stage: "light", span: 11 },
  { stage: "deep", span: 11 },
  { stage: "light", span: 8 },
  { stage: "rem", span: 12 },
  { stage: "awake", span: 2 },
  { stage: "light", span: 11 },
  { stage: "rem", span: 10 },
];

const STAGE_COLOR: Record<SleepStageKey, string> = {
  deep: "var(--chart-1)",
  rem: "var(--chart-3)",
  light: "var(--chart-5)",
  awake: "var(--chart-4)",
};

function formatMinutes(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  return `${h}h ${String(m).padStart(2, "0")}m`;
}

/**
 * Interactive Solis nocturnal sleep architecture panel with selectable hypnogram stages,
 * contextual physiological interpretation, and an sr-only breakdown table.
 */
export function SleepStagesPanel({
  totalDuration = "7h 48m",
  windowLabel = "22:54 – 06:42",
  efficiencyPct = 92,
  latencyMinutes = 11,
  stages = DEFAULT_STAGES,
  hypnogram = DEFAULT_HYPNOGRAM,
  className = "",
}: SleepStagesPanelProps) {
  const [selectedStage, setSelectedStage] = useState<SleepStageKey | "all">("all");

  const totalMinutes = stages.reduce((acc, s) => acc + s.minutes, 0) || 1;
  const totalSpan = hypnogram.reduce((acc, b) => acc + b.span, 0) || 1;
  const activeStage = stages.find((s) => s.key === selectedStage);

  return (
    <section
      aria-label="Nocturnal sleep architecture"
      className={`sl-card p-6 ${className}`.trim()}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
            <Moon className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Nocturnal Sleep Architecture</span>
          </div>
          <h2 className="sl-display mt-1.5 text-[28px] leading-[1.15] text-[var(--foreground)]">
            {totalDuration} Total Rest
          </h2>
          <p className="mt-1 font-mono text-xs tabular-nums text-[var(--muted-foreground)]">
            Window {windowLabel} · Latency {latencyMinutes}m
          </p>
        </div>

        <StatusBadge
          tone="optimal"
          label={`${efficiencyPct}% Efficiency`}
        />
      </div>

      {/* Interactive Chronological Hypnogram Track */}
      <div className="mt-5">
        <div
          role="group"
          aria-label="Sleep stage timeline distribution"
          className="flex h-9 w-full items-stretch gap-1 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--app-bg)] p-1"
        >
          {hypnogram.map((block, idx) => {
            const isHighlighted =
              selectedStage === "all" || selectedStage === block.stage;
            const widthPct = (block.span / totalSpan) * 100;
            return (
              <button
                key={`${block.stage}-${idx}`}
                type="button"
                aria-label={`Focus ${block.stage} sleep segment`}
                onClick={() =>
                  setSelectedStage((prev) =>
                    prev === block.stage ? "all" : block.stage
                  )
                }
                style={{
                  width: `${widthPct}%`,
                  backgroundColor: STAGE_COLOR[block.stage],
                }}
                className={`h-full rounded-[4px] transition-all duration-200 ${
                  isHighlighted ? "opacity-100" : "opacity-25"
                }`}
              />
            );
          })}
        </div>

        <div className="mt-1.5 flex items-center justify-between font-mono text-[10.5px] tabular-nums text-[var(--muted-foreground)]">
          <span>{windowLabel.split("–")[0]?.trim() || "22:54"}</span>
          <span>Mid-cycle</span>
          <span>{windowLabel.split("–")[1]?.trim() || "06:42"}</span>
        </div>
      </div>

      {/* Stage Filter Pills & Tabular Breakdown */}
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter sleep stages">
        <button
          type="button"
          aria-pressed={selectedStage === "all"}
          onClick={() => setSelectedStage("all")}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors active:scale-95 ${
            selectedStage === "all"
              ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]"
              : "border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--secondary)]"
          }`}
        >
          <Bed className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All Stages</span>
        </button>

        {stages.map((stage) => {
          const pct = Math.round((stage.minutes / totalMinutes) * 100);
          const isSelected = selectedStage === stage.key;
          return (
            <button
              key={stage.key}
              type="button"
              aria-pressed={isSelected}
              onClick={() =>
                setSelectedStage((prev) =>
                  prev === stage.key ? "all" : stage.key
                )
              }
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors active:scale-95 ${
                isSelected
                  ? "border-[var(--accent)] bg-[var(--accent-wash)] text-[var(--foreground)]"
                  : "border-[var(--border)] bg-[var(--card)] text-[var(--sl-ink-soft)] hover:bg-[var(--background)]"
              }`}
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: STAGE_COLOR[stage.key] }}
              />
              <span>{stage.label}</span>
              <span className="font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
                {formatMinutes(stage.minutes)} ({pct}%)
              </span>
            </button>
          );
        })}
      </div>

      {/* Contextual Physiological Interpretation Strip */}
      <div
        key={selectedStage}
        className="sl-card-settle mt-5 flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--app-bg)] p-4"
      >
        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--success)]">
          <Sparkle className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[var(--foreground)]">
            {activeStage
              ? `${activeStage.label} Stage · ${formatMinutes(activeStage.minutes)} (Baseline ${activeStage.baselinePct}%)`
              : "Overnight Circadian Summary"}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--sl-ink-soft)]">
            {activeStage
              ? activeStage.insight
              : "Consistent bedtime alignment paired with steady early deep-sleep onset delivered balanced autonomic recovery."}
          </p>
        </div>
      </div>

      <table className="sr-only">
        <caption>Nocturnal sleep stage durations and percentages</caption>
        <thead>
          <tr>
            <th scope="col">Stage</th>
            <th scope="col">Duration</th>
            <th scope="col">Share</th>
            <th scope="col">Personal Baseline</th>
          </tr>
        </thead>
        <tbody>
          {stages.map((stage) => {
            const pct = Math.round((stage.minutes / totalMinutes) * 100);
            return (
              <tr key={stage.key}>
                <td>{stage.label}</td>
                <td>{formatMinutes(stage.minutes)}</td>
                <td>{pct}%</td>
                <td>{stage.baselinePct}%</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
