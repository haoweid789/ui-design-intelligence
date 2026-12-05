"use client";

import type { CSSProperties } from "react";
import {
  ArrowsClockwise,
  CheckCircle,
  Clock,
  Lightning,
  Lock,
  Wallet,
  XCircle,
} from "@phosphor-icons/react";

export type BankingStatus =
  | "settled"
  | "active"
  | "converting"
  | "frozen"
  | "pending"
  | "declined";

export interface StatusBadgeProps {
  status: BankingStatus;
  label?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_META: Record<
  BankingStatus,
  { defaultLabel: string; wash: string; border: string; ink: string }
> = {
  settled: {
    defaultLabel: "Settled",
    wash: "var(--nb-emerald-wash)",
    border: "var(--nb-emerald-border)",
    ink: "var(--highlight)",
  },
  active: {
    defaultLabel: "Active",
    wash: "var(--nb-emerald-wash)",
    border: "var(--nb-emerald-border)",
    ink: "var(--highlight)",
  },
  converting: {
    defaultLabel: "FX Live",
    wash: "var(--nb-blue-wash)",
    border: "var(--nb-blue-border)",
    ink: "var(--nb-blue-link)",
  },
  frozen: {
    defaultLabel: "Frozen",
    wash: "var(--nb-amber-wash)",
    border: "var(--nb-amber-border)",
    ink: "var(--warning)",
  },
  pending: {
    defaultLabel: "Clearing",
    wash: "var(--nb-amber-wash)",
    border: "var(--nb-amber-border)",
    ink: "var(--warning)",
  },
  declined: {
    defaultLabel: "Declined",
    wash: "var(--nb-rose-wash)",
    border: "var(--nb-rose-border)",
    ink: "var(--destructive)",
  },
};

/**
 * Neobank semantic banking status pill badge for transfer settlement, card lock,
 * and live FX state. 100% CSS-variable driven across Dark & Light modes.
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
  };

  return (
    <span
      style={style}
      className={`nb-badge-settle nb-mono inline-flex items-center gap-1.5 rounded-full border font-medium ${
        compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-0.5 text-[11px]"
      } ${className}`}
    >
      {status === "settled" && <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "active" && <Lightning className="nb-live-dot h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "converting" && <ArrowsClockwise className="nb-live-dot h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />}
      {status === "frozen" && <Lock className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "pending" && <Clock className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "declined" && <XCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      <span>{label ?? cfg.defaultLabel}</span>
    </span>
  );
}

export interface BalanceMetricCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  status?: BankingStatus;
  featured?: boolean;
  subtext?: string;
}

/**
 * Neobank tabular liquidity & yield KPI card tile.
 */
export function BalanceMetricCard({
  label,
  value,
  delta,
  deltaTone = "positive",
  status = "active",
  featured = false,
  subtext,
}: BalanceMetricCardProps) {
  const deltaStyle: CSSProperties =
    deltaTone === "positive"
      ? { backgroundColor: "var(--nb-emerald-wash)", color: "var(--highlight)" }
      : deltaTone === "negative"
        ? { backgroundColor: "var(--nb-rose-wash)", color: "var(--destructive)" }
        : { backgroundColor: "var(--muted)", color: "var(--muted-foreground)" };

  return (
    <div className={`${featured ? "nb-panel-featured" : "nb-panel"} p-4`}>
      <div className="flex items-center justify-between gap-2">
        <span className="nb-mono inline-flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
          <Wallet className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>{label}</span>
        </span>
        <StatusBadge status={status} compact />
      </div>

      <div className="mt-2.5 flex items-baseline justify-between gap-2">
        <span className="nb-mono text-[25px] font-semibold tracking-[-0.03em] text-[var(--foreground)]">
          {value}
        </span>
        {delta && (
          <span
            style={deltaStyle}
            className="nb-mono rounded-full px-2 py-0.5 text-[11px] font-medium"
          >
            {delta}
          </span>
        )}
      </div>

      {subtext && (
        <p className="mt-2 text-[12px] leading-[1.45] text-[var(--muted-foreground)]">
          {subtext}
        </p>
      )}
    </div>
  );
}
