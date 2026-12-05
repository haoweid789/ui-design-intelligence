"use client";

import type { CSSProperties } from "react";
import {
  ArrowsClockwise,
  CheckCircle,
  GitBranch,
  Warning,
  XCircle,
} from "@phosphor-icons/react";

export type MonographStatus = "online" | "merged" | "open" | "validating" | "blocked";

export interface StatusBadgeProps {
  status: MonographStatus;
  label?: string;
  detail?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_STYLE: Record<
  MonographStatus,
  { defaultLabel: string; wash: string; border: string; ink: string }
> = {
  online: {
    defaultLabel: "ONLINE",
    wash: "var(--mg-emerald-wash)",
    border: "var(--mg-emerald-border)",
    ink: "var(--success)",
  },
  merged: {
    defaultLabel: "MERGED",
    wash: "var(--mg-emerald-wash)",
    border: "var(--mg-emerald-border)",
    ink: "var(--success)",
  },
  open: {
    defaultLabel: "OPEN",
    wash: "var(--mg-link-wash)",
    border: "var(--mg-link-border)",
    ink: "var(--mg-link)",
  },
  validating: {
    defaultLabel: "VALIDATING",
    wash: "var(--mg-amber-wash)",
    border: "var(--mg-amber-border)",
    ink: "var(--warning)",
  },
  blocked: {
    defaultLabel: "BLOCKED",
    wash: "var(--mg-crimson-wash)",
    border: "var(--mg-crimson-border)",
    ink: "var(--destructive)",
  },
};

/**
 * Monograph sharp 0px database & schema branch status marker.
 * 100% driven by semantic CSS variables with zero hardcoded hex values.
 */
export function StatusBadge({
  status,
  label,
  detail,
  compact = false,
  className = "",
}: StatusBadgeProps) {
  const cfg = STATUS_STYLE[status];
  const style: CSSProperties = {
    backgroundColor: cfg.wash,
    borderColor: cfg.border,
    color: cfg.ink,
  };

  return (
    <span
      style={style}
      className={`mg-mono inline-flex items-center gap-1.5 rounded-none border font-semibold ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[11px]"
      } ${className}`}
    >
      {(status === "online" || status === "merged") && (
        <CheckCircle size={12} weight="fill" aria-hidden="true" />
      )}
      {status === "open" && <GitBranch size={12} weight="bold" aria-hidden="true" />}
      {status === "validating" && (
        <ArrowsClockwise size={12} weight="bold" aria-hidden="true" />
      )}
      {status === "blocked" && <XCircle size={12} weight="fill" aria-hidden="true" />}
      <span>{label ?? cfg.defaultLabel}</span>
      {detail && (
        <span className="border-l border-current pl-1.5 opacity-90">{detail}</span>
      )}
    </span>
  );
}

export interface ManualMetricTileProps {
  label: string;
  value: string;
  status?: MonographStatus;
  subtext?: string;
}

/**
 * Monograph sharp 0px tabular database metric tile.
 */
export function ManualMetricTile({
  label,
  value,
  status = "online",
  subtext,
}: ManualMetricTileProps) {
  return (
    <div className="mg-box mg-mono p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--muted-foreground)]">
          {label}
        </span>
        <StatusBadge status={status} compact />
      </div>
      <div className="mt-2 text-[22px] font-bold tracking-[-0.02em] text-[var(--foreground)]">
        {value}
      </div>
      {subtext && (
        <p className="mt-1.5 flex items-center gap-1 text-[11px] text-[var(--muted-foreground)]">
          {status === "blocked" && <Warning size={12} weight="bold" aria-hidden="true" />}
          <span>{subtext}</span>
        </p>
      )}
    </div>
  );
}
