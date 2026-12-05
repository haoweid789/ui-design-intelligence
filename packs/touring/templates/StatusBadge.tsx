"use client";

import type { CSSProperties } from "react";
import { CheckCircle, Clock, FlagCheckered, WarningCircle } from "@phosphor-icons/react";

export type TouringStatus = "verified" | "allocated" | "caution" | "redline";

export interface StatusBadgeProps {
  status: TouringStatus;
  label?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_MAP: Record<
  TouringStatus,
  { defaultLabel: string; wash: string; border: string; ink: string }
> = {
  verified: {
    defaultLabel: "Verified Lap",
    wash: "var(--tr-emerald-wash)",
    border: "var(--tr-emerald-border)",
    ink: "var(--tr-emerald)",
  },
  allocated: {
    defaultLabel: "Build Allocated",
    wash: "var(--tr-cobalt-wash)",
    border: "var(--tr-cobalt-border)",
    ink: "var(--tr-ice)",
  },
  caution: {
    defaultLabel: "Damp Surface",
    wash: "var(--tr-amber-wash)",
    border: "var(--tr-amber-border)",
    ink: "var(--tr-amber)",
  },
  redline: {
    defaultLabel: "Track Spec",
    wash: "var(--tr-crimson-wash)",
    border: "var(--tr-crimson-border)",
    ink: "var(--highlight)",
  },
};

/**
 * Touring sharp 2px track-day lap verification & chassis allocation badge.
 */
export function StatusBadge({
  status,
  label,
  compact = false,
  className = "",
}: StatusBadgeProps) {
  const cfg = STATUS_MAP[status];
  const style: CSSProperties = {
    backgroundColor: cfg.wash,
    borderColor: cfg.border,
    color: cfg.ink,
  };

  return (
    <span
      style={style}
      className={`tr-mono inline-flex items-center gap-1.5 rounded-[2px] border font-semibold uppercase tracking-[0.06em] ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2.5 py-0.5 text-[11px]"
      } ${className}`}
    >
      {status === "verified" && <CheckCircle size={12} weight="fill" aria-hidden="true" />}
      {status === "allocated" && <FlagCheckered size={12} weight="fill" aria-hidden="true" />}
      {status === "caution" && <Clock size={12} weight="bold" aria-hidden="true" />}
      {status === "redline" && <WarningCircle size={12} weight="fill" aria-hidden="true" />}
      <span>{label ?? cfg.defaultLabel}</span>
    </span>
  );
}
