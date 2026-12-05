"use client";

import type { CSSProperties } from "react";
import {
  ArrowsClockwise,
  CheckCircle,
  Clock,
  Warning,
  XCircle,
} from "@phosphor-icons/react";

export type CarrierStatus =
  | "optimal"
  | "degraded"
  | "maintenance"
  | "outage"
  | "provisioning";

export interface StatusBadgeProps {
  status: CarrierStatus;
  label?: string;
  detail?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_CFG: Record<
  CarrierStatus,
  { defaultLabel: string; wash: string; border: string; ink: string }
> = {
  optimal: {
    defaultLabel: "OPTIMAL",
    wash: "var(--tc-optimal-wash)",
    border: "var(--tc-optimal-border)",
    ink: "var(--tc-optimal)",
  },
  degraded: {
    defaultLabel: "DEGRADED",
    wash: "var(--tc-degraded-wash)",
    border: "var(--tc-degraded-border)",
    ink: "var(--tc-degraded)",
  },
  maintenance: {
    defaultLabel: "MAINTENANCE",
    wash: "var(--tc-maintenance-wash)",
    border: "var(--tc-maintenance-border)",
    ink: "var(--tc-maintenance)",
  },
  outage: {
    defaultLabel: "OUTAGE",
    wash: "var(--tc-outage-wash)",
    border: "var(--tc-outage-border)",
    ink: "var(--tc-outage)",
  },
  provisioning: {
    defaultLabel: "PROVISIONING",
    wash: "var(--tc-red-wash)",
    border: "var(--tc-red-border)",
    ink: "var(--tc-red)",
  },
};

/**
 * Telecom Global sharp 0px SLA and cell tower status badge.
 * 100% CSS-variable driven with zero hardcoded hex values.
 */
export function StatusBadge({
  status,
  label,
  detail,
  compact = false,
  className = "",
}: StatusBadgeProps) {
  const cfg = STATUS_CFG[status];
  const style: CSSProperties = {
    backgroundColor: cfg.wash,
    borderColor: cfg.border,
    color: cfg.ink,
  };

  return (
    <span
      style={style}
      className={`tc-mono inline-flex items-center gap-1.5 rounded-none border font-bold tracking-[0.04em] ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"
      } ${className}`}
    >
      {status === "optimal" && <CheckCircle size={12} weight="fill" aria-hidden="true" />}
      {status === "degraded" && <Warning size={12} weight="fill" aria-hidden="true" />}
      {status === "maintenance" && <Clock size={12} weight="bold" aria-hidden="true" />}
      {status === "outage" && <XCircle size={12} weight="fill" aria-hidden="true" />}
      {status === "provisioning" && <ArrowsClockwise size={12} weight="bold" aria-hidden="true" />}
      <span>{label ?? cfg.defaultLabel}</span>
      {detail && <span className="border-l border-current pl-1.5 opacity-90">{detail}</span>}
    </span>
  );
}

export interface CarrierKpiTileProps {
  label: string;
  value: string;
  status?: CarrierStatus;
  subtext?: string;
}

/**
 * Telecom Global sharp 0px KPI telemetry tile.
 */
export function CarrierKpiTile({
  label,
  value,
  status = "optimal",
  subtext,
}: CarrierKpiTileProps) {
  return (
    <div className="tc-tile p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="tc-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
          {label}
        </span>
        <StatusBadge status={status} compact />
      </div>
      <div className="tc-mono mt-2.5 text-[26px] font-bold tracking-[-0.02em] text-[var(--foreground)]">
        {value}
      </div>
      {subtext && (
        <p className="mt-1 text-[12px] text-[var(--muted-foreground)]">{subtext}</p>
      )}
    </div>
  );
}
