"use client";

import {
  CheckCircle,
  Lightning,
  Pulse,
  Sparkle,
  Warning,
} from "@phosphor-icons/react";

export type BiometricBadgeTone =
  | "optimal"
  | "attention"
  | "strain"
  | "alert"
  | "synced"
  | "neutral";

export interface StatusBadgeProps {
  label: string;
  tone?: BiometricBadgeTone;
  live?: boolean;
  className?: string;
}

/**
 * Semantic Solis biometric status pill pairing earth-tone washes with
 * color-independent Phosphor icons and optional offscreen-pausable live indicator.
 */
export function StatusBadge({
  label,
  tone = "neutral",
  live = false,
  className = "",
}: StatusBadgeProps) {
  const toneClasses: Record<BiometricBadgeTone, string> = {
    optimal:
      "border-[var(--success-border)] bg-[var(--success-wash)] text-[var(--success)]",
    attention:
      "border-[var(--warning-border)] bg-[var(--warning-wash)] text-[var(--warning)]",
    strain:
      "border-[var(--strain-border)] bg-[var(--strain-wash)] text-[var(--strain-ink)]",
    alert:
      "border-[var(--destructive-border)] bg-[var(--destructive-wash)] text-[var(--destructive)]",
    synced:
      "border-[var(--synced-border)] bg-[var(--synced-wash)] text-[var(--synced-ink)]",
    neutral:
      "border-[var(--border)] bg-[var(--secondary)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tabular-nums leading-none ${toneClasses[tone]} ${className}`.trim()}
    >
      {live ? (
        <span
          aria-hidden="true"
          className="sl-breath-dot inline-block h-1.5 w-1.5 rounded-full bg-current"
        />
      ) : (
        <>
          {tone === "optimal" && (
            <CheckCircle className="h-3.5 w-3.5 shrink-0" weight="fill" aria-hidden="true" />
          )}
          {tone === "attention" && (
            <Sparkle className="h-3.5 w-3.5 shrink-0" weight="fill" aria-hidden="true" />
          )}
          {tone === "strain" && (
            <Lightning className="h-3.5 w-3.5 shrink-0" weight="fill" aria-hidden="true" />
          )}
          {tone === "alert" && (
            <Warning className="h-3.5 w-3.5 shrink-0" weight="fill" aria-hidden="true" />
          )}
          {tone === "synced" && (
            <Pulse className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
        </>
      )}
      <span>{label}</span>
    </span>
  );
}
