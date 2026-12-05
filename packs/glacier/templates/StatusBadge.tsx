import {
  CheckCircle,
  CircleDashed,
  Lightning,
  Pause,
  Warning,
  XCircle,
} from "@phosphor-icons/react";

export type WarehouseStatus =
  | "running"
  | "suspended"
  | "scaling"
  | "warning"
  | "failed"
  | "cached";

export interface StatusBadgeProps {
  status: WarehouseStatus;
  label?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_STYLES: Record<
  WarehouseStatus,
  {
    defaultLabel: string;
    bg: string;
    border: string;
    ink: string;
    dot: string;
  }
> = {
  running: {
    defaultLabel: "Running",
    bg: "var(--gl-emerald-wash)",
    border: "var(--gl-emerald-border)",
    ink: "var(--gl-emerald-ink)",
    dot: "var(--success)",
  },
  suspended: {
    defaultLabel: "Auto-Suspended",
    bg: "var(--muted)",
    border: "var(--border)",
    ink: "var(--muted-foreground)",
    dot: "var(--muted-foreground)",
  },
  scaling: {
    defaultLabel: "Scaling",
    bg: "var(--gl-sky-wash)",
    border: "var(--gl-sky-border)",
    ink: "var(--gl-sky-ink)",
    dot: "var(--primary)",
  },
  warning: {
    defaultLabel: "Budget Alert",
    bg: "var(--gl-amber-wash)",
    border: "var(--gl-amber-border)",
    ink: "var(--gl-amber-ink)",
    dot: "var(--warning)",
  },
  failed: {
    defaultLabel: "Failed",
    bg: "var(--gl-crimson-wash)",
    border: "var(--gl-crimson-border)",
    ink: "var(--gl-crimson-ink)",
    dot: "var(--destructive)",
  },
  cached: {
    defaultLabel: "Cached",
    bg: "var(--gl-violet-wash)",
    border: "var(--gl-violet-border)",
    ink: "var(--gl-violet-ink)",
    dot: "var(--gl-violet)",
  },
};

/**
 * Glacier semantic status badge for virtual warehouses, credit monitors, and SQL runs.
 * Uses CSS variables exclusively for Light/Dark parity, calm gl-status-pulse motion on
 * running clusters, and distinct @phosphor-icons/react signifiers for WCAG 2.2 AA.
 */
export function StatusBadge({
  status,
  label,
  compact = false,
  className = "",
}: StatusBadgeProps) {
  const cfg = STATUS_STYLES[status];
  const displayLabel = label ?? cfg.defaultLabel;

  const renderIcon = () => {
    if (status === "running") {
      return (
        <span
          className="gl-status-pulse inline-block h-2 w-2 shrink-0 rounded-full"
          style={{ backgroundColor: cfg.dot }}
          aria-hidden="true"
        />
      );
    }
    if (status === "suspended") {
      return <Pause className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />;
    }
    if (status === "scaling") {
      return <Lightning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />;
    }
    if (status === "warning") {
      return <Warning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />;
    }
    if (status === "failed") {
      return <XCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />;
    }
    if (status === "cached") {
      return <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />;
    }
    return <CircleDashed className="h-3 w-3 shrink-0" weight="regular" aria-hidden="true" />;
  };

  return (
    <span
      className={`gl-mono inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border text-[11px] font-medium leading-none ${
        compact ? "px-1.5 py-1" : "px-2.5 py-1"
      } ${className}`.trim()}
      style={{
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        color: cfg.ink,
      }}
    >
      {renderIcon()}
      <span>{displayLabel}</span>
    </span>
  );
}
