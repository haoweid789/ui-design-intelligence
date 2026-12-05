"use client";

import type { CSSProperties } from "react";
import {
  CheckCircle,
  Clock,
  LockSimple,
  ShieldCheck,
  WarningCircle,
  XCircle,
} from "@phosphor-icons/react";

export type BankingStatus =
  | "posted"
  | "insured"
  | "pending"
  | "scheduled"
  | "locked"
  | "alert";

export interface StatusBadgeProps {
  status: BankingStatus;
  label?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_META: Record<
  BankingStatus,
  {
    defaultLabel: string;
    wash: string;
    border: string;
    ink: string;
  }
> = {
  posted: {
    defaultLabel: "Posted",
    wash: "var(--bk-green-wash)",
    border: "var(--bk-green-border)",
    ink: "var(--success)",
  },
  insured: {
    defaultLabel: "Insured",
    wash: "var(--bk-blue-wash)",
    border: "var(--bk-blue-border)",
    ink: "var(--bk-blue-link)",
  },
  pending: {
    defaultLabel: "Pending",
    wash: "var(--bk-amber-wash)",
    border: "var(--bk-amber-border)",
    ink: "var(--warning)",
  },
  scheduled: {
    defaultLabel: "Scheduled",
    wash: "var(--bk-teal-wash)",
    border: "var(--bk-teal-border)",
    ink: "var(--bk-teal)",
  },
  locked: {
    defaultLabel: "Card Locked",
    wash: "var(--bk-amber-wash)",
    border: "var(--bk-amber-border)",
    ink: "var(--warning)",
  },
  alert: {
    defaultLabel: "Action Needed",
    wash: "var(--bk-crimson-wash)",
    border: "var(--bk-crimson-border)",
    ink: "var(--destructive)",
  },
};

/**
 * Bankline semantic status badge for posted entries, deposit protection,
 * pending ACH holds, and card security locks. 100% CSS-variable driven.
 */
export function StatusBadge({
  status,
  label,
  compact = false,
  className = "",
}: StatusBadgeProps) {
  const cfg = STATUS_META[status];
  const style: CSSProperties = {
    backgroundColor: cfg.wash,
    borderColor: cfg.border,
    color: cfg.ink,
    borderRadius: "var(--radius-xs)",
  };

  return (
    <span
      style={style}
      className={`bk-mono inline-flex items-center gap-1.5 border font-semibold ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[11px]"
      } ${className}`}
    >
      {status === "posted" && <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "insured" && <ShieldCheck className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {(status === "pending" || status === "scheduled") && (
        <Clock className="bk-live-dot h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />
      )}
      {status === "locked" && <LockSimple className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "alert" && <WarningCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      <span>{label ?? cfg.defaultLabel}</span>
    </span>
  );
}

export interface BankingMetricTileProps {
  label: string;
  value: string;
  delta?: string;
  status?: BankingStatus;
}

export function BankingMetricTile({
  label,
  value,
  delta,
  status = "insured",
}: BankingMetricTileProps) {
  return (
    <div className="bk-card p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium" style={{ color: "var(--muted-foreground)" }}>
          {label}
        </span>
        <StatusBadge status={status} compact />
      </div>
      <div className="bk-mono mt-2 text-2xl font-semibold tracking-tight">{value}</div>
      {delta && (
        <div className="mt-1 flex items-center gap-1 text-xs" style={{ color: "var(--muted-foreground)" }}>
          {status === "alert" && <XCircle className="h-3.5 w-3.5" style={{ color: "var(--destructive)" }} aria-hidden="true" />}
          <span>{delta}</span>
        </div>
      )}
    </div>
  );
}
