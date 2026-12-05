"use client";

import {
  CheckCircle,
  Lightning,
  LockSimple,
  Pulse,
  ShieldCheck,
  Warning,
} from "@phosphor-icons/react";

export type ExchangeBadgeTone =
  | "filled"
  | "partial"
  | "open"
  | "cancelled"
  | "custody"
  | "prime"
  | "neutral";

export interface StatusBadgeProps {
  label: string;
  tone?: ExchangeBadgeTone;
  animateEnter?: boolean;
}

/**
 * Colorblind-safe Vault execution and custody status badge pairing verified Phosphor
 * glyphs, explicit uppercase labels, crisp 4px geometry, and WCAG-verified washes.
 */
export function StatusBadge({
  label,
  tone = "neutral",
  animateEnter = false,
}: StatusBadgeProps) {
  const toneClasses: Record<ExchangeBadgeTone, string> = {
    filled:
      "border-[var(--success-border)] bg-[var(--success-wash)] text-[var(--success)]",
    partial:
      "border-[var(--warning-border)] bg-[var(--warning-wash)] text-[var(--warning)]",
    open:
      "border-[var(--vt-cyan-border)] bg-[var(--vt-cyan-wash)] text-[var(--vt-cyan)]",
    cancelled:
      "border-[var(--destructive-border)] bg-[var(--destructive-wash)] text-[var(--destructive)]",
    custody:
      "border-[var(--border)] bg-[var(--secondary)] text-[var(--foreground)]",
    prime:
      "border-[var(--border)] bg-[var(--primary)] text-[var(--primary-foreground)]",
    neutral:
      "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`vt-tabular inline-flex items-center gap-1 rounded-[var(--radius)] border px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide ${
        toneClasses[tone]
      } ${animateEnter ? "vt-fill-toast" : ""}`}
    >
      {tone === "filled" && (
        <CheckCircle className="h-3 w-3" weight="fill" aria-hidden="true" />
      )}
      {tone === "partial" && (
        <Pulse className="h-3 w-3" weight="bold" aria-hidden="true" />
      )}
      {tone === "open" && (
        <Lightning className="h-3 w-3" weight="fill" aria-hidden="true" />
      )}
      {tone === "cancelled" && (
        <Warning className="h-3 w-3" weight="fill" aria-hidden="true" />
      )}
      {tone === "custody" && (
        <LockSimple className="h-3 w-3" weight="fill" aria-hidden="true" />
      )}
      {tone === "prime" && (
        <ShieldCheck className="h-3 w-3" weight="fill" aria-hidden="true" />
      )}
      <span>{label}</span>
    </span>
  );
}
