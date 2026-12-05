"use client";

import { CheckCircle, Clock, Flame, ThermometerCold, TrendUp } from "@phosphor-icons/react";

export type DealThermalState = "hot" | "warm" | "cold" | "verified" | "expired";

export interface StatusBadgeProps {
  state: DealThermalState;
  label?: string;
  className?: string;
}

const STATE_STYLES: Record<
  DealThermalState,
  { label: string; bg: string; border: string; ink: string }
> = {
  hot: {
    label: "Hot Deal",
    bg: "var(--dp-hot-wash)",
    border: "var(--dp-hot-border)",
    ink: "var(--dp-hot)",
  },
  warm: {
    label: "Rising",
    bg: "var(--dp-warm-wash)",
    border: "var(--dp-warm-border)",
    ink: "var(--dp-warm)",
  },
  cold: {
    label: "Cold",
    bg: "var(--dp-cold-wash)",
    border: "var(--dp-cold-border)",
    ink: "var(--dp-cold)",
  },
  verified: {
    label: "Verified",
    bg: "var(--dp-green-wash)",
    border: "var(--dp-green-border)",
    ink: "var(--primary)",
  },
  expired: {
    label: "Expired",
    bg: "var(--muted)",
    border: "var(--border)",
    ink: "var(--dp-expired)",
  },
};

/**
 * Semantic deal temperature & verification badge pairing Phosphor icons with
 * WCAG 2.2 AA foreground variables across Light and Dark modes.
 */
export function StatusBadge({ state, label, className = "" }: StatusBadgeProps) {
  const cfg = STATE_STYLES[state];
  return (
    <span
      className={`dp-mono inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-bold ${
        state === "hot" ? "dp-hot-pulse" : ""
      } ${className}`.trim()}
      style={{
        borderRadius: "var(--radius-xs)",
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        color: cfg.ink,
      }}
    >
      {state === "hot" ? (
        <Flame size={12} weight="fill" aria-hidden="true" />
      ) : state === "warm" ? (
        <TrendUp size={12} weight="bold" aria-hidden="true" />
      ) : state === "cold" ? (
        <ThermometerCold size={12} weight="bold" aria-hidden="true" />
      ) : state === "verified" ? (
        <CheckCircle size={12} weight="fill" aria-hidden="true" />
      ) : (
        <Clock size={12} aria-hidden="true" />
      )}
      <span>{label ?? cfg.label}</span>
    </span>
  );
}
