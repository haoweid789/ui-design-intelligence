"use client";

import { CheckCircle, Clock, Flame, Lightning, Prohibit } from "@phosphor-icons/react";

export type DropState = "live" | "member" | "low" | "upcoming" | "soldout";

export interface StatusBadgeProps {
  state: DropState;
  label?: string;
  className?: string;
}

const DROP_META: Record<DropState, { label: string; bg: string; ink: string; border: string }> = {
  live: {
    label: "Live Drop",
    bg: "var(--highlight)",
    ink: "var(--highlight-foreground)",
    border: "transparent",
  },
  member: {
    label: "Member Access",
    bg: "var(--primary)",
    ink: "var(--primary-foreground)",
    border: "transparent",
  },
  low: {
    label: "Low Stock",
    bg: "var(--sp2-amber-wash)",
    ink: "var(--warning)",
    border: "var(--sp2-amber-border)",
  },
  upcoming: {
    label: "Upcoming",
    bg: "var(--sp2-emerald-wash)",
    ink: "var(--success)",
    border: "var(--sp2-emerald-border)",
  },
  soldout: {
    label: "Sold Out",
    bg: "var(--surface)",
    ink: "var(--muted-foreground)",
    border: "var(--border)",
  },
};

/**
 * Monochrome & sparse drop-red availability tag for Sportline Flagship.
 */
export function StatusBadge({ state, label, className = "" }: StatusBadgeProps) {
  const cfg = DROP_META[state];
  return (
    <span
      className={`sp2-mono inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-bold uppercase ${className}`.trim()}
      style={{
        borderRadius: "var(--radius-xs)",
        backgroundColor: cfg.bg,
        color: cfg.ink,
        borderColor: cfg.border,
      }}
    >
      {state === "live" ? (
        <Flame size={12} weight="fill" aria-hidden="true" />
      ) : state === "member" ? (
        <Lightning size={12} weight="fill" aria-hidden="true" />
      ) : state === "low" ? (
        <Clock size={12} weight="bold" aria-hidden="true" />
      ) : state === "upcoming" ? (
        <CheckCircle size={12} weight="fill" aria-hidden="true" />
      ) : (
        <Prohibit size={12} aria-hidden="true" />
      )}
      <span>{label ?? cfg.label}</span>
    </span>
  );
}
