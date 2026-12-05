import {
  CheckCircle,
  CircleDashed,
  Pause,
  Warning,
  XCircle,
} from "@phosphor-icons/react";

export type ContainerStatus =
  | "running"
  | "healthy"
  | "building"
  | "paused"
  | "degraded"
  | "exited";

export interface StatusBadgeProps {
  status: ContainerStatus;
  label?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_STYLES: Record<
  ContainerStatus,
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
    bg: "var(--hb-emerald-wash)",
    border: "var(--hb-emerald-border)",
    ink: "var(--hb-emerald-ink)",
    dot: "var(--success)",
  },
  healthy: {
    defaultLabel: "Healthy",
    bg: "var(--hb-emerald-wash)",
    border: "var(--hb-emerald-border)",
    ink: "var(--hb-emerald-ink)",
    dot: "var(--success)",
  },
  building: {
    defaultLabel: "Building",
    bg: "var(--hb-blue-wash)",
    border: "var(--hb-blue-border)",
    ink: "var(--accent)",
    dot: "var(--accent)",
  },
  paused: {
    defaultLabel: "Paused",
    bg: "var(--muted)",
    border: "var(--border)",
    ink: "var(--muted-foreground)",
    dot: "var(--muted-foreground)",
  },
  degraded: {
    defaultLabel: "Degraded",
    bg: "var(--hb-amber-wash)",
    border: "var(--hb-amber-border)",
    ink: "var(--hb-amber-ink)",
    dot: "var(--warning)",
  },
  exited: {
    defaultLabel: "Exited",
    bg: "var(--hb-crimson-wash)",
    border: "var(--hb-crimson-border)",
    ink: "var(--hb-crimson-ink)",
    dot: "var(--destructive)",
  },
};

/**
 * Harbor semantic status pill for containers, OCI builds, and Compose services.
 * Bound strictly to CSS custom properties for Light/Dark parity, calm
 * container-status-pulse motion on active states, and non-color icon signifiers.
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
    if (status === "running" || status === "building") {
      return (
        <span
          className="hb-status-pulse inline-block h-2 w-2 shrink-0 rounded-full"
          style={{ backgroundColor: cfg.dot }}
          aria-hidden="true"
        />
      );
    }
    if (status === "healthy") {
      return (
        <CheckCircle
          className="h-3 w-3 shrink-0"
          weight="fill"
          aria-hidden="true"
        />
      );
    }
    if (status === "paused") {
      return (
        <Pause
          className="h-3 w-3 shrink-0"
          weight="regular"
          aria-hidden="true"
        />
      );
    }
    if (status === "degraded") {
      return (
        <Warning
          className="h-3 w-3 shrink-0"
          weight="regular"
          aria-hidden="true"
        />
      );
    }
    if (status === "exited") {
      return (
        <XCircle
          className="h-3 w-3 shrink-0"
          weight="fill"
          aria-hidden="true"
        />
      );
    }
    return (
      <CircleDashed
        className="h-3 w-3 shrink-0"
        weight="regular"
        aria-hidden="true"
      />
    );
  };

  return (
    <span
      className={`hb-mono inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border text-[11px] font-medium leading-none ${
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
