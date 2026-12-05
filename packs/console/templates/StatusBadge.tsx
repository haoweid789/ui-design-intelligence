import {
  CheckCircle,
  CircleDashed,
  Clock,
  Warning,
  XCircle,
} from "@phosphor-icons/react";

export type OpsStatus =
  | "passed"
  | "running"
  | "queued"
  | "warning"
  | "failed"
  | "draft";

export interface StatusBadgeProps {
  status: OpsStatus;
  label?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_STYLES: Record<
  OpsStatus,
  {
    defaultLabel: string;
    bg: string;
    border: string;
    ink: string;
    dot: string;
  }
> = {
  passed: {
    defaultLabel: "Passed",
    bg: "var(--cn-emerald-wash)",
    border: "var(--cn-emerald-border)",
    ink: "var(--cn-emerald-ink)",
    dot: "var(--success)",
  },
  running: {
    defaultLabel: "Running",
    bg: "var(--cn-blue-wash)",
    border: "var(--cn-blue-border)",
    ink: "var(--accent)",
    dot: "var(--accent)",
  },
  queued: {
    defaultLabel: "Queued",
    bg: "var(--cn-amber-wash)",
    border: "var(--cn-amber-border)",
    ink: "var(--cn-amber-ink)",
    dot: "var(--warning)",
  },
  warning: {
    defaultLabel: "Slow",
    bg: "var(--cn-amber-wash)",
    border: "var(--cn-amber-border)",
    ink: "var(--cn-amber-ink)",
    dot: "var(--warning)",
  },
  failed: {
    defaultLabel: "Failed",
    bg: "var(--cn-crimson-wash)",
    border: "var(--cn-crimson-border)",
    ink: "var(--cn-crimson-ink)",
    dot: "var(--destructive)",
  },
  draft: {
    defaultLabel: "Draft",
    bg: "var(--muted)",
    border: "var(--border)",
    ink: "var(--muted-foreground)",
    dot: "var(--muted-foreground)",
  },
};

/**
 * Console semantic status pill for CI builds, SQL query runs, and operational pools.
 * Uses CSS variables exclusively for Light/Dark parity, calm status-dot-fade motion
 * on active runs, and distinct non-color icon signifiers for WCAG 2.2 AA compliance.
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
          className="cn-status-dot inline-block h-2 w-2 shrink-0 rounded-full"
          style={{ backgroundColor: cfg.dot }}
          aria-hidden="true"
        />
      );
    }
    if (status === "passed") {
      return <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />;
    }
    if (status === "queued") {
      return <Clock className="h-3 w-3 shrink-0" weight="regular" aria-hidden="true" />;
    }
    if (status === "warning") {
      return <Warning className="h-3 w-3 shrink-0" weight="regular" aria-hidden="true" />;
    }
    if (status === "failed") {
      return <XCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />;
    }
    return <CircleDashed className="h-3 w-3 shrink-0" weight="regular" aria-hidden="true" />;
  };

  return (
    <span
      className={`cn-mono inline-flex items-center gap-1.5 rounded-[var(--radius)] border text-[11px] font-medium leading-none ${
        compact ? "px-1.5 py-1" : "px-2 py-1"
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
