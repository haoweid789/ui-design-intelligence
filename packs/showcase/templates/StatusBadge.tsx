"use client";

import type { CSSProperties } from "react";
import {
  CheckCircle,
  Clock,
  Crown,
  Sparkle,
  WarningCircle,
} from "@phosphor-icons/react";

export type ShowcaseStatus =
  | "available"
  | "booking"
  | "featured"
  | "pro"
  | "waitlist";

export interface StatusBadgeProps {
  status: ShowcaseStatus;
  label?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_MAP: Record<
  ShowcaseStatus,
  { defaultLabel: string; wash: string; border: string; ink: string }
> = {
  available: {
    defaultLabel: "Available Now",
    wash: "var(--sh-emerald-wash)",
    border: "var(--sh-emerald-border)",
    ink: "var(--sh-emerald)",
  },
  booking: {
    defaultLabel: "Booking Q2",
    wash: "var(--sh-amber-wash)",
    border: "var(--sh-amber-border)",
    ink: "var(--sh-amber)",
  },
  featured: {
    defaultLabel: "Curated Pick",
    wash: "var(--sh-rose-wash)",
    border: "var(--sh-rose-border)",
    ink: "var(--accent)",
  },
  pro: {
    defaultLabel: "Studio Pro+",
    wash: "var(--sh-plum-wash)",
    border: "var(--sh-plum-border)",
    ink: "var(--foreground)",
  },
  waitlist: {
    defaultLabel: "Waitlist",
    wash: "var(--sh-crimson-wash)",
    border: "var(--sh-crimson-border)",
    ink: "var(--destructive)",
  },
};

/**
 * Showcase studio availability, curated exhibition, and membership status badge.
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
      className={`sh-mono inline-flex items-center gap-1.5 rounded-full border font-semibold ${
        compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"
      } ${className}`}
    >
      {status === "available" && <CheckCircle size={12} weight="fill" aria-hidden="true" />}
      {status === "booking" && <Clock size={12} weight="bold" aria-hidden="true" />}
      {status === "featured" && <Sparkle size={12} weight="fill" aria-hidden="true" />}
      {status === "pro" && <Crown size={12} weight="fill" aria-hidden="true" />}
      {status === "waitlist" && <WarningCircle size={12} weight="fill" aria-hidden="true" />}
      <span>{label ?? cfg.defaultLabel}</span>
    </span>
  );
}
