"use client";

import { CurrencyDollar, TrendUp, Users } from "@phosphor-icons/react";
import { Sparkline } from "./Sparkline";

export interface RevenueMetricCardItem {
  id: string;
  label: string;
  value: string;
  delta: string;
  detail: string;
  series: number[];
  kind: "revenue" | "members" | "retention";
}

export interface MemberRevenueCardsProps {
  metrics?: RevenueMetricCardItem[];
  showSparklines?: boolean;
}

const DEFAULT_METRICS: RevenueMetricCardItem[] = [
  {
    id: "mrr",
    label: "Monthly Recurring Revenue",
    value: "$34,820",
    delta: "+14.2%",
    detail: "0% platform fee · 100% creator retained",
    series: [24100, 25800, 27400, 29100, 31500, 32900, 34820],
    kind: "revenue",
  },
  {
    id: "paid-members",
    label: "Active Paid Members",
    value: "3,500",
    delta: "+218 mo",
    detail: "62% annual · 38% monthly billing mix",
    series: [2620, 2780, 2940, 3090, 3240, 3360, 3500],
    kind: "members",
  },
  {
    id: "open-rate",
    label: "30-Day Paid Open Rate",
    value: "64.8%",
    delta: "+3.4 pts",
    detail: "Across 12 published studio issues",
    series: [58.4, 59.7, 61.1, 61.8, 62.9, 63.5, 64.8],
    kind: "retention",
  },
];

function cardIcon(kind: RevenueMetricCardItem["kind"]) {
  switch (kind) {
    case "revenue":
      return CurrencyDollar;
    case "members":
      return Users;
    case "retention":
      return TrendUp;
  }
}

/**
 * Editorial KPI telemetry strip with tabular-nums metrics, growth-green delta pills,
 * and optional Sparkline plots that adapt cleanly to Light and Dark studio modes.
 */
export function MemberRevenueCards({
  metrics = DEFAULT_METRICS,
  showSparklines = true,
}: MemberRevenueCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {metrics.map((metric, index) => {
        const Icon = cardIcon(metric.kind);
        return (
          <article
            key={metric.id}
            style={{ "--pb-stagger": `${index * 60}ms` } as React.CSSProperties}
            className="pb-card pb-issue-lift flex flex-col justify-between p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">
                  <Icon size={14} weight="bold" aria-hidden="true" />
                  {metric.label}
                </span>
                <span className="pb-mono rounded-[var(--radius-xs)] border border-[var(--pb-growth-border)] bg-[var(--pb-growth-wash)] px-2 py-0.5 text-[11px] font-bold text-[var(--pb-growth-wash-ink)]">
                  {metric.delta}
                </span>
              </div>

              <p className="pb-mono mt-3 text-3xl font-bold tracking-tight text-[var(--foreground)]">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                {metric.detail}
              </p>
            </div>

            {showSparklines && (
              <div className="mt-4 border-t border-[var(--border)] pt-3">
                <Sparkline
                  data={metric.series}
                  label={`${metric.label} 7-period trend`}
                  height={34}
                />
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
