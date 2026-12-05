"use client";

import {
  CheckCircle,
  Clock,
  Database,
  Lightning,
  Warning,
  XCircle,
} from "@phosphor-icons/react";

export type SchemaStatus =
  | "synced"
  | "migrating"
  | "pooled"
  | "drifted"
  | "failed"
  | "neutral";

export interface StatusBadgeProps {
  status: SchemaStatus;
  label?: string;
  compact?: boolean;
  className?: string;
}

const DEFAULT_LABELS: Record<SchemaStatus, string> = {
  synced: "Synced",
  migrating: "Migrating",
  pooled: "Pool Active",
  drifted: "Drift Detected",
  failed: "Failed",
  neutral: "Draft",
};

/**
 * Semantic Prismadb ORM status pill for schema sync, migrations, connection pools, and drift alerts.
 */
export function StatusBadge({
  status,
  label,
  compact = false,
  className = "",
}: StatusBadgeProps) {
  const toneStyles: Record<SchemaStatus, string> = {
    synced:
      "border-[var(--pm-emerald-border)] bg-[var(--pm-emerald-wash)] text-[var(--success)]",
    migrating:
      "border-[var(--pm-indigo-border)] bg-[var(--pm-indigo-wash)] text-[var(--highlight)]",
    pooled:
      "border-[var(--pm-teal-border)] bg-[var(--pm-teal-wash)] text-[var(--primary)]",
    drifted:
      "border-[var(--pm-amber-border)] bg-[var(--pm-amber-wash)] text-[var(--warning)]",
    failed:
      "border-[var(--pm-crimson-border)] bg-[var(--pm-crimson-wash)] text-[var(--destructive)]",
    neutral:
      "border-[var(--border)] bg-[var(--secondary)] text-[var(--muted-foreground)]",
  };

  const text = label ?? DEFAULT_LABELS[status];

  return (
    <span
      className={`pm-badge-snap pm-mono inline-flex items-center gap-1.5 rounded-full border font-medium ${
        compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-0.5 text-[11px]"
      } ${toneStyles[status]} ${className}`.trim()}
    >
      {status === "synced" && (
        <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      {status === "migrating" && (
        <Clock className="pm-pulse-dot h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      {status === "pooled" && (
        <Lightning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      {status === "drifted" && (
        <Warning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      {status === "failed" && (
        <XCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      {status === "neutral" && (
        <Database className="h-3 w-3 shrink-0" weight="regular" aria-hidden="true" />
      )}
      <span>{text}</span>
    </span>
  );
}
