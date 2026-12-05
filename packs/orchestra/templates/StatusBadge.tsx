import {
  ArrowsClockwise,
  CheckCircle,
  Clock,
  Warning,
  XCircle,
} from "@phosphor-icons/react";

export type StepStatus =
  | "running"
  | "completed"
  | "queued"
  | "retrying"
  | "failed"
  | "degraded";

export interface StatusBadgeProps {
  status: StepStatus;
  label?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_CONFIG: Record<
  StepStatus,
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
    bg: "var(--oc-emerald-wash)",
    border: "var(--oc-emerald-border)",
    ink: "var(--oc-emerald-ink)",
    dot: "var(--highlight)",
  },
  completed: {
    defaultLabel: "Completed",
    bg: "var(--oc-ice-wash)",
    border: "var(--oc-ice-border)",
    ink: "var(--oc-ice-strong)",
    dot: "var(--accent)",
  },
  queued: {
    defaultLabel: "Queued",
    bg: "var(--muted)",
    border: "var(--border)",
    ink: "var(--muted-foreground)",
    dot: "var(--muted-foreground)",
  },
  retrying: {
    defaultLabel: "Retrying",
    bg: "var(--oc-amber-wash)",
    border: "var(--oc-amber-border)",
    ink: "var(--oc-amber-ink)",
    dot: "var(--warning)",
  },
  degraded: {
    defaultLabel: "Degraded",
    bg: "var(--oc-amber-wash)",
    border: "var(--oc-amber-border)",
    ink: "var(--oc-amber-ink)",
    dot: "var(--warning)",
  },
  failed: {
    defaultLabel: "Failed",
    bg: "var(--oc-rose-wash)",
    border: "var(--oc-rose-border)",
    ink: "var(--oc-rose-ink)",
    dot: "var(--destructive)",
  },
};

/**
 * Orchestra semantic agent-step & trace status pill.
 * Uses CSS variables exclusively for Dark/Light parity, live emerald ring pulse
 * on active steps (.oc-node-ring), and non-color icon signifiers for WCAG 2.2 AA.
 */
export function StatusBadge({
  status,
  label,
  compact = false,
  className = "",
}: StatusBadgeProps) {
  const cfg = STATUS_CONFIG[status];
  const displayLabel = label ?? cfg.defaultLabel;

  const renderGlyph = () => {
    if (status === "running") {
      return (
        <span className="relative inline-flex h-2 w-2 shrink-0 items-center justify-center" aria-hidden="true">
          <span
            className="oc-node-ring absolute inset-0 rounded-full"
            style={{ backgroundColor: cfg.dot }}
          />
          <span
            className="relative inline-block h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: cfg.dot }}
          />
        </span>
      );
    }
    if (status === "completed") {
      return <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />;
    }
    if (status === "retrying") {
      return <ArrowsClockwise className="h-3 w-3 shrink-0" weight="regular" aria-hidden="true" />;
    }
    if (status === "degraded") {
      return <Warning className="h-3 w-3 shrink-0" weight="regular" aria-hidden="true" />;
    }
    if (status === "failed") {
      return <XCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />;
    }
    return <Clock className="h-3 w-3 shrink-0" weight="regular" aria-hidden="true" />;
  };

  return (
    <span
      className={`oc-mono inline-flex items-center gap-1.5 rounded-[var(--radius-xs)] border text-[11px] font-medium leading-none ${
        compact ? "px-1.5 py-1" : "px-2 py-1"
      } ${className}`.trim()}
      style={{
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        color: cfg.ink,
      }}
    >
      {renderGlyph()}
      <span>{displayLabel}</span>
    </span>
  );
}
