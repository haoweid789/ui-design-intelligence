"use client";

import { CheckCircle, Clock, Warning } from "@phosphor-icons/react";

export type BadgeTone = "success" | "warning" | "error" | "neutral";

/**
 * Semantic Folio status pill bound to contextual pastel tint tokens in both Light and Dark modes.
 */
export function StatusBadge({ label, tone = "neutral" }: { label: string; tone?: BadgeTone }) {
  const styles: Record<BadgeTone, string> = {
    success:
      "border-[var(--fl-tint-green-border)] bg-[var(--fl-tint-green)] text-[var(--fl-tint-green-ink)]",
    warning:
      "border-[var(--fl-tint-amber-border)] bg-[var(--fl-tint-amber)] text-[var(--fl-tint-amber-ink)]",
    error:
      "border-[var(--fl-tint-pink-border)] bg-[var(--fl-tint-pink)] text-[var(--fl-tint-pink-ink)]",
    neutral:
      "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius)] border px-2 py-0.5 font-mono text-[10.5px] font-medium ${styles[tone]}`}
    >
      {tone === "success" && <CheckCircle className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "warning" && <Clock className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "error" && <Warning className="h-3 w-3" weight="fill" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}
