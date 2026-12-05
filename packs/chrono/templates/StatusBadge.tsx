"use client";

import { CheckCircle, Clock, Warning } from "@phosphor-icons/react";

export type BadgeTone = "success" | "warning" | "error" | "neutral";

/**
 * Semantic booking & sync status badge bound strictly to Chrono CSS custom properties.
 */
export function StatusBadge({ label, tone = "neutral" }: { label: string; tone?: BadgeTone }) {
  const styles: Record<BadgeTone, string> = {
    success: "border-[var(--highlight)] bg-[var(--highlight-wash)] text-[var(--booked-ink)]",
    warning: "border-[var(--warning)] bg-[var(--warning-wash)] text-[var(--warning)]",
    error: "border-[var(--destructive)] bg-[var(--destructive-wash)] text-[var(--destructive-ink)]",
    neutral: "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10.5px] font-medium ${styles[tone]}`}
    >
      {tone === "success" && <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "warning" && <Clock className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "error" && <Warning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}

/**
 * Tabular KPI card for scheduling dashboards (booked calls, show rate, response SLA).
 */
export function MetricCard({
  label,
  value,
  delta,
  deltaTone = "positive",
  featured = false,
  subtext,
}: {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  featured?: boolean;
  subtext?: string;
}) {
  const deltaClass =
    deltaTone === "positive"
      ? "bg-[var(--highlight-wash)] text-[var(--booked-ink)]"
      : deltaTone === "negative"
        ? "bg-[var(--destructive-wash)] text-[var(--destructive-ink)]"
        : "bg-[var(--surface)] text-[var(--muted-foreground)]";

  return (
    <div
      className={`rounded-[var(--radius-lg)] border p-5 shadow-[var(--cr-shadow-card)] ${
        featured
          ? "border-[var(--primary)] bg-[var(--cr-surface-warm)]"
          : "border-[var(--border)] bg-[var(--card)]"
      }`}
    >
      <div className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
        {label}
      </div>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <span className="font-mono text-[28px] font-bold tabular-nums tracking-[-0.03em] text-[var(--foreground)]">
          {value}
        </span>
        {delta && (
          <span
            className={`rounded-[var(--radius-sm)] px-1.5 py-0.5 font-mono text-[11px] font-medium tabular-nums ${deltaClass}`}
          >
            {delta}
          </span>
        )}
      </div>
      {subtext && <div className="mt-1.5 text-xs text-[var(--muted-foreground)]">{subtext}</div>}
    </div>
  );
}
