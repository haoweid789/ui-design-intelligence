"use client";

import { useState, type CSSProperties } from "react";
import { ArrowRight, Funnel, TrendDown, TrendUp } from "@phosphor-icons/react";

export interface FunnelStep {
  id: string;
  label: string;
  eventName: string;
  count: number;
  comparisonCount?: number;
  medianTime: string;
  topExitEvent: string;
}

const DEFAULT_STEPS: FunnelStep[] = [
  {
    id: "step-1",
    label: "Workspace Created",
    eventName: "workspace_created",
    count: 18420,
    comparisonCount: 4920,
    medianTime: "0m 00s",
    topExitEvent: "onboarding_paused",
  },
  {
    id: "step-2",
    label: "SDK Event Received",
    eventName: "sdk_first_event",
    count: 13262,
    comparisonCount: 4084,
    medianTime: "6m 14s",
    topExitEvent: "api_key_copy_abandoned",
  },
  {
    id: "step-3",
    label: "First Funnel Saved",
    eventName: "funnel_report_saved",
    count: 9120,
    comparisonCount: 3198,
    medianTime: "18m 40s",
    topExitEvent: "schema_filter_empty",
  },
  {
    id: "step-4",
    label: "Team Member Invited",
    eventName: "teammate_invited",
    count: 6814,
    comparisonCount: 2642,
    medianTime: "1d 04h",
    topExitEvent: "seat_limit_prompt",
  },
  {
    id: "step-5",
    label: "Growth Plan Activated",
    eventName: "billing_upgraded",
    count: 4236,
    comparisonCount: 1918,
    medianTime: "4d 11h",
    topExitEvent: "invoice_review_deferred",
  },
];

export interface ConversionFunnelChartProps {
  title?: string;
  windowLabel?: string;
  primaryLabel?: string;
  comparisonLabel?: string;
  steps?: FunnelStep[];
  defaultCompare?: boolean;
  onSelectStep?: (step: FunnelStep) => void;
}

/**
 * Interactive Prism conversion funnel explorer with animated scaleX horizontal bars,
 * violet primary vs. coral comparison cohort toggle, step-to-step drop-off metrics,
 * and keyboard-accessible step diagnostics.
 */
export function ConversionFunnelChart({
  title = "Activation to Paid Conversion Funnel",
  windowLabel = "14-day conversion window",
  primaryLabel = "All Workspaces",
  comparisonLabel = "Enterprise Cohort",
  steps = DEFAULT_STEPS,
  defaultCompare = true,
  onSelectStep,
}: ConversionFunnelChartProps) {
  const [showComparison, setShowComparison] = useState(defaultCompare);
  const [selectedId, setSelectedId] = useState(steps[1]?.id ?? steps[0]?.id ?? "");

  if (steps.length === 0) {
    return (
      <section className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-6 text-center shadow-[var(--pr-shadow-card)]">
        <p className="font-mono text-xs text-[var(--muted-foreground)]">
          No funnel steps configured for this query window.
        </p>
      </section>
    );
  }

  const baseCount = Math.max(1, steps[0].count);
  const baseComparison = Math.max(1, steps[0].comparisonCount ?? 1);
  const finalStep = steps[steps.length - 1];
  const overallRate = (finalStep.count / baseCount) * 100;
  const comparisonFinalRate =
    finalStep.comparisonCount !== undefined
      ? (finalStep.comparisonCount / baseComparison) * 100
      : null;

  const selectedIndex = Math.max(
    0,
    steps.findIndex((s) => s.id === selectedId),
  );
  const selectedStep = steps[selectedIndex];
  const prevStep = selectedIndex > 0 ? steps[selectedIndex - 1] : null;
  const droppedFromPrev = prevStep ? Math.max(0, prevStep.count - selectedStep.count) : 0;

  return (
    <section
      aria-label={title}
      className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] shadow-[var(--pr-shadow-card)] overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Funnel className="h-4 w-4 text-[var(--primary)] shrink-0" aria-hidden="true" />
            <h2 className="text-sm font-semibold tracking-tight text-[var(--foreground)] truncate">
              {title}
            </h2>
          </div>
          <p className="mt-0.5 font-mono text-[11px] text-[var(--muted-foreground)] pr-tabular">
            {windowLabel} · Overall conversion{" "}
            <span className="font-semibold text-[var(--foreground)]">{overallRate.toFixed(1)}%</span>
            {showComparison && comparisonFinalRate !== null && (
              <span className="ml-2 text-[var(--pr-coral-ink)]">
                vs. {comparisonFinalRate.toFixed(1)}% ({comparisonLabel})
              </span>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--muted-foreground)]">
            <span className="h-2.5 w-2.5 rounded-[var(--radius-sm)] bg-[var(--chart-1)]" />
            {primaryLabel}
          </span>
          <button
            type="button"
            aria-pressed={showComparison}
            onClick={() => setShowComparison((v) => !v)}
            className={`pr-filter-chip inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] font-medium cursor-pointer ${
              showComparison
                ? "pr-chip-snap border-[var(--highlight-border)] bg-[var(--highlight-wash)] text-[var(--pr-coral-ink)]"
                : "border-[var(--border)] bg-[var(--muted)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-[var(--chart-2)]" />
            <span>{showComparison ? `Comparing: ${comparisonLabel}` : `Compare ${comparisonLabel}`}</span>
          </button>
        </div>
      </div>

      <div key={showComparison ? "compare-on" : "compare-off"} className="divide-y divide-[var(--border)]">
        {steps.map((step, idx) => {
          const pct = (step.count / baseCount) * 100;
          const prevCount = idx > 0 ? steps[idx - 1].count : step.count;
          const stepDropPct = idx > 0 && prevCount > 0 ? ((step.count - prevCount) / prevCount) * 100 : 0;
          const compPct =
            step.comparisonCount !== undefined ? (step.comparisonCount / baseComparison) * 100 : null;
          const deltaPoints = compPct !== null ? compPct - pct : null;
          const isSelected = step.id === selectedStep.id;
          const delayMs = Math.min(idx * 55, 275);

          return (
            <button
              key={step.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                setSelectedId(step.id);
                onSelectStep?.(step);
              }}
              className={`block w-full px-5 py-3.5 text-left transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[var(--accent-wash)]"
                  : "bg-[var(--card)] hover:bg-[var(--muted)]"
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] font-mono text-[10px] font-semibold pr-tabular text-[var(--muted-foreground)]">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-[var(--foreground)] truncate">
                    {step.label}
                  </span>
                  <code className="hidden sm:inline rounded-[var(--radius-sm)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                    {step.eventName}
                  </code>
                </div>

                <div className="flex items-center gap-3 font-mono text-xs pr-tabular">
                  {idx > 0 && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-[var(--pr-coral-ink)]">
                      <TrendDown className="h-3 w-3" aria-hidden="true" />
                      {stepDropPct.toFixed(1)}%
                    </span>
                  )}
                  <span className="text-[var(--muted-foreground)]">
                    {step.count.toLocaleString()}
                  </span>
                  <span className="w-12 text-right font-semibold text-[var(--foreground)]">
                    {pct.toFixed(1)}%
                  </span>
                </div>
              </div>

              <div className="mt-2.5 space-y-1.5">
                <div className="h-3 w-full overflow-hidden rounded-[var(--radius-sm)] bg-[var(--muted)]">
                  <div
                    style={{ width: `${Math.max(2, pct)}%`, "--pr-delay": `${delayMs}ms` } as CSSProperties}
                    className="pr-funnel-bar h-full rounded-[var(--radius-sm)] bg-[var(--chart-1)]"
                  />
                </div>

                {showComparison && compPct !== null && (
                  <div className="flex items-center gap-2">
                    <div className="h-2 flex-1 overflow-hidden rounded-[var(--radius-sm)] bg-[var(--muted)]">
                      <div
                        style={
                          {
                            width: `${Math.max(2, compPct)}%`,
                            "--pr-delay": `${delayMs + 40}ms`,
                          } as CSSProperties
                        }
                        className="pr-funnel-bar h-full rounded-[var(--radius-sm)] bg-[var(--chart-2)]"
                      />
                    </div>
                    {deltaPoints !== null && (
                      <span
                        className={`inline-flex w-16 items-center justify-end gap-0.5 font-mono text-[10.5px] font-medium pr-tabular ${
                          deltaPoints >= 0 ? "text-[var(--success)]" : "text-[var(--pr-coral-ink)]"
                        }`}
                      >
                        {deltaPoints >= 0 ? (
                          <TrendUp className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <TrendDown className="h-3 w-3" aria-hidden="true" />
                        )}
                        {deltaPoints >= 0 ? "+" : ""}
                        {deltaPoints.toFixed(1)} pp
                      </span>
                    )}
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div
        role="status"
        aria-live="polite"
        className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--app-bg)] px-5 py-3 text-xs"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] pr-tabular">
          <span className="font-semibold text-[var(--foreground)]">
            Step {selectedIndex + 1}: {selectedStep.label}
          </span>
          <span className="text-[var(--muted-foreground)]">
            Median time: <strong className="text-[var(--foreground)]">{selectedStep.medianTime}</strong>
          </span>
          {prevStep && (
            <span className="text-[var(--pr-coral-ink)]">
              Dropped from Step {selectedIndex}: {droppedFromPrev.toLocaleString()} sessions
            </span>
          )}
        </div>
        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--muted-foreground)]">
          <span>Top exit:</span>
          <code className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5 text-[var(--foreground)]">
            {selectedStep.topExitEvent}
          </code>
          <ArrowRight className="h-3 w-3 text-[var(--primary)]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
