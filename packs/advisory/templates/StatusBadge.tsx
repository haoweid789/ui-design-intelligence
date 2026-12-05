"use client";

import type { CSSProperties } from "react";
import {
  CheckCircle,
  Clock,
  Info,
  Warning,
  XCircle,
} from "@phosphor-icons/react";

export type AdvisoryStatus =
  | "published"
  | "peer-reviewed"
  | "watch"
  | "embargoed"
  | "archived";

export interface StatusBadgeProps {
  status: AdvisoryStatus;
  label?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_MAP: Record<
  AdvisoryStatus,
  {
    defaultLabel: string;
    wash: string;
    border: string;
    ink: string;
  }
> = {
  published: {
    defaultLabel: "Published",
    wash: "var(--av-teal-wash)",
    border: "var(--av-teal-border)",
    ink: "var(--primary)",
  },
  "peer-reviewed": {
    defaultLabel: "Peer Reviewed",
    wash: "var(--av-success-wash)",
    border: "var(--av-success-border)",
    ink: "var(--success)",
  },
  watch: {
    defaultLabel: "Macro Watch",
    wash: "var(--av-warning-wash)",
    border: "var(--av-warning-border)",
    ink: "var(--warning)",
  },
  embargoed: {
    defaultLabel: "Embargoed",
    wash: "var(--av-destructive-wash)",
    border: "var(--av-destructive-border)",
    ink: "var(--destructive)",
  },
  archived: {
    defaultLabel: "Archived",
    wash: "var(--av-neutral-wash)",
    border: "var(--av-neutral-border)",
    ink: "var(--muted-foreground)",
  },
};

/**
 * Advisory zero-radius semantic classification chip driven 100% by CSS variables.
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
      className={`av-mono inline-flex items-center gap-1.5 rounded-none border font-medium uppercase tracking-wider ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[11px]"
      } ${className}`}
    >
      {(status === "published" || status === "peer-reviewed") && (
        <CheckCircle size={12} weight="fill" aria-hidden="true" />
      )}
      {status === "watch" && <Warning size={12} weight="fill" aria-hidden="true" />}
      {status === "embargoed" && <XCircle size={12} weight="fill" aria-hidden="true" />}
      {status === "archived" && <Clock size={12} weight="regular" aria-hidden="true" />}
      {!["published", "peer-reviewed", "watch", "embargoed", "archived"].includes(status) && (
        <Info size={12} weight="regular" aria-hidden="true" />
      )}
      <span>{label ?? cfg.defaultLabel}</span>
    </span>
  );
}
