"use client";

import type { CSSProperties } from "react";
import {
  CheckCircle,
  Code,
  Sparkle,
  Warning,
  XCircle,
} from "@phosphor-icons/react";

export type CatalogBadgeTone =
  | "passed"
  | "coral"
  | "cyan"
  | "diff"
  | "failed"
  | "neutral";

export interface StatusBadgeProps {
  tone: CatalogBadgeTone;
  label: string;
  count?: string;
  className?: string;
}

const TONE_TOKEN: Record<CatalogBadgeTone, string> = {
  passed: "var(--chart-3)",
  coral: "var(--ct-coral)",
  cyan: "var(--ct-cyan)",
  diff: "var(--chart-4)",
  failed: "var(--ct-danger)",
  neutral: "var(--muted-foreground)",
};

/**
 * Workshop status badge for visual snapshot checks, accessibility audits,
 * active story pins, and prop validation states. 100% semantic CSS variable driven.
 */
export function StatusBadge({
  tone,
  label,
  count,
  className = "",
}: StatusBadgeProps) {
  const accentToken = TONE_TOKEN[tone];

  const badgeStyle: CSSProperties =
    tone === "neutral"
      ? {
          backgroundColor: "var(--muted)",
          borderColor: "var(--border)",
          color: "var(--muted-foreground)",
        }
      : {
          backgroundColor: `color-mix(in srgb, ${accentToken} 14%, transparent)`,
          borderColor: `color-mix(in srgb, ${accentToken} 38%, transparent)`,
          color: accentToken,
        };

  return (
    <span
      style={badgeStyle}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-[0.01em] ${className}`}
    >
      {tone === "passed" && <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "coral" && <Sparkle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "cyan" && <Code className="h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />}
      {tone === "diff" && <Warning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "failed" && <XCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "neutral" && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--muted-foreground)]"
        />
      )}
      <span>{label}</span>
      {count && (
        <span className="border-l border-current/25 pl-1.5 tabular-nums">
          {count}
        </span>
      )}
    </span>
  );
}

export interface WorkshopMetricTileProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  featured?: boolean;
  badgeTone?: CatalogBadgeTone;
  badgeLabel?: string;
  subtext?: string;
}

/**
 * Midnight-navy & crisp-white workshop KPI tile for story coverage, visual diffs,
 * accessibility pass rate, and bundle footprint telemetry.
 */
export function WorkshopMetricTile({
  label,
  value,
  delta,
  deltaTone = "positive",
  featured = false,
  badgeTone,
  badgeLabel,
  subtext,
}: WorkshopMetricTileProps) {
  const deltaColor =
    deltaTone === "positive"
      ? "var(--chart-3)"
      : deltaTone === "negative"
        ? "var(--ct-danger)"
        : "var(--muted-foreground)";

  const tileStyle: CSSProperties = featured
    ? {
        borderColor: "color-mix(in srgb, var(--ct-coral) 44%, transparent)",
        boxShadow: "var(--ct-specular), var(--ct-coral-glow)",
      }
    : {
        boxShadow: "var(--ct-specular)",
      };

  return (
    <div
      style={tileStyle}
      className="rounded-[8px] border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--card-foreground)] transition-colors duration-150 hover:border-[var(--ct-border-strong)]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
          {label}
        </span>
        {badgeTone && badgeLabel && <StatusBadge tone={badgeTone} label={badgeLabel} />}
      </div>
      <div className="mt-2.5 flex items-baseline justify-between gap-2">
        <span className="font-mono text-[26px] font-semibold tracking-tight text-[var(--foreground)] tabular-nums">
          {value}
        </span>
        {delta && (
          <span
            style={{
              backgroundColor: `color-mix(in srgb, ${deltaColor} 14%, transparent)`,
              color: deltaColor,
            }}
            className="rounded-[6px] px-1.5 py-0.5 font-mono text-[10.5px] font-medium tabular-nums"
          >
            {delta}
          </span>
        )}
      </div>
      {subtext && (
        <p className="mt-1.5 text-xs text-[var(--muted-foreground)]">{subtext}</p>
      )}
    </div>
  );
}
