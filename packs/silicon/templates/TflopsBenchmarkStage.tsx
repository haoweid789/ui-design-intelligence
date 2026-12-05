"use client";

import { useState } from "react";
import { ChartBar, Lightning } from "@phosphor-icons/react";

export type PrecisionMode = "FP4" | "FP8" | "FP16";

export interface BenchmarkSeries {
  id: string;
  label: string;
  architecture: string;
  tflopsByPrecision: Record<PrecisionMode, number>;
  tdpWatts: number;
  highlight?: boolean;
}

export interface TflopsBenchmarkStageProps {
  title?: string;
  workloadLabel?: string;
  series: BenchmarkSeries[];
  defaultPrecision?: PrecisionMode;
  showTdpWatts?: boolean;
}

/**
 * Interactive TFLOPS benchmark bar stage with precision mode switching (FP4/FP8/FP16),
 * compositor-only benchmark-bar-surge animation, tabular telemetry, and screen-reader table parity.
 */
export function TflopsBenchmarkStage({
  title = "Tensor Throughput Scaling",
  workloadLabel = "70B Transformer Pre-Training · 8-Way Rack",
  series,
  defaultPrecision = "FP4",
  showTdpWatts = true,
}: TflopsBenchmarkStageProps) {
  const [precision, setPrecision] = useState<PrecisionMode>(defaultPrecision);
  const precisions: PrecisionMode[] = ["FP4", "FP8", "FP16"];

  const values = series.map((item) => item.tflopsByPrecision[precision]);
  const maxVal = Math.max(...values, 1);
  const baseline = values[values.length - 1] || 1;

  return (
    <section
      aria-label={title}
      className="si-rack-panel si-edge-scan-beam p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
            <span className="si-corner-square" aria-hidden="true" />
            <span>{workloadLabel}</span>
          </div>
          <h3 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-wide text-[var(--foreground)]">
            {title}
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Compute precision mode"
          className="inline-flex rounded-[var(--radius)] border border-[var(--border)] bg-[var(--background)] p-0.5"
        >
          {precisions.map((mode) => {
            const active = precision === mode;
            return (
              <button
                key={mode}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPrecision(mode)}
                className={`rounded-[var(--radius)] px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {mode}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {series.map((item, idx) => {
          const score = item.tflopsByPrecision[precision];
          const pct = Math.max(8, Math.round((score / maxVal) * 100));
          const speedup = (score / baseline).toFixed(2);
          const efficiency = (score / Math.max(item.tdpWatts, 1)).toFixed(2);

          return (
            <div key={`${item.id}-${precision}`} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-[var(--foreground)]">
                    {item.label}
                  </span>
                  <span className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] uppercase text-[var(--muted-foreground)]">
                    {item.architecture}
                  </span>
                </div>

                <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
                  {showTdpWatts && (
                    <span className="inline-flex items-center gap-1 text-[var(--muted-foreground)]">
                      <Lightning size={12} aria-hidden="true" />
                      {item.tdpWatts}W ({efficiency} TF/W)
                    </span>
                  )}
                  <span className="font-semibold text-[var(--foreground)] si-metric-snap">
                    {score.toLocaleString("en-US")} TFLOPS
                  </span>
                  <span
                    className={`rounded-[var(--radius)] px-1.5 py-0.5 text-[11px] font-semibold ${
                      item.highlight
                        ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                        : "bg-[var(--surface)] text-[var(--muted-foreground)]"
                    }`}
                  >
                    {speedup}x
                  </span>
                </div>
              </div>

              <div className="h-3 w-full overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--background)]">
                <div
                  className="si-bar-surge h-full"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: item.highlight
                      ? "var(--chart-1)"
                      : idx === 1
                        ? "var(--chart-2)"
                        : "var(--chart-4)",
                    animationDelay: `${idx * 70}ms`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--muted-foreground)]">
        <span className="inline-flex items-center gap-1.5">
          <ChartBar size={13} aria-hidden="true" />
          <span>Precision: {precision} dense matrix throughput (higher is faster)</span>
        </span>
        <span className="tabular-nums">Baseline = 1.00x</span>
      </div>

      <table className="sr-only">
        <caption>{title} — {precision} throughput comparison</caption>
        <thead>
          <tr>
            <th>Accelerator</th>
            <th>Architecture</th>
            <th>{precision} TFLOPS</th>
            <th>TDP Watts</th>
          </tr>
        </thead>
        <tbody>
          {series.map((item) => (
            <tr key={item.id}>
              <td>{item.label}</td>
              <td>{item.architecture}</td>
              <td>{item.tflopsByPrecision[precision]}</td>
              <td>{item.tdpWatts}W</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
