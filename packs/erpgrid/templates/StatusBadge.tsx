"use client";

import type { CSSProperties } from "react";
import {
  CheckCircle,
  Clock,
  Lock,
  Warning,
  XCircle,
} from "@phosphor-icons/react";

export type ErpStatus =
  | "approved"
  | "posted"
  | "pending"
  | "held"
  | "exception"
  | "locked";

export interface StatusBadgeProps {
  status: ErpStatus;
  label?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_MAP: Record<
  ErpStatus,
  {
    defaultLabel: string;
    wash: string;
    border: string;
    ink: string;
  }
> = {
  approved: {
    defaultLabel: "Approved",
    wash: "var(--ep-success-wash)",
    border: "var(--ep-success-border)",
    ink: "var(--success)",
  },
  posted: {
    defaultLabel: "Posted",
    wash: "var(--ep-cobalt-wash)",
    border: "var(--ep-cobalt-border)",
    ink: "var(--primary)",
  },
  pending: {
    defaultLabel: "Pending",
    wash: "var(--ep-warning-wash)",
    border: "var(--ep-warning-border)",
    ink: "var(--warning)",
  },
  held: {
    defaultLabel: "On Hold",
    wash: "var(--ep-crimson-wash)",
    border: "var(--ep-crimson-border)",
    ink: "var(--destructive)",
  },
  exception: {
    defaultLabel: "Exception",
    wash: "var(--ep-crimson-wash)",
    border: "var(--ep-crimson-border)",
    ink: "var(--destructive)",
  },
  locked: {
    defaultLabel: "Locked",
    wash: "var(--ep-neutral-wash)",
    border: "var(--ep-neutral-border)",
    ink: "var(--muted-foreground)",
  },
};

/**
 * Erpgrid 0.25rem semantic status chip driven 100% by CSS variables.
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
      className={`ep-mono inline-flex items-center gap-1.5 rounded-[var(--radius)] border font-medium uppercase tracking-wider ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[11px]"
      } ${className}`}
    >
      {(status === "approved" || status === "posted") && (
        <CheckCircle size={12} weight="fill" aria-hidden="true" />
      )}
      {status === "pending" && <Clock size={12} weight="bold" aria-hidden="true" />}
      {status === "held" && <Warning size={12} weight="fill" aria-hidden="true" />}
      {status === "exception" && <XCircle size={12} weight="fill" aria-hidden="true" />}
      {status === "locked" && <Lock size={12} weight="bold" aria-hidden="true" />}
      <span>{label ?? cfg.defaultLabel}</span>
    </span>
  );
}
