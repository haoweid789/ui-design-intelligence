"use client";

import { CheckCircle, Pulse, Sparkle, Star, Warning } from "@phosphor-icons/react";

export type EditorialBadgeTone = "live" | "exclusive" | "review" | "correction" | "neutral";

/**
 * Broadsheet mono-uppercase status pill framed with crisp 1px hairlines and zero drop shadow.
 */
export function StatusBadge({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: EditorialBadgeTone;
}) {
  const toneClasses: Record<EditorialBadgeTone, string> = {
    live: "border-[var(--success-border)] bg-[var(--success-wash)] text-[var(--success)]",
    exclusive:
      "border-[var(--exclusive-border)] bg-[var(--exclusive-wash)] text-[var(--exclusive-foreground)]",
    review: "border-[var(--warning-border)] bg-[var(--warning-wash)] text-[var(--warning)]",
    correction:
      "border-[var(--destructive-border)] bg-[var(--destructive-wash)] text-[var(--destructive)]",
    neutral: "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 bs-mono-caps text-[10px] font-bold ${toneClasses[tone]}`}
    >
      {tone === "live" && <Pulse className="h-3 w-3" weight="bold" aria-hidden="true" />}
      {tone === "exclusive" && <Sparkle className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "review" && <Star className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "correction" && <Warning className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "neutral" && <CheckCircle className="h-3 w-3" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}
