"use client";

import {
  CheckCircle,
  LockSimple,
  Pulse,
  Sparkle,
  Warning,
} from "@phosphor-icons/react";

export type SpendBadgeTone =
  | "approved"
  | "pending"
  | "flagged"
  | "frozen"
  | "policy"
  | "neutral";

export interface StatusBadgeProps {
  label: string;
  tone?: SpendBadgeTone;
  animatePop?: boolean;
}

/**
 * Colorblind-safe Tally status pill pairing semantic icon glyphs, explicit text labels,
 * and WCAG-verified status washes across Light and Dark themes.
 */
export function StatusBadge({
  label,
  tone = "neutral",
  animatePop = false,
}: StatusBadgeProps) {
  const toneClasses: Record<SpendBadgeTone, string> = {
    approved:
      "border-[var(--success-border)] bg-[var(--success-wash)] text-[var(--success)]",
    pending:
      "border-[var(--warning-border)] bg-[var(--warning-wash)] text-[var(--warning)]",
    flagged:
      "border-[var(--destructive-border)] bg-[var(--destructive-wash)] text-[var(--destructive)]",
    frozen:
      "border-[var(--border)] bg-[var(--tl-charcoal)] text-[var(--tl-on-charcoal)]",
    policy:
      "border-[var(--border)] bg-[var(--primary)] text-[var(--primary-foreground)]",
    neutral:
      "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium tabular-nums ${
        toneClasses[tone]
      } ${animatePop ? "tl-approval-pop" : ""}`}
    >
      {tone === "approved" && (
        <CheckCircle className="h-3 w-3" weight="fill" aria-hidden="true" />
      )}
      {tone === "pending" && (
        <Pulse className="h-3 w-3" weight="bold" aria-hidden="true" />
      )}
      {tone === "flagged" && (
        <Warning className="h-3 w-3" weight="fill" aria-hidden="true" />
      )}
      {tone === "frozen" && (
        <LockSimple className="h-3 w-3" weight="fill" aria-hidden="true" />
      )}
      {tone === "policy" && (
        <Sparkle className="h-3 w-3" weight="fill" aria-hidden="true" />
      )}
      <span>{label}</span>
    </span>
  );
}
