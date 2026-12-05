"use client";

import { CheckCircle, Clock, Warning } from "@phosphor-icons/react";

export type BadgeTone = "success" | "warning" | "error" | "neutral";

/**
 * Cipher semantic status badge driven strictly by CSS variables across Dark and Light modes.
 */
export function StatusBadge({ label, tone = "neutral" }: { label: string; tone?: BadgeTone }) {
  const styles: Record<BadgeTone, string> = {
    success: "border-[var(--success-border)] bg-[var(--success-wash)] text-[var(--success)]",
    warning: "border-[var(--warning-border)] bg-[var(--warning-wash)] text-[var(--warning)]",
    error: "border-[var(--destructive-border)] bg-[var(--destructive-wash)] text-[var(--destructive)]",
    neutral: "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10.5px] font-medium tabular-nums ${styles[tone]}`}
    >
      {tone === "success" && <CheckCircle className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "warning" && <Clock className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "error" && <Warning className="h-3 w-3" weight="fill" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}
