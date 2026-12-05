"use client";

import { CheckCircle, Clock, Lock, Sparkle } from "@phosphor-icons/react";

export type BoardBadgeTone = "live" | "voting" | "highlight" | "locked" | "neutral";

/**
 * Semantic Whiteboard workshop pill badge with AAA dark ink over sunlit yellow highlights.
 */
export function StatusBadge({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: BoardBadgeTone;
}) {
  const toneClasses: Record<BoardBadgeTone, string> = {
    live: "border-[var(--success-border)] bg-[var(--success-wash)] text-[var(--success)]",
    voting: "border-[var(--border)] bg-[var(--highlight)] text-[var(--highlight-foreground)]",
    highlight: "border-[var(--border)] bg-[var(--accent-wash)] text-[var(--primary)]",
    locked: "border-[var(--destructive-border)] bg-[var(--destructive-wash)] text-[var(--destructive)]",
    neutral: "border-[var(--border)] bg-[var(--secondary)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${toneClasses[tone]}`}
    >
      {tone === "live" && <CheckCircle size={12} weight="fill" aria-hidden="true" />}
      {tone === "voting" && <Sparkle size={12} weight="fill" aria-hidden="true" />}
      {tone === "locked" && <Lock size={12} weight="fill" aria-hidden="true" />}
      {tone === "highlight" && <Clock size={12} weight="fill" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}
