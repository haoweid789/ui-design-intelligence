"use client";

import type { CSSProperties } from "react";
import {
  CheckCircle,
  Clock,
  ContactlessPayment,
  Lightning,
  PaperPlaneTilt,
  UsersThree,
  WarningCircle,
} from "@phosphor-icons/react";

export type PaymentStatus =
  | "sent"
  | "split"
  | "received"
  | "instant"
  | "tap"
  | "pending"
  | "disputed";

export interface StatusBadgeProps {
  status: PaymentStatus;
  label?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_META: Record<
  PaymentStatus,
  {
    defaultLabel: string;
    wash: string;
    border: string;
    ink: string;
  }
> = {
  sent: {
    defaultLabel: "Sent",
    wash: "var(--pf-ink-wash)",
    border: "var(--border-strong)",
    ink: "var(--foreground)",
  },
  split: {
    defaultLabel: "Group Split",
    wash: "var(--pf-orange-wash)",
    border: "var(--pf-orange-border)",
    ink: "var(--pf-signal-text)",
  },
  received: {
    defaultLabel: "Received",
    wash: "var(--pf-emerald-wash)",
    border: "var(--pf-emerald-border)",
    ink: "var(--success)",
  },
  instant: {
    defaultLabel: "Instant",
    wash: "var(--pf-badge-gold)",
    border: "var(--pf-gold-border)",
    ink: "var(--pf-badge-gold-ink)",
  },
  tap: {
    defaultLabel: "Card Tap",
    wash: "var(--pf-ink-wash)",
    border: "var(--border-strong)",
    ink: "var(--foreground)",
  },
  pending: {
    defaultLabel: "Pending",
    wash: "var(--pf-gold-wash)",
    border: "var(--pf-gold-border)",
    ink: "var(--warning)",
  },
  disputed: {
    defaultLabel: "Disputed",
    wash: "var(--pf-crimson-wash)",
    border: "var(--pf-crimson-border)",
    ink: "var(--destructive)",
  },
};

/**
 * Payflow semantic payment status chip for P2P sends, group splits,
 * contactless card taps, and micro gold Instant badges.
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
    borderRadius: status === "instant" ? "var(--radius-xs)" : "var(--radius-pill)",
  };

  return (
    <span
      style={style}
      className={`pf-mono inline-flex items-center gap-1.5 border font-bold ${
        compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-0.5 text-[11px]"
      } ${className}`}
    >
      {status === "sent" && <PaperPlaneTilt className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "split" && <UsersThree className="h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />}
      {status === "received" && <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "instant" && <Lightning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "tap" && <ContactlessPayment className="h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />}
      {status === "pending" && <Clock className="pf-orbit-dot h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />}
      {status === "disputed" && <WarningCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      <span>{label ?? cfg.defaultLabel}</span>
    </span>
  );
}
