"use client";

import { CheckCircle, Lightning, TrendDown, TrendUp, Warning } from "@phosphor-icons/react";

export type BadgeTone = "success" | "warning" | "error" | "violet" | "coral" | "neutral";

export interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
  live?: boolean;
}

/**
 * Semantic Prism analytical status pill displaying experiment significance,
 * pipeline health, conversion uplift, drop-off warnings, and live stream indicators.
 */
export function StatusBadge({ label, tone = "neutral", live = false }: StatusBadgeProps) {
  const toneClasses: Record<BadgeTone, string> = {
    success: "border-[var(--success-border)] bg-[var(--success-wash)] text-[var(--success)]",
    warning: "border-[var(--warning-border)] bg-[var(--warning-wash)] text-[var(--warning)]",
    error: "border-[var(--destructive-border)] bg-[var(--destructive-wash)] text-[var(--destructive)]",
    violet: "border-[var(--accent-border)] bg-[var(--accent-wash)] text-[var(--pr-violet-ink)]",
    coral: "border-[var(--highlight-border)] bg-[var(--highlight-wash)] text-[var(--pr-coral-ink)]",
    neutral: "border-[var(--border)] bg-[var(--muted)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium pr-tabular ${toneClasses[tone]}`}
    >
      {live ? (
        <span
          className="h-1.5 w-1.5 rounded-full bg-current pr-live-dot"
          aria-hidden="true"
        />
      ) : tone === "success" ? (
        <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      ) : tone === "warning" ? (
        <Warning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      ) : tone === "error" ? (
        <TrendDown className="h-3 w-3 shrink-0" aria-hidden="true" />
      ) : tone === "violet" ? (
        <Lightning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      ) : tone === "coral" ? (
        <TrendUp className="h-3 w-3 shrink-0" aria-hidden="true" />
      ) : null}
      <span>{label}</span>
    </span>
  );
}
