"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  CheckCircle,
  Code,
  Lightning,
  Pulse,
  Warning,
} from "@phosphor-icons/react";

export type MintBadgeTone =
  | "get"
  | "post"
  | "put"
  | "patch"
  | "delete"
  | "stable"
  | "beta"
  | "deprecated"
  | "required"
  | "neutral";

export interface StatusBadgeProps {
  tone: MintBadgeTone;
  label: string;
  compact?: boolean;
  className?: string;
}

const TONE_STYLES: Record<MintBadgeTone, CSSProperties> = {
  get: {
    backgroundColor: "var(--info-wash)",
    borderColor: "var(--info-border)",
    color: "var(--info)",
  },
  post: {
    backgroundColor: "var(--success-wash)",
    borderColor: "var(--success-border)",
    color: "var(--success)",
  },
  put: {
    backgroundColor: "var(--warning-wash)",
    borderColor: "var(--warning-border)",
    color: "var(--warning)",
  },
  patch: {
    backgroundColor: "var(--patch-wash)",
    borderColor: "var(--patch-border)",
    color: "var(--patch-color)",
  },
  delete: {
    backgroundColor: "var(--destructive-wash)",
    borderColor: "var(--destructive-border)",
    color: "var(--destructive)",
  },
  stable: {
    backgroundColor: "var(--success-wash)",
    borderColor: "var(--success-border)",
    color: "var(--success)",
  },
  beta: {
    backgroundColor: "var(--info-wash)",
    borderColor: "var(--info-border)",
    color: "var(--info)",
  },
  deprecated: {
    backgroundColor: "var(--warning-wash)",
    borderColor: "var(--warning-border)",
    color: "var(--warning)",
  },
  required: {
    backgroundColor: "var(--destructive-wash)",
    borderColor: "var(--destructive-border)",
    color: "var(--destructive)",
  },
  neutral: {
    backgroundColor: "var(--mt-surface-raised)",
    borderColor: "var(--border)",
    color: "var(--muted-foreground)",
  },
};

/**
 * Token-driven Mint Developer Docs HTTP method badge and lifecycle status pill
 * calibrated for WCAG 2.2 AA contrast in both Light drafting and Dark pine-slate modes.
 */
export function StatusBadge({
  tone,
  label,
  compact = false,
  className = "",
}: StatusBadgeProps) {
  const showIcon =
    !compact &&
    (tone === "stable" || tone === "beta" || tone === "deprecated" || tone === "required" || tone === "neutral");

  return (
    <span
      style={TONE_STYLES[tone]}
      className={`mt-mono inline-flex items-center gap-1 border font-semibold uppercase tracking-[0.04em] ${
        compact
          ? "rounded px-1.5 py-0.5 text-[9.5px] leading-none"
          : "rounded-[var(--radius-btn)] px-2 py-0.5 text-[10.5px] leading-tight"
      } ${className}`}
    >
      {showIcon && tone === "stable" && (
        <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      {showIcon && tone === "beta" && (
        <Pulse className="h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />
      )}
      {showIcon && tone === "deprecated" && (
        <Lightning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      {showIcon && tone === "required" && (
        <Warning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      {showIcon && tone === "neutral" && (
        <Code className="h-3 w-3 shrink-0" aria-hidden="true" />
      )}
      <span>{label}</span>
    </span>
  );
}

export interface EndpointMetricCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  badgeTone?: MintBadgeTone;
  badgeLabel?: string;
  subtext?: string;
  footer?: ReactNode;
}

/**
 * Drafting-sheet telemetry card for API uptime, p95 latency, webhook delivery rate,
 * or SDK adoption with tabular monospace numbers and optional sparkline slot.
 */
export function EndpointMetricCard({
  label,
  value,
  delta,
  deltaTone = "positive",
  badgeTone,
  badgeLabel,
  subtext,
  footer,
}: EndpointMetricCardProps) {
  const deltaStyle: CSSProperties =
    deltaTone === "positive"
      ? { backgroundColor: "var(--success-wash)", color: "var(--success)" }
      : deltaTone === "negative"
        ? { backgroundColor: "var(--destructive-wash)", color: "var(--destructive)" }
        : { backgroundColor: "var(--mt-surface-raised)", color: "var(--muted-foreground)" };

  return (
    <div className="mt-sheet-card p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="mt-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
          {label}
        </span>
        {badgeTone && badgeLabel && (
          <StatusBadge tone={badgeTone} label={badgeLabel} compact />
        )}
      </div>

      <div className="mt-2.5 flex items-baseline justify-between gap-2">
        <span className="mt-mono text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {value}
        </span>
        {delta && (
          <span
            style={deltaStyle}
            className="mt-mono rounded-[var(--radius-pill)] px-2 py-0.5 text-[10.5px] font-semibold"
          >
            {delta}
          </span>
        )}
      </div>

      {subtext && (
        <p className="mt-1.5 text-xs text-[var(--muted-foreground)]">{subtext}</p>
      )}
      {footer && <div className="mt-3">{footer}</div>}
    </div>
  );
}
