"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  ArrowsClockwise,
  CheckCircle,
  Clock,
  Sparkle,
  VideoCamera,
  WarningCircle,
} from "@phosphor-icons/react";

export type ApertureBadgeTone =
  | "rendered"
  | "synthesizing"
  | "queued"
  | "failed"
  | "motion"
  | "neutral";

export interface StatusBadgeProps {
  tone: ApertureBadgeTone;
  label: string;
  className?: string;
}

const TONE_TOKEN: Record<ApertureBadgeTone, string> = {
  rendered: "var(--ap-emerald)",
  synthesizing: "var(--ap-indigo)",
  queued: "var(--ap-amber)",
  failed: "var(--destructive)",
  motion: "var(--ap-rose)",
  neutral: "var(--muted-foreground)",
};

/**
 * Translucent cinema status pill for render passes, motion diffusion jobs, queue holds,
 * and failed workers. Driven 100% by semantic CSS variables for Theater Dark & Paper Light parity.
 */
export function StatusBadge({
  tone,
  label,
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
      className={`relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium tracking-[0.02em] tabular-nums backdrop-blur-md ${className}`}
    >
      {tone === "synthesizing" && (
        <span
          aria-hidden="true"
          style={{
            backgroundColor: "color-mix(in srgb, var(--ap-indigo) 22%, transparent)",
          }}
          className="ap-render-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2"
        />
      )}
      {tone === "rendered" && (
        <CheckCircle className="relative h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      {tone === "synthesizing" && (
        <ArrowsClockwise className="relative h-3 w-3 shrink-0" aria-hidden="true" />
      )}
      {tone === "queued" && (
        <Clock className="relative h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      {tone === "failed" && (
        <WarningCircle className="relative h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      {tone === "motion" && (
        <VideoCamera className="relative h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
      )}
      {tone === "neutral" && (
        <Sparkle className="relative h-3 w-3 shrink-0" aria-hidden="true" />
      )}
      <span className="relative">{label}</span>
    </span>
  );
}

export interface RenderMetricTileProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  badgeTone?: ApertureBadgeTone;
  badgeLabel?: string;
  subtext?: string;
  featured?: boolean;
  children?: ReactNode;
  className?: string;
}

/**
 * Studio telemetry KPI tile with specular top rim, monospace tabular-nums readout,
 * and optional featured indigo perimeter highlight.
 */
export function RenderMetricTile({
  label,
  value,
  delta,
  deltaTone = "positive",
  badgeTone,
  badgeLabel,
  subtext,
  featured = false,
  children,
  className = "",
}: RenderMetricTileProps) {
  const deltaToken =
    deltaTone === "positive"
      ? "var(--ap-emerald)"
      : deltaTone === "negative"
        ? "var(--destructive)"
        : "var(--muted-foreground)";

  const tileStyle: CSSProperties = featured
    ? {
        borderColor: "color-mix(in srgb, var(--primary) 42%, transparent)",
        boxShadow: "var(--ap-specular), var(--ap-pill-glow)",
      }
    : {
        boxShadow: "var(--ap-specular)",
      };

  return (
    <div
      style={tileStyle}
      className={`rounded-[8px] border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--card-foreground)] transition-colors duration-150 hover:border-[var(--ap-border-strong)] ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
          {label}
        </span>
        {badgeTone && badgeLabel && <StatusBadge tone={badgeTone} label={badgeLabel} />}
      </div>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <span className="font-mono text-[24px] font-semibold tracking-[-0.03em] text-[var(--foreground)] tabular-nums">
          {value}
        </span>
        {delta && (
          <span
            style={{
              backgroundColor: `color-mix(in srgb, ${deltaToken} 14%, transparent)`,
              color: deltaToken,
            }}
            className="rounded-[6px] px-1.5 py-0.5 font-mono text-[10.5px] font-medium tabular-nums"
          >
            {delta}
          </span>
        )}
      </div>
      {children && <div className="mt-3">{children}</div>}
      {subtext && (
        <p className="mt-2 text-xs text-[var(--muted-foreground)]">{subtext}</p>
      )}
    </div>
  );
}
