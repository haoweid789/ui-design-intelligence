"use client";

import { CheckCircle, Clock, Warning } from "@phosphor-icons/react";

export type BadgeTone = "success" | "warning" | "error" | "neutral";

/**
 * Semantic database status pill using 100% Strata CSS variables across Light & Dark themes.
 */
export function StatusBadge({ label, tone = "neutral" }: { label: string; tone?: BadgeTone }) {
  const styles: Record<BadgeTone, string> = {
    success: "border-[var(--accent-border)] bg-[var(--accent-wash)] text-[var(--primary)]",
    warning: "border-[var(--warning-border)] bg-[var(--warning-wash)] text-[var(--warning)]",
    error: "border-[var(--destructive-border)] bg-[var(--destructive-wash)] text-[var(--destructive)]",
    neutral: "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10.5px] font-medium ${styles[tone]}`}
    >
      {tone === "success" && <CheckCircle className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "warning" && <Clock className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "error" && <Warning className="h-3 w-3" weight="fill" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}

/**
 * Strata studio telemetry KPI card with inset hairline framing and tabular-nums value alignment.
 */
export function StudioMetricCard({
  label,
  value,
  delta,
  deltaTone = "success",
  subtext,
}: {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: BadgeTone;
  subtext?: string;
}) {
  const deltaStyles: Record<BadgeTone, string> = {
    success: "bg-[var(--accent-wash)] text-[var(--primary)]",
    warning: "bg-[var(--warning-wash)] text-[var(--warning)]",
    error: "bg-[var(--destructive-wash)] text-[var(--destructive)]",
    neutral: "bg-[var(--surface)] text-[var(--muted-foreground)]",
  };

  return (
    <div className="st-bento-card p-5">
      <div className="font-mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--muted-foreground)]">
        {label}
      </div>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <span className="font-mono text-2xl font-semibold tabular-nums tracking-tight text-[var(--foreground)]">
          {value}
        </span>
        {delta && (
          <span
            className={`rounded-[var(--radius-sm)] px-1.5 py-0.5 font-mono text-[11px] font-medium tabular-nums ${deltaStyles[deltaTone]}`}
          >
            {delta}
          </span>
        )}
      </div>
      {subtext && <div className="mt-1.5 text-xs text-[var(--muted-foreground)]">{subtext}</div>}
    </div>
  );
}
