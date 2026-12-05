import {
  CheckCircle,
  CircleDashed,
  Clock,
  Warning,
  XCircle,
} from "@phosphor-icons/react";

export type ClusterStatus =
  | "healthy"
  | "indexing"
  | "rebalancing"
  | "warning"
  | "degraded"
  | "paused";

export interface StatusBadgeProps {
  status: ClusterStatus;
  label?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_STYLES: Record<
  ClusterStatus,
  {
    defaultLabel: string;
    bg: string;
    border: string;
    ink: string;
    dot: string;
  }
> = {
  healthy: {
    defaultLabel: "Healthy",
    bg: "var(--lf-spring-wash)",
    border: "var(--lf-spring-border)",
    ink: "var(--accent)",
    dot: "var(--success)",
  },
  indexing: {
    defaultLabel: "Indexing",
    bg: "var(--lf-cyan-wash)",
    border: "var(--lf-cyan-border)",
    ink: "var(--lf-cyan-ink)",
    dot: "var(--lf-cyan)",
  },
  rebalancing: {
    defaultLabel: "Rebalancing",
    bg: "var(--lf-amber-wash)",
    border: "var(--lf-amber-border)",
    ink: "var(--lf-amber-ink)",
    dot: "var(--warning)",
  },
  warning: {
    defaultLabel: "Slow",
    bg: "var(--lf-amber-wash)",
    border: "var(--lf-amber-border)",
    ink: "var(--lf-amber-ink)",
    dot: "var(--warning)",
  },
  degraded: {
    defaultLabel: "Degraded",
    bg: "var(--lf-coral-wash)",
    border: "var(--lf-coral-border)",
    ink: "var(--lf-coral-ink)",
    dot: "var(--destructive)",
  },
  paused: {
    defaultLabel: "Paused",
    bg: "var(--muted)",
    border: "var(--border)",
    ink: "var(--muted-foreground)",
    dot: "var(--muted-foreground)",
  },
};

/**
 * Leafdb semantic status pill for replica sets, vector index builds, and pipelines.
 * Bound strictly to semantic CSS custom properties with leaf-pulse-glow motion on
 * active operations and non-color icon signifiers for WCAG 2.2 AA compliance.
 */
export function StatusBadge({
  status,
  label,
  compact = false,
  className = "",
}: StatusBadgeProps) {
  const cfg = STATUS_STYLES[status];
  const displayLabel = label ?? cfg.defaultLabel;

  const renderGlyph = () => {
    if (status === "indexing" || status === "rebalancing") {
      return (
        <span
          className="lf-leaf-pulse inline-block h-2 w-2 shrink-0 rounded-full"
          style={{ backgroundColor: cfg.dot }}
          aria-hidden="true"
        />
      );
    }
    if (status === "healthy") {
      return <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />;
    }
    if (status === "warning") {
      return <Warning className="h-3 w-3 shrink-0" weight="regular" aria-hidden="true" />;
    }
    if (status === "degraded") {
      return <XCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />;
    }
    if (status === "paused") {
      return <Clock className="h-3 w-3 shrink-0" weight="regular" aria-hidden="true" />;
    }
    return <CircleDashed className="h-3 w-3 shrink-0" weight="regular" aria-hidden="true" />;
  };

  return (
    <span
      className={`lf-mono inline-flex items-center gap-1.5 rounded-full border text-[11px] font-medium leading-none ${
        compact ? "px-2 py-1" : "px-2.5 py-1"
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
