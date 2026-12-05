"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  CheckCircle,
  Code,
  Lightning,
  Pulse,
  Sparkle,
  TrendDown,
  TrendUp,
  Warning,
} from "@phosphor-icons/react";

export type ForgeBadgeTone =
  | "verified"
  | "patching"
  | "scanning"
  | "reasoning"
  | "blocked"
  | "neutral";

export interface StatusBadgeProps {
  tone: ForgeBadgeTone;
  label: string;
  className?: string;
}

const TONE_STYLES: Record<ForgeBadgeTone, CSSProperties> = {
  verified: {
    backgroundColor: "var(--success-wash)",
    borderColor: "var(--success-border)",
    color: "var(--fg-diff-add-ink)",
  },
  patching: {
    backgroundColor: "var(--accent-wash)",
    borderColor: "var(--accent-border)",
    color: "var(--primary)",
  },
  scanning: {
    backgroundColor: "var(--highlight-wash)",
    borderColor: "var(--highlight-border)",
    color: "var(--highlight)",
  },
  reasoning: {
    backgroundColor: "var(--agent-wash)",
    borderColor: "var(--agent-border)",
    color: "var(--chart-4)",
  },
  blocked: {
    backgroundColor: "var(--destructive-wash)",
    borderColor: "var(--destructive-border)",
    color: "var(--fg-diff-remove-ink)",
  },
  neutral: {
    backgroundColor: "var(--muted)",
    borderColor: "var(--border)",
    color: "var(--muted-foreground)",
  },
};

/**
 * Semantic Forge AI Code IDE stage & verification status pill pairing Phosphor
 * iconography with high-contrast CSS variable washes.
 */
export function StatusBadge({ tone, label, className = "" }: StatusBadgeProps) {
  return (
    <span
      style={TONE_STYLES[tone]}
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold tracking-[0.03em] ${className}`.trim()}
    >
      {tone === "verified" && <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "patching" && <Sparkle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "scanning" && <Pulse className="h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />}
      {tone === "reasoning" && <Lightning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "blocked" && <Warning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "neutral" && <Code className="h-3 w-3 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}

export interface WorkbenchMetricCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  badgeTone?: ForgeBadgeTone;
  badgeLabel?: string;
  featured?: boolean;
  subtext?: string;
  footer?: ReactNode;
}

/**
 * Compact Forge IDE telemetry tile for patch acceptance rate, compile latency,
 * index hit rate, or passing checks with tabular numerals and optional sparkline slot.
 */
export function WorkbenchMetricCard({
  label,
  value,
  delta,
  deltaTone = "positive",
  badgeTone,
  badgeLabel,
  featured = false,
  subtext,
  footer,
}: WorkbenchMetricCardProps) {
  const deltaStyle: CSSProperties =
    deltaTone === "positive"
      ? { backgroundColor: "var(--success-wash)", color: "var(--fg-diff-add-ink)" }
      : deltaTone === "negative"
        ? { backgroundColor: "var(--destructive-wash)", color: "var(--fg-diff-remove-ink)" }
        : { backgroundColor: "var(--muted)", color: "var(--muted-foreground)" };

  const cardStyle: CSSProperties = featured
    ? {
        borderColor: "var(--accent-border)",
        backgroundImage: "var(--fg-stage-sheen)",
      }
    : {};

  return (
    <div
      style={cardStyle}
      className="fg-pane p-4 transition-colors hover:border-[var(--fg-border-strong)]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
          {label}
        </span>
        {badgeTone && badgeLabel && <StatusBadge tone={badgeTone} label={badgeLabel} />}
      </div>

      <div className="mt-2.5 flex items-baseline justify-between gap-2">
        <span className="fg-mono text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {value}
        </span>
        {delta && (
          <span
            style={deltaStyle}
            className="fg-mono inline-flex items-center gap-1 rounded-[var(--radius-xs)] px-1.5 py-0.5 text-[10.5px] font-semibold"
          >
            {deltaTone === "positive" && <TrendUp className="h-3 w-3 shrink-0" aria-hidden="true" />}
            {deltaTone === "negative" && <TrendDown className="h-3 w-3 shrink-0" aria-hidden="true" />}
            <span>{delta}</span>
          </span>
        )}
      </div>

      {subtext && <p className="mt-1.5 text-xs text-[var(--muted-foreground)]">{subtext}</p>}
      {footer && <div className="mt-3">{footer}</div>}
    </div>
  );
}
