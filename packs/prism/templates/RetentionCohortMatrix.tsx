"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { Calendar, ChartBar } from "@phosphor-icons/react";

export interface CohortRow {
  id: string;
  label: string;
  size: number;
  values: (number | null)[];
}

const DEFAULT_PERIODS = ["W0", "W1", "W2", "W3", "W4", "W5", "W6"];

const DEFAULT_COHORTS: CohortRow[] = [
  { id: "c-oct-07", label: "Oct 07", size: 2480, values: [100, 74, 61, 53, 47, 44, 41] },
  { id: "c-oct-14", label: "Oct 14", size: 2710, values: [100, 78, 65, 58, 51, 46, null] },
  { id: "c-oct-21", label: "Oct 21", size: 2940, values: [100, 81, 69, 61, 55, null, null] },
  { id: "c-oct-28", label: "Oct 28", size: 3120, values: [100, 83, 71, 63, null, null, null] },
  { id: "c-nov-04", label: "Nov 04", size: 3390, values: [100, 86, 74, null, null, null, null] },
  { id: "c-nov-11", label: "Nov 11", size: 3640, values: [100, 88, null, null, null, null, null] },
];

function getCohortTier(pct: number): 0 | 1 | 2 | 3 | 4 | 5 {
  if (pct >= 85) return 5;
  if (pct >= 65) return 4;
  if (pct >= 45) return 3;
  if (pct >= 30) return 2;
  if (pct >= 15) return 1;
  return 0;
}

const TIER_BG: Record<0 | 1 | 2 | 3 | 4 | 5, string> = {
  0: "var(--pr-cohort-0)",
  1: "var(--pr-cohort-1)",
  2: "var(--pr-cohort-2)",
  3: "var(--pr-cohort-3)",
  4: "var(--pr-cohort-4)",
  5: "var(--pr-cohort-5)",
};

const TIER_INK: Record<0 | 1 | 2 | 3 | 4 | 5, string> = {
  0: "var(--pr-cohort-ink-0)",
  1: "var(--pr-cohort-ink-1)",
  2: "var(--pr-cohort-ink-2)",
  3: "var(--pr-cohort-ink-3)",
  4: "var(--pr-cohort-ink-4)",
  5: "var(--pr-cohort-ink-5)",
};

export interface RetentionCohortMatrixProps {
  title?: string;
  eventLabel?: string;
  periodLabels?: string[];
  cohorts?: CohortRow[];
  onSelectCell?: (selection: { cohort: CohortRow; periodIndex: number; value: number }) => void;
}

/**
 * WCAG 2.2 AA 6-tier Prism cohort retention heatmap with sticky cohort column,
 * weighted-average benchmark row, diagonal cell cascade animation, and interactive cell inspector.
 */
export function RetentionCohortMatrix({
  title = "Weekly Active Retention Cohorts",
  eventLabel = "query_executed",
  periodLabels = DEFAULT_PERIODS,
  cohorts = DEFAULT_COHORTS,
  onSelectCell,
}: RetentionCohortMatrixProps) {
  const [selected, setSelected] = useState<{ rowIdx: number; colIdx: number }>({
    rowIdx: 2,
    colIdx: 2,
  });

  const weightedAverages = useMemo(() => {
    return periodLabels.map((_, colIdx) => {
      let weightedSum = 0;
      let totalWeight = 0;
      for (const row of cohorts) {
        const val = row.values[colIdx];
        if (typeof val === "number") {
          weightedSum += val * row.size;
          totalWeight += row.size;
        }
      }
      return totalWeight > 0 ? Math.round(weightedSum / totalWeight) : null;
    });
  }, [cohorts, periodLabels]);

  const activeRow = cohorts[selected.rowIdx] ?? cohorts[0];
  const activeValue = activeRow?.values[selected.colIdx] ?? null;
  const benchmarkVal = weightedAverages[selected.colIdx];
  const retainedUsers =
    activeRow && typeof activeValue === "number"
      ? Math.round((activeRow.size * activeValue) / 100)
      : null;
  const deltaVsAvg =
    typeof activeValue === "number" && typeof benchmarkVal === "number"
      ? activeValue - benchmarkVal
      : null;

  return (
    <section
      aria-label={title}
      className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] shadow-[var(--pr-shadow-card)] overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
        <div>
          <div className="flex items-center gap-2">
            <ChartBar className="h-4 w-4 text-[var(--primary)] shrink-0" aria-hidden="true" />
            <h2 className="text-sm font-semibold tracking-tight text-[var(--foreground)]">
              {title}
            </h2>
          </div>
          <p className="mt-0.5 flex items-center gap-2 font-mono text-[11px] text-[var(--muted-foreground)]">
            <Calendar className="h-3 w-3" aria-hidden="true" />
            <span>Return event:</span>
            <code className="rounded-[var(--radius-sm)] bg-[var(--muted)] px-1.5 py-0.5 text-[var(--foreground)]">
              {eventLabel}
            </code>
          </p>
        </div>

        <div className="flex items-center gap-1.5" aria-label="Retention intensity scale">
          <span className="font-mono text-[10px] text-[var(--muted-foreground)] pr-tabular">0%</span>
          {([0, 1, 2, 3, 4, 5] as const).map((tier) => (
            <span
              key={tier}
              style={{ backgroundColor: TIER_BG[tier] }}
              className="h-3 w-4 rounded-[var(--radius-sm)] border border-[var(--border)]"
            />
          ))}
          <span className="font-mono text-[10px] text-[var(--muted-foreground)] pr-tabular">100%</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--app-bg)] font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]">
              <th scope="col" className="sticky left-0 z-10 bg-[var(--app-bg)] px-4 py-2.5 font-semibold">
                Cohort
              </th>
              <th scope="col" className="px-3 py-2.5 text-right font-semibold">
                Users
              </th>
              {periodLabels.map((period) => (
                <th key={period} scope="col" className="px-1.5 py-2.5 text-center font-semibold">
                  {period}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--border)] font-mono text-xs pr-tabular">
            <tr className="bg-[var(--muted)] font-semibold">
              <th scope="row" className="sticky left-0 z-10 bg-[var(--muted)] px-4 py-2.5 text-[11px] text-[var(--foreground)]">
                Weighted Avg
              </th>
              <td className="px-3 py-2.5 text-right text-[11px] text-[var(--muted-foreground)]">
                {cohorts.reduce((acc, row) => acc + row.size, 0).toLocaleString()}
              </td>
              {weightedAverages.map((avg, idx) => (
                <td key={periodLabels[idx]} className="px-1.5 py-2 text-center text-[11px] text-[var(--foreground)]">
                  {avg !== null ? `${avg}%` : "—"}
                </td>
              ))}
            </tr>

            {cohorts.map((cohort, rowIdx) => (
              <tr key={cohort.id} className="bg-[var(--card)]">
                <th
                  scope="row"
                  className="sticky left-0 z-10 bg-[var(--card)] px-4 py-2 text-[11.5px] font-medium text-[var(--foreground)] whitespace-nowrap"
                >
                  {cohort.label}
                </th>
                <td className="px-3 py-2 text-right text-[11.5px] text-[var(--muted-foreground)]">
                  {cohort.size.toLocaleString()}
                </td>
                {periodLabels.map((period, colIdx) => {
                  const value = cohort.values[colIdx];
                  if (typeof value !== "number") {
                    return (
                      <td
                        key={`${cohort.id}-${period}`}
                        aria-label={`${cohort.label} ${period}: period not yet elapsed`}
                        className="px-1.5 py-1.5 text-center"
                      >
                        <span className="inline-flex h-8 w-full items-center justify-center rounded-[var(--radius-sm)] border border-dashed border-[var(--border)] text-[11px] text-[var(--muted-foreground)]">
                          —
                        </span>
                      </td>
                    );
                  }

                  const tier = getCohortTier(value);
                  const isActive = selected.rowIdx === rowIdx && selected.colIdx === colIdx;
                  const delayMs = Math.min(rowIdx * 28 + colIdx * 18, 240);

                  return (
                    <td key={`${cohort.id}-${period}`} className="px-1.5 py-1.5 text-center">
                      <button
                        type="button"
                        aria-pressed={isActive}
                        aria-label={`${cohort.label} ${period}: ${value}% retained`}
                        onClick={() => {
                          setSelected({ rowIdx, colIdx });
                          onSelectCell?.({ cohort, periodIndex: colIdx, value });
                        }}
                        style={
                          {
                            backgroundColor: TIER_BG[tier],
                            color: TIER_INK[tier],
                            "--pr-delay": `${delayMs}ms`,
                          } as CSSProperties
                        }
                        className={`pr-cohort-cell inline-flex h-8 w-full items-center justify-center rounded-[var(--radius-sm)] text-[11.5px] font-semibold transition-transform cursor-pointer ${
                          isActive ? "ring-2 ring-[var(--focus-ring)] ring-offset-1 ring-offset-[var(--card)]" : ""
                        }`}
                      >
                        {value}%
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {activeRow && typeof activeValue === "number" && (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--app-bg)] px-5 py-3 font-mono text-[11px] pr-tabular"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-semibold text-[var(--foreground)]">
              Cohort {activeRow.label} · {periodLabels[selected.colIdx]}
            </span>
            <span className="text-[var(--muted-foreground)]">
              Retained:{" "}
              <strong className="text-[var(--foreground)]">
                {retainedUsers?.toLocaleString()} / {activeRow.size.toLocaleString()} ({activeValue}%)
              </strong>
            </span>
          </div>
          {deltaVsAvg !== null && (
            <span
              className={
                deltaVsAvg >= 0
                  ? "font-semibold text-[var(--success)]"
                  : "font-semibold text-[var(--pr-coral-ink)]"
              }
            >
              {deltaVsAvg >= 0 ? "+" : ""}
              {deltaVsAvg} pp vs. weighted avg
            </span>
          )}
        </div>
      )}
    </section>
  );
}
