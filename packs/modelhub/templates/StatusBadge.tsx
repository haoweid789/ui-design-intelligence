"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  CheckCircle,
  Cpu,
  Cube,
  Database,
  Tag,
  TrendDown,
  TrendUp,
  Warning,
} from "@phosphor-icons/react";

export type ModelhubBadgeTone =
  | "weights"
  | "verified"
  | "dataset"
  | "compute"
  | "gated"
  | "neutral";

export interface StatusBadgeProps {
  tone: ModelhubBadgeTone;
  label: string;
  className?: string;
}

const TONE_STYLES: Record<ModelhubBadgeTone, CSSProperties> = {
  weights: {
    backgroundColor: "var(--accent-wash)",
    borderColor: "var(--accent-border)",
    color: "var(--mh-amber-ink)",
  },
  verified: {
    backgroundColor: "var(--success-wash)",
    borderColor: "var(--success-border)",
    color: "var(--success)",
  },
  dataset: {
    backgroundColor: "var(--blue-wash)",
    borderColor: "var(--blue-border)",
    color: "var(--mh-blue)",
  },
  compute: {
    backgroundColor: "var(--violet-wash)",
    borderColor: "var(--violet-border)",
    color: "var(--mh-violet)",
  },
  gated: {
    backgroundColor: "var(--destructive-wash)",
    borderColor: "var(--destructive-border)",
    color: "var(--destructive)",
  },
  neutral: {
    backgroundColor: "var(--muted)",
    borderColor: "var(--border)",
    color: "var(--mh-ink-secondary)",
  },
};

/**
 * Semantic Modelhub ML registry taxonomy pill pairing colorblind-safe Phosphor
 * iconography with WCAG AA/AAA CSS variable washes across Light & Dark modes.
 */
export function StatusBadge({ tone, label, className = "" }: StatusBadgeProps) {
  return (
    <span
      style={TONE_STYLES[tone]}
      className={`mh-badge-snap inline-flex items-center gap-1 rounded-[var(--radius-xs)] border px-2 py-0.5 font-mono text-[10.5px] font-semibold tracking-[0.02em] ${className}`.trim()}
    >
      {tone === "weights" && <Cube className="h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />}
      {tone === "verified" && <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "dataset" && <Database className="h-3 w-3 shrink-0" aria-hidden="true" />}
      {tone === "compute" && <Cpu className="h-3 w-3 shrink-0" aria-hidden="true" />}
      {tone === "gated" && <Warning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "neutral" && <Tag className="h-3 w-3 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}

export interface RegistryMetricCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  badgeTone?: ModelhubBadgeTone;
  badgeLabel?: string;
  subtext?: string;
  footer?: ReactNode;
}

/**
 * Compact Modelhub telemetry tile for weekly weight pulls, median TTFT latency,
 * active checkpoints, or benchmark scores with IBM Plex Mono tabular numerals.
 */
export function RegistryMetricCard({
  label,
  value,
  delta,
  deltaTone = "positive",
  badgeTone,
  badgeLabel,
  subtext,
  footer,
}: RegistryMetricCardProps) {
  const deltaStyle: CSSProperties =
    deltaTone === "positive"
      ? { backgroundColor: "var(--success-wash)", color: "var(--success)" }
      : deltaTone === "negative"
        ? { backgroundColor: "var(--destructive-wash)", color: "var(--destructive)" }
        : { backgroundColor: "var(--muted)", color: "var(--muted-foreground)" };

  return (
    <div className="mh-card p-4 transition-colors hover:border-[var(--mh-border-strong)]">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
          {label}
        </span>
        {badgeTone && badgeLabel && <StatusBadge tone={badgeTone} label={badgeLabel} />}
      </div>

      <div className="mt-2.5 flex items-baseline justify-between gap-2">
        <span className="mh-mono text-2xl font-semibold tracking-[-0.02em] text-[var(--foreground)]">
          {value}
        </span>
        {delta && (
          <span
            style={deltaStyle}
            className="mh-mono inline-flex items-center gap-1 rounded-[var(--radius-xs)] px-1.5 py-0.5 text-[10.5px] font-semibold"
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
