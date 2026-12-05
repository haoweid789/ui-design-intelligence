"use client";

import { CheckCircle, Clock, Flag, Sparkle, Warning } from "@phosphor-icons/react";

export type CareerBadgeTone = "match" | "coral" | "warning" | "error" | "neutral";

export interface StatusBadgeProps {
  label: string;
  tone?: CareerBadgeTone;
}

/**
 * Accessible Career status pill pairing semantic dual-mode washes,
 * Phosphor iconography, and tabular monospace typography so status is never conveyed by color alone.
 */
export function StatusBadge({ label, tone = "neutral" }: StatusBadgeProps) {
  const toneClasses: Record<CareerBadgeTone, string> = {
    match:
      "border-[var(--cr-highlight-border)] bg-[var(--cr-highlight-wash)] text-[var(--cr-highlight-ink)]",
    coral:
      "border-[var(--cr-accent-border)] bg-[var(--cr-accent-wash)] text-[var(--cr-accent-ink)]",
    warning:
      "border-[var(--cr-warning-border)] bg-[var(--cr-warning-wash)] text-[var(--cr-warning)]",
    error:
      "border-[var(--cr-destructive-border)] bg-[var(--cr-destructive-wash)] text-[var(--cr-destructive)]",
    neutral:
      "border-[var(--border)] bg-[var(--secondary)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold cr-tabular ${toneClasses[tone]}`}
    >
      {tone === "match" && <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "coral" && <Flag className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "warning" && <Clock className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "error" && <Warning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "neutral" && <Sparkle className="h-3 w-3 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}
