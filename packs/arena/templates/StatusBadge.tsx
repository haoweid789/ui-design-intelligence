"use client";

import type { CSSProperties } from "react";
import {
  CheckCircle,
  Clock,
  Lightning,
  Sparkle,
  Warning,
} from "@phosphor-icons/react";

export type ArenaBadgeTone =
  | "live"
  | "cobalt"
  | "cyan"
  | "preorder"
  | "alert"
  | "neutral";

export interface StatusBadgeProps {
  tone: ArenaBadgeTone;
  label: string;
  pulse?: boolean;
  className?: string;
}

const TONE_TOKEN: Record<ArenaBadgeTone, string> = {
  live: "var(--chart-3)",
  cobalt: "var(--primary)",
  cyan: "var(--accent)",
  preorder: "var(--chart-4)",
  alert: "var(--destructive)",
  neutral: "var(--muted-foreground)",
};

/**
 * Semantic console status badge for 4K/120 Hz performance flags, live network state,
 * pre-order windows, and storefront notices. 100% CSS-variable driven for Dark & Light parity.
 */
export function StatusBadge({
  tone,
  label,
  pulse = false,
  className = "",
}: StatusBadgeProps) {
  const token = TONE_TOKEN[tone];

  const badgeStyle: CSSProperties =
    tone === "neutral"
      ? {
          backgroundColor: "var(--muted)",
          borderColor: "var(--border)",
          color: "var(--muted-foreground)",
        }
      : {
          backgroundColor: `color-mix(in srgb, ${token} 15%, transparent)`,
          borderColor: `color-mix(in srgb, ${token} 42%, transparent)`,
          color: token,
        };

  return (
    <span
      style={badgeStyle}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-[0.02em] ${className}`}
    >
      {tone === "live" && (
        <span
          aria-hidden="true"
          style={{ backgroundColor: "var(--chart-3)" }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "ar-live-pulse" : ""}`}
        />
      )}
      {tone === "cobalt" && <CheckCircle className="h-3.5 w-3.5 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "cyan" && <Lightning className="h-3.5 w-3.5 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "preorder" && <Clock className="h-3.5 w-3.5 shrink-0" weight="bold" aria-hidden="true" />}
      {tone === "alert" && <Warning className="h-3.5 w-3.5 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "neutral" && <Sparkle className="h-3 w-3 shrink-0" weight="regular" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}

export interface ConsoleMetricCardProps {
  label: string;
  value: string;
  delta?: string;
  badgeTone?: ArenaBadgeTone;
  badgeLabel?: string;
  subtext?: string;
  featured?: boolean;
}

/**
 * Elevated midnight console telemetry tile with specular top rim and tabular numerals.
 */
export function ConsoleMetricCard({
  label,
  value,
  delta,
  badgeTone,
  badgeLabel,
  subtext,
  featured = false,
}: ConsoleMetricCardProps) {
  const cardStyle: CSSProperties = featured
    ? {
        borderColor: "color-mix(in srgb, var(--accent) 48%, transparent)",
        boxShadow: "var(--ar-specular), 0 12px 28px color-mix(in srgb, var(--accent) 14%, transparent)",
      }
    : {
        boxShadow: "var(--ar-specular)",
      };

  return (
    <div
      style={cardStyle}
      className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--card-foreground)] transition-colors duration-150 hover:border-[var(--ring)]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
          {label}
        </span>
        {badgeTone && badgeLabel && <StatusBadge tone={badgeTone} label={badgeLabel} />}
      </div>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <span className="font-mono text-2xl font-semibold tracking-tight text-[var(--foreground)] tabular-nums">
          {value}
        </span>
        {delta && (
          <span
            style={{
              backgroundColor: "color-mix(in srgb, var(--chart-3) 14%, transparent)",
              color: "var(--chart-3)",
            }}
            className="rounded-md px-1.5 py-0.5 font-mono text-[11px] font-medium tabular-nums"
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
