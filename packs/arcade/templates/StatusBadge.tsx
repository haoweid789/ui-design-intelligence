"use client";

import { CheckCircle, Clock, Warning } from "@phosphor-icons/react";

export type BadgeTone = "success" | "warning" | "error" | "neutral";

/**
 * Neo-brutalist Arcade status badge bound strictly to semantic CSS tokens
 * with 2px borders, high-contrast ink pairings, and offset pill shadow.
 */
export function StatusBadge({ label, tone = "neutral" }: { label: string; tone?: BadgeTone }) {
  const styles: Record<BadgeTone, string> = {
    success: "border-[var(--border)] bg-[var(--success)] text-[var(--success-foreground)]",
    warning: "border-[var(--border)] bg-[var(--warning)] text-[var(--warning-foreground)]",
    error: "border-[var(--border)] bg-[var(--destructive)] text-[var(--destructive-foreground)]",
    neutral: "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius)] border-2 px-2 py-0.5 font-mono text-[10.5px] font-bold uppercase tracking-wide shadow-[var(--ar-shadow-pill)] ${styles[tone]}`}
    >
      {tone === "success" && <CheckCircle aria-hidden="true" className="h-3 w-3" weight="fill" />}
      {tone === "warning" && <Clock aria-hidden="true" className="h-3 w-3" weight="fill" />}
      {tone === "error" && <Warning aria-hidden="true" className="h-3 w-3" weight="fill" />}
      <span>{label}</span>
    </span>
  );
}
