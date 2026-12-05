"use client";

import type { CSSProperties } from "react";
import {
  CheckCircle,
  Clock,
  Info,
  Lock,
  Sparkle,
  XCircle,
} from "@phosphor-icons/react";

export type PublisherBadgeTone =
  | "published"
  | "paid"
  | "draft"
  | "scheduled"
  | "comp"
  | "bounced";

export interface StatusBadgeProps {
  status: PublisherBadgeTone;
  label?: string;
  compact?: boolean;
  className?: string;
}

const BADGE_CONFIG: Record<
  PublisherBadgeTone,
  { defaultLabel: string; wash: string; border: string; ink: string }
> = {
  published: {
    defaultLabel: "Published",
    wash: "var(--pb-growth-wash)",
    border: "var(--pb-growth-border)",
    ink: "var(--pb-growth-wash-ink)",
  },
  paid: {
    defaultLabel: "Paid Member",
    wash: "var(--pb-indigo-wash)",
    border: "var(--pb-indigo-border)",
    ink: "var(--pb-indigo)",
  },
  draft: {
    defaultLabel: "Draft",
    wash: "var(--pb-slate-wash)",
    border: "var(--pb-slate-border)",
    ink: "var(--foreground)",
  },
  scheduled: {
    defaultLabel: "Scheduled",
    wash: "var(--pb-amber-wash)",
    border: "var(--pb-amber-border)",
    ink: "var(--warning)",
  },
  comp: {
    defaultLabel: "Complimentary",
    wash: "var(--pb-growth-wash)",
    border: "var(--pb-growth-border)",
    ink: "var(--pb-growth-wash-ink)",
  },
  bounced: {
    defaultLabel: "Delivery Bounce",
    wash: "var(--pb-crimson-wash)",
    border: "var(--pb-crimson-border)",
    ink: "var(--destructive)",
  },
};

/**
 * Editorial issue and subscriber tier badge powered strictly by Publisher CSS variables.
 */
export function StatusBadge({
  status,
  label,
  compact = false,
  className = "",
}: StatusBadgeProps) {
  const cfg = BADGE_CONFIG[status];
  const style: CSSProperties = {
    backgroundColor: cfg.wash,
    borderColor: cfg.border,
    color: cfg.ink,
  };

  return (
    <span
      style={style}
      className={`pb-mono inline-flex items-center gap-1.5 rounded-[var(--radius-xs)] border font-semibold ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[11px]"
      } ${className}`.trim()}
    >
      {status === "published" && (
        <CheckCircle size={12} weight="fill" aria-hidden="true" />
      )}
      {status === "paid" && <Lock size={12} weight="fill" aria-hidden="true" />}
      {status === "draft" && <Info size={12} weight="fill" aria-hidden="true" />}
      {status === "scheduled" && (
        <Clock size={12} weight="fill" aria-hidden="true" />
      )}
      {status === "comp" && <Sparkle size={12} weight="fill" aria-hidden="true" />}
      {status === "bounced" && (
        <XCircle size={12} weight="fill" aria-hidden="true" />
      )}
      <span>{label ?? cfg.defaultLabel}</span>
    </span>
  );
}
