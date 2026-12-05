"use client";

import type { CSSProperties } from "react";
import {
  CheckCircle,
  Clock,
  Info,
  Medal,
  Percent,
  Sparkle,
  Warning,
  XCircle,
} from "@phosphor-icons/react";

export type RateBadgeTone =
  | "top-pick"
  | "verified"
  | "promo"
  | "variable"
  | "limited"
  | "expired";

export interface StatusBadgeProps {
  status: RateBadgeTone;
  label?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_META: Record<
  RateBadgeTone,
  { defaultLabel: string; wash: string; border: string; ink: string }
> = {
  "top-pick": {
    defaultLabel: "Editor Top Pick",
    wash: "var(--rw-lime-panel)",
    border: "var(--rw-lime-border)",
    ink: "var(--foreground)",
  },
  verified: {
    defaultLabel: "Verified Today",
    wash: "var(--rw-spruce-wash)",
    border: "var(--rw-spruce-border)",
    ink: "var(--primary)",
  },
  promo: {
    defaultLabel: "Intro Bonus",
    wash: "var(--rw-blue-wash)",
    border: "var(--rw-blue-border)",
    ink: "var(--rw-link-blue)",
  },
  variable: {
    defaultLabel: "Variable APY",
    wash: "var(--rw-emerald-wash)",
    border: "var(--rw-emerald-border)",
    ink: "var(--primary)",
  },
  limited: {
    defaultLabel: "Limited Offer",
    wash: "var(--rw-amber-wash)",
    border: "var(--rw-amber-border)",
    ink: "var(--warning)",
  },
  expired: {
    defaultLabel: "Rate Expired",
    wash: "var(--rw-crimson-wash)",
    border: "var(--rw-crimson-border)",
    ink: "var(--destructive)",
  },
};

/**
 * Ratewise editorial award and rate status badge driven 100% by semantic CSS variables.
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
      className={`rw-badge-pop rw-mono inline-flex items-center gap-1.5 rounded-[var(--radius-xs)] border font-semibold ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[11px]"
      } ${className}`}
    >
      {status === "top-pick" && <Medal className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "verified" && <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "promo" && <Sparkle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "variable" && <Info className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "limited" && <Clock className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "expired" && <XCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      <span>{label ?? cfg.defaultLabel}</span>
    </span>
  );
}

export interface RateHighlightCardProps {
  label: string;
  rateValue: string;
  benchmarkNote?: string;
  status?: RateBadgeTone;
  subtext?: string;
}

/**
 * Ratewise tabular APY/APR headline KPI tile.
 */
export function RateHighlightCard({
  label,
  rateValue,
  benchmarkNote,
  status = "verified",
  subtext,
}: RateHighlightCardProps) {
  return (
    <div className="rw-panel p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="rw-mono inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[var(--muted-foreground)]">
          <Percent className="h-3.5 w-3.5 text-[var(--primary)]" weight="bold" aria-hidden="true" />
          <span>{label}</span>
        </span>
        <StatusBadge status={status} compact />
      </div>

      <div className="mt-2.5 flex items-baseline justify-between gap-2">
        <span className="rw-mono text-[26px] font-bold tracking-[-0.02em] text-[var(--primary)]">
          {rateValue}
        </span>
        {benchmarkNote && (
          <span className="rw-mono text-[11px] font-semibold text-[var(--muted-foreground)]">
            {benchmarkNote}
          </span>
        )}
      </div>

      {subtext && (
        <p className="mt-2 text-[12px] leading-[1.45] text-[var(--muted-foreground)]">
          <Warning className="mr-1 inline h-3 w-3 align-text-top text-[var(--primary)]" aria-hidden="true" />
          {subtext}
        </p>
      )}
    </div>
  );
}
