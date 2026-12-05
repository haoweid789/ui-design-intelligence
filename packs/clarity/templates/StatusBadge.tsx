"use client";

import { CheckCircle, Sparkle, Warning, WarningCircle } from "@phosphor-icons/react";

export type StatusTone = "verified" | "teal" | "warning" | "error" | "neutral";

export interface StatusBadgeProps {
  label: string;
  tone?: StatusTone;
  live?: boolean;
}

/**
 * Accessible Clarity verification and retrieval telemetry badge combining icons,
 * text labels, tabular monospace numerals, and offscreen-pausable live indicators.
 */
export function StatusBadge({ label, tone = "neutral", live = false }: StatusBadgeProps) {
  const toneClasses: Record<StatusTone, string> = {
    verified:
      "border-[var(--cl-success-border)] bg-[var(--cl-success-wash)] text-[var(--cl-success)]",
    teal: "border-[var(--cl-accent-border)] bg-[var(--cl-accent-soft)] text-[var(--cl-accent-ink)]",
    warning:
      "border-[var(--cl-warning-border)] bg-[var(--cl-warning-wash)] text-[var(--cl-warning)]",
    error:
      "border-[var(--cl-destructive-border)] bg-[var(--cl-destructive-wash)] text-[var(--cl-destructive)]",
    neutral: "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium cl-tabular ${toneClasses[tone]}`}
    >
      {live ? (
        <span
          className="h-1.5 w-1.5 rounded-full bg-current cl-live-dot"
          aria-hidden="true"
        />
      ) : tone === "verified" ? (
        <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      ) : tone === "teal" ? (
        <Sparkle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      ) : tone === "warning" ? (
        <Warning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      ) : tone === "error" ? (
        <WarningCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      ) : null}
      <span>{label}</span>
    </span>
  );
}
