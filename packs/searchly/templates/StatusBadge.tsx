"use client";

import type { CSSProperties } from "react";
import {
  ArrowsClockwise,
  CheckCircle,
  Gauge,
  Lightning,
  Sparkle,
  Warning,
  XCircle,
} from "@phosphor-icons/react";

export type SearchStatus =
  | "indexed"
  | "live"
  | "hybrid"
  | "reindexing"
  | "degraded"
  | "error";

export interface StatusBadgeProps {
  status: SearchStatus;
  label?: string;
  latencyMs?: number;
  compact?: boolean;
  className?: string;
}

const STATUS_META: Record<
  SearchStatus,
  {
    defaultLabel: string;
    wash: string;
    border: string;
    ink: string;
    pulsing?: boolean;
  }
> = {
  indexed: {
    defaultLabel: "Indexed",
    wash: "var(--sr-emerald-wash)",
    border: "var(--sr-emerald-border)",
    ink: "var(--sr-emerald)",
  },
  live: {
    defaultLabel: "Edge Live",
    wash: "var(--sr-cyan-wash)",
    border: "var(--sr-cyan-border)",
    ink: "var(--highlight)",
    pulsing: true,
  },
  hybrid: {
    defaultLabel: "Hybrid AI",
    wash: "var(--sr-violet-wash)",
    border: "var(--sr-violet-border)",
    ink: "var(--sr-violet)",
  },
  reindexing: {
    defaultLabel: "Reindexing",
    wash: "var(--sr-amber-wash)",
    border: "var(--sr-amber-border)",
    ink: "var(--sr-amber)",
    pulsing: true,
  },
  degraded: {
    defaultLabel: "Degraded",
    wash: "var(--sr-amber-wash)",
    border: "var(--sr-amber-border)",
    ink: "var(--sr-amber)",
  },
  error: {
    defaultLabel: "Query Error",
    wash: "var(--sr-crimson-wash)",
    border: "var(--sr-crimson-border)",
    ink: "var(--sr-crimson)",
  },
};

/**
 * Searchly status badge for index health, hybrid vector routing, edge state,
 * and sub-10ms latency chips. Driven 100% by semantic CSS variables.
 */
export function StatusBadge({
  status,
  label,
  latencyMs,
  compact = false,
  className = "",
}: StatusBadgeProps) {
  const cfg = STATUS_META[status];
  const style: CSSProperties = {
    backgroundColor: cfg.wash,
    borderColor: cfg.border,
    color: cfg.ink,
  };

  return (
    <span
      style={style}
      className={`sr-mono inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border font-medium ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[11px]"
      } ${className}`}
    >
      {status === "indexed" && (
        <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      {status === "live" && (
        <Lightning className="sr-telemetry-dot h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      {status === "hybrid" && (
        <Sparkle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      {status === "reindexing" && (
        <ArrowsClockwise className="sr-telemetry-dot h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />
      )}
      {status === "degraded" && (
        <Warning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      {status === "error" && (
        <XCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      <span>{label ?? cfg.defaultLabel}</span>
      {latencyMs !== undefined && (
        <span className="border-l border-current/25 pl-1.5 opacity-90">
          {latencyMs.toFixed(1)} ms
        </span>
      )}
    </span>
  );
}

export interface LatencyGaugeCardProps {
  label: string;
  value: string;
  latencyMs?: number;
  budgetMs?: number;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  status?: SearchStatus;
  featured?: boolean;
  subtext?: string;
}

/**
 * Searchly sub-10ms latency & QPS KPI tile with animated .sr-latency-snap gauge bar.
 */
export function LatencyGaugeCard({
  label,
  value,
  latencyMs = 4.2,
  budgetMs = 10,
  delta,
  deltaTone = "positive",
  status = "live",
  featured = false,
  subtext,
}: LatencyGaugeCardProps) {
  const fillPct = Math.max(8, Math.min(100, Math.round((latencyMs / budgetMs) * 100)));
  const barColor =
    latencyMs <= budgetMs * 0.65
      ? "var(--highlight)"
      : latencyMs <= budgetMs
        ? "var(--accent)"
        : "var(--warning)";

  const deltaStyle: CSSProperties =
    deltaTone === "positive"
      ? { backgroundColor: "var(--sr-emerald-wash)", color: "var(--sr-emerald)" }
      : deltaTone === "negative"
        ? { backgroundColor: "var(--sr-crimson-wash)", color: "var(--sr-crimson)" }
        : { backgroundColor: "var(--muted)", color: "var(--muted-foreground)" };

  return (
    <div
      className={`${featured ? "sr-panel-featured" : "sr-panel"} p-4 transition-colors`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="sr-mono inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
          <Gauge className="h-3.5 w-3.5 text-[var(--highlight)]" weight="regular" aria-hidden="true" />
          <span>{label}</span>
        </span>
        <StatusBadge status={status} compact />
      </div>

      <div className="mt-2.5 flex items-baseline justify-between gap-2">
        <span className="sr-mono text-[26px] font-semibold tracking-[-0.03em] text-[var(--foreground)]">
          {value}
        </span>
        {delta && (
          <span
            style={deltaStyle}
            className="sr-mono rounded-[var(--radius-xs)] px-1.5 py-0.5 text-[11px] font-medium"
          >
            {delta}
          </span>
        )}
      </div>

      <div
        className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--sr-panel-inset)]"
        role="progressbar"
        aria-label={`${label} latency budget usage`}
        aria-valuenow={latencyMs}
        aria-valuemin={0}
        aria-valuemax={budgetMs}
      >
        <div
          key={`${latencyMs}-${budgetMs}`}
          className="sr-latency-snap h-full rounded-full"
          style={{
            width: `${fillPct}%`,
            backgroundColor: barColor,
          }}
        />
      </div>

      {subtext && (
        <p className="mt-2 text-[12px] leading-[1.45] text-[var(--muted-foreground)]">
          {subtext}
        </p>
      )}
    </div>
  );
}
