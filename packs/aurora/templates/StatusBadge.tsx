"use client";

import type { CSSProperties } from "react";
import { CheckCircle, Clock, Lightning, WarningCircle } from "@phosphor-icons/react";

export type AuroraStatus = "online" | "allocated" | "busy" | "maintenance";

export interface StatusBadgeProps {
  status: AuroraStatus;
  label?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_MAP: Record<
  AuroraStatus,
  { defaultLabel: string; wash: string; border: string; ink: string }
> = {
  online: {
    defaultLabel: "350kW Online",
    wash: "var(--au-emerald-wash)",
    border: "var(--au-emerald-border)",
    ink: "var(--au-emerald)",
  },
  allocated: {
    defaultLabel: "Build Allocated",
    wash: "var(--au-cyan-wash)",
    border: "var(--au-cyan-border)",
    ink: "var(--highlight)",
  },
  busy: {
    defaultLabel: "Peak Queue",
    wash: "var(--au-amber-wash)",
    border: "var(--au-amber-border)",
    ink: "var(--primary)",
  },
  maintenance: {
    defaultLabel: "Maintenance",
    wash: "var(--au-crimson-wash)",
    border: "var(--au-crimson-border)",
    ink: "var(--destructive)",
  },
};

/**
 * Aurora strict 0px sharp charging hub & build allocation status badge.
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
      className={`au-mono inline-flex items-center gap-1.5 rounded-none border font-semibold uppercase tracking-[0.06em] ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2.5 py-0.5 text-[11px]"
      } ${className}`}
    >
      {status === "online" && <Lightning size={12} weight="fill" aria-hidden="true" />}
      {status === "allocated" && <CheckCircle size={12} weight="fill" aria-hidden="true" />}
      {status === "busy" && <Clock size={12} weight="bold" aria-hidden="true" />}
      {status === "maintenance" && <WarningCircle size={12} weight="fill" aria-hidden="true" />}
      <span>{label ?? cfg.defaultLabel}</span>
    </span>
  );
}
