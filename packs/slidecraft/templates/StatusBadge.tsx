"use client";

import { CheckCircle, Clock, Sparkle, Warning } from "@phosphor-icons/react";

export type DeckBadgeTone = "published" | "draft" | "featured" | "alert" | "neutral";

/**
 * Semantic Slidecraft status pill for deck publishing states, AI outline badges, and warnings.
 */
export function StatusBadge({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: DeckBadgeTone;
}) {
  const toneClasses: Record<DeckBadgeTone, string> = {
    published: "border-[var(--success-border)] bg-[var(--success-wash)] text-[var(--success)]",
    draft: "border-[var(--warning-border)] bg-[var(--warning-wash)] text-[var(--warning)]",
    featured: "border-[var(--highlight-border)] bg-[var(--highlight-wash)] text-[var(--sc-lavender-ink)]",
    alert: "border-[var(--destructive-border)] bg-[var(--destructive-wash)] text-[var(--destructive)]",
    neutral: "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tabular-nums ${toneClasses[tone]}`}
    >
      {tone === "published" && <CheckCircle size={12} weight="fill" aria-hidden="true" />}
      {tone === "draft" && <Clock size={12} weight="fill" aria-hidden="true" />}
      {tone === "featured" && <Sparkle size={12} weight="fill" aria-hidden="true" />}
      {tone === "alert" && <Warning size={12} weight="fill" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}
