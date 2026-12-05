"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  CheckCircle,
  Clock,
  GitDiff,
  GitMerge,
  GitPullRequest,
  Tag,
  TrendDown,
  TrendUp,
  XCircle,
} from "@phosphor-icons/react";

export type GitforgeBadgeTone =
  | "open"
  | "merged"
  | "passed"
  | "running"
  | "failed"
  | "draft"
  | "neutral";

export interface StatusBadgeProps {
  tone: GitforgeBadgeTone;
  label: string;
  className?: string;
}

const TONE_STYLES: Record<GitforgeBadgeTone, CSSProperties> = {
  open: {
    backgroundColor: "var(--success-wash)",
    borderColor: "var(--success-border)",
    color: "var(--success)",
  },
  passed: {
    backgroundColor: "var(--success-wash)",
    borderColor: "var(--success-border)",
    color: "var(--success)",
  },
  merged: {
    backgroundColor: "var(--purple-wash)",
    borderColor: "var(--purple-border)",
    color: "var(--gf-purple)",
  },
  running: {
    backgroundColor: "var(--warning-wash)",
    borderColor: "var(--warning-border)",
    color: "var(--warning)",
  },
  failed: {
    backgroundColor: "var(--destructive-wash)",
    borderColor: "var(--destructive-border)",
    color: "var(--destructive)",
  },
  draft: {
    backgroundColor: "var(--accent-wash)",
    borderColor: "var(--accent-border)",
    color: "var(--gf-link)",
  },
  neutral: {
    backgroundColor: "var(--muted)",
    borderColor: "var(--border)",
    color: "var(--gf-ink-secondary)",
  },
};

/**
 * Colorblind-safe Gitforge status pill pairing Phosphor iconography with
 * WCAG AA/AAA semantic CSS variable washes across Light & Dark modes.
 */
export function StatusBadge({ tone, label, className = "" }: StatusBadgeProps) {
  return (
    <span
      style={TONE_STYLES[tone]}
      className={`gf-check-badge-pop inline-flex items-center gap-1 rounded-[var(--radius-pill)] border px-2 py-0.5 font-mono text-[10.5px] font-semibold capitalize tracking-[0.02em] ${className}`.trim()}
    >
      {tone === "open" && <GitPullRequest className="h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />}
      {tone === "merged" && <GitMerge className="h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />}
      {tone === "passed" && <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "running" && <Clock className="h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />}
      {tone === "failed" && <XCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "draft" && <GitDiff className="h-3 w-3 shrink-0" aria-hidden="true" />}
      {tone === "neutral" && <Tag className="h-3 w-3 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}

export interface VelocityMetricCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  badgeTone?: GitforgeBadgeTone;
  badgeLabel?: string;
  subtext?: string;
  footer?: ReactNode;
}

/**
 * Compact Gitforge engineering velocity tile for PR lead time, CI pass rate,
 * deployment cadence, or security advisory burndown with tabular numerals.
 */
export function VelocityMetricCard({
  label,
  value,
  delta,
  deltaTone = "positive",
  badgeTone,
  badgeLabel,
  subtext,
  footer,
}: VelocityMetricCardProps) {
  const deltaStyle: CSSProperties =
    deltaTone === "positive"
      ? { backgroundColor: "var(--success-wash)", color: "var(--success)" }
      : deltaTone === "negative"
        ? { backgroundColor: "var(--destructive-wash)", color: "var(--destructive)" }
        : { backgroundColor: "var(--muted)", color: "var(--muted-foreground)" };

  return (
    <div className="gf-card p-4 transition-colors hover:border-[var(--gf-border-strong)]">
      <div className="flex items-center justify-between gap-2">
        <span className="gf-mono text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[var(--muted-foreground)]">
          {label}
        </span>
        {badgeTone && badgeLabel && <StatusBadge tone={badgeTone} label={badgeLabel} />}
      </div>

      <div className="mt-2.5 flex items-baseline justify-between gap-2">
        <span className="gf-mono text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">
          {value}
        </span>
        {delta && (
          <span
            style={deltaStyle}
            className="gf-mono inline-flex items-center gap-1 rounded-[var(--radius-xs)] px-1.5 py-0.5 text-[10.5px] font-semibold"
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
