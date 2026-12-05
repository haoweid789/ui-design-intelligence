"use client";

import { CheckCircle, Clock, Heart, Warning } from "@phosphor-icons/react";

export type BadgeTone = "success" | "warning" | "error" | "saved" | "neutral";

/**
 * Semantic Estate listing status pill displaying availability, pending reviews, alerts, and saved states.
 */
export function StatusBadge({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: BadgeTone;
}) {
  const toneClasses: Record<BadgeTone, string> = {
    success: "border-[var(--success-border)] bg-[var(--success-wash)] text-[var(--success)]",
    warning: "border-[var(--warning-border)] bg-[var(--warning-wash)] text-[var(--warning)]",
    error: "border-[var(--destructive-border)] bg-[var(--destructive-wash)] text-[var(--destructive)]",
    saved: "border-[var(--saved-border)] bg-[var(--saved-wash)] text-[var(--saved-foreground)]",
    neutral: "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium tabular-nums ${toneClasses[tone]}`}
    >
      {tone === "success" && <CheckCircle className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "warning" && <Clock className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "error" && <Warning className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "saved" && <Heart className="h-3 w-3" weight="fill" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}
