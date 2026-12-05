"use client";

import type { CSSProperties } from "react";
import {
  CheckCircle,
  Clock,
  ContactlessPayment,
  Receipt,
  Warning,
  XCircle,
} from "@phosphor-icons/react";

export type RegisterPaymentStatus =
  | "approved"
  | "tap-ready"
  | "pending"
  | "refunded"
  | "declined";

export interface StatusBadgeProps {
  status: RegisterPaymentStatus;
  label?: string;
  amountLabel?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_CONFIG: Record<
  RegisterPaymentStatus,
  {
    defaultLabel: string;
    wash: string;
    border: string;
    ink: string;
  }
> = {
  approved: {
    defaultLabel: "Approved",
    wash: "var(--rg-success-wash)",
    border: "var(--rg-success-border)",
    ink: "var(--success)",
  },
  "tap-ready": {
    defaultLabel: "Tap Ready",
    wash: "var(--rg-cobalt-wash)",
    border: "var(--rg-cobalt-border)",
    ink: "var(--primary)",
  },
  pending: {
    defaultLabel: "Pending Tip",
    wash: "var(--rg-warning-wash)",
    border: "var(--rg-warning-border)",
    ink: "var(--warning)",
  },
  refunded: {
    defaultLabel: "Refunded",
    wash: "var(--rg-plum-wash)",
    border: "var(--rg-plum-border)",
    ink: "var(--rg-plum)",
  },
  declined: {
    defaultLabel: "Declined",
    wash: "var(--rg-destructive-wash)",
    border: "var(--rg-destructive-border)",
    ink: "var(--destructive)",
  },
};

/**
 * Register semantic payment & terminal status badge driven 100% by CSS variables.
 */
export function StatusBadge({
  status,
  label,
  amountLabel,
  compact = false,
  className = "",
}: StatusBadgeProps) {
  const cfg = STATUS_CONFIG[status];
  const style: CSSProperties = {
    backgroundColor: cfg.wash,
    borderColor: cfg.border,
    color: cfg.ink,
  };

  return (
    <span
      style={style}
      className={`rg-mono inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border font-semibold ${
        compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-0.5 text-[11px]"
      } ${className}`}
    >
      {status === "approved" && (
        <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      {status === "tap-ready" && (
        <ContactlessPayment className="rg-status-dot h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />
      )}
      {status === "pending" && (
        <Clock className="h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />
      )}
      {status === "refunded" && (
        <Receipt className="h-3 w-3 shrink-0" weight="regular" aria-hidden="true" />
      )}
      {status === "declined" && (
        <XCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      <span>{label ?? cfg.defaultLabel}</span>
      {amountLabel && (
        <span className="border-l border-current/25 pl-1.5">{amountLabel}</span>
      )}
    </span>
  );
}

export interface RegisterMetricCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  status?: RegisterPaymentStatus;
  subtext?: string;
}

/**
 * Register flat-elevation KPI card with tabular figures and semantic status pill.
 */
export function RegisterMetricCard({
  label,
  value,
  delta,
  deltaTone = "positive",
  status = "approved",
  subtext,
}: RegisterMetricCardProps) {
  const deltaStyle: CSSProperties =
    deltaTone === "positive"
      ? { backgroundColor: "var(--rg-success-wash)", color: "var(--success)" }
      : deltaTone === "negative"
        ? { backgroundColor: "var(--rg-destructive-wash)", color: "var(--destructive)" }
        : { backgroundColor: "var(--muted)", color: "var(--muted-foreground)" };

  return (
    <div className="rg-card p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="rg-mono text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
          {label}
        </span>
        <StatusBadge status={status} compact />
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-2">
        <span className="rg-mono text-[28px] font-semibold tracking-[-0.03em] text-[var(--foreground)]">
          {value}
        </span>
        {delta && (
          <span
            style={deltaStyle}
            className="rg-mono inline-flex items-center gap-1 rounded-[var(--radius-xs)] px-2 py-0.5 text-[11px] font-semibold"
          >
            {deltaTone === "negative" && (
              <Warning className="h-3 w-3" weight="fill" aria-hidden="true" />
            )}
            <span>{delta}</span>
          </span>
        )}
      </div>

      {subtext && (
        <p className="mt-2 text-[12.5px] leading-[1.45] text-[var(--muted-foreground)]">
          {subtext}
        </p>
      )}
    </div>
  );
}
