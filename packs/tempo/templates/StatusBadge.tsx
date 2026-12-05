"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  CheckCircle,
  Lightning,
  Pulse,
  Sparkle,
  Warning,
  Waveform,
} from "@phosphor-icons/react";

export type TempoBadgeTone =
  | "live"
  | "lossless"
  | "stem"
  | "mastering"
  | "clipping"
  | "neutral";

export interface StatusBadgeProps {
  tone: TempoBadgeTone;
  label: string;
  className?: string;
}

const TONE_STYLES: Record<TempoBadgeTone, CSSProperties> = {
  live: {
    backgroundColor: "var(--success-wash)",
    borderColor: "var(--success-border)",
    color: "var(--success)",
  },
  lossless: {
    backgroundColor: "var(--info-wash)",
    borderColor: "var(--info-border)",
    color: "var(--info)",
  },
  stem: {
    backgroundColor: "var(--stem-wash)",
    borderColor: "var(--stem-border)",
    color: "var(--chart-5)",
  },
  mastering: {
    backgroundColor: "var(--warning-wash)",
    borderColor: "var(--warning-border)",
    color: "var(--warning)",
  },
  clipping: {
    backgroundColor: "var(--destructive-wash)",
    borderColor: "var(--destructive-border)",
    color: "var(--destructive)",
  },
  neutral: {
    backgroundColor: "var(--muted)",
    borderColor: "var(--border)",
    color: "var(--muted-foreground)",
  },
};

/**
 * Token-driven Tempo Audio Studio status pill for live playback, lossless FLAC streams,
 * AI stem separation channels, mastering queues, and peak clipping alerts.
 */
export function StatusBadge({ tone, label, className = "" }: StatusBadgeProps) {
  return (
    <span
      style={TONE_STYLES[tone]}
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold tracking-[0.02em] ${className}`}
    >
      {tone === "live" && <Pulse className="h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />}
      {tone === "lossless" && <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "stem" && <Sparkle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "mastering" && <Lightning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "clipping" && <Warning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {tone === "neutral" && <Waveform className="h-3 w-3 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}

export interface AudioMetricCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  badgeTone?: TempoBadgeTone;
  badgeLabel?: string;
  featured?: boolean;
  subtext?: string;
  footer?: ReactNode;
}

/**
 * Elevated listening-room telemetry card displaying tabular LUFS loudness, stream counts,
 * latency, or stem counts with optional featured emerald rim and inline sparkline slot.
 */
export function AudioMetricCard({
  label,
  value,
  delta,
  deltaTone = "positive",
  badgeTone,
  badgeLabel,
  featured = false,
  subtext,
  footer,
}: AudioMetricCardProps) {
  const deltaStyle: CSSProperties =
    deltaTone === "positive"
      ? { backgroundColor: "var(--success-wash)", color: "var(--success)" }
      : deltaTone === "negative"
        ? { backgroundColor: "var(--destructive-wash)", color: "var(--destructive)" }
        : { backgroundColor: "var(--muted)", color: "var(--muted-foreground)" };

  const cardStyle: CSSProperties = featured
    ? {
        borderColor: "var(--success-border)",
        backgroundImage: "var(--tm-glow-emerald)",
      }
    : {};

  return (
    <div
      style={cardStyle}
      className="tm-deck p-4 transition-colors hover:border-[var(--tm-border-strong)]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
          {label}
        </span>
        {badgeTone && badgeLabel && <StatusBadge tone={badgeTone} label={badgeLabel} />}
      </div>

      <div className="mt-2.5 flex items-baseline justify-between gap-2">
        <span className="tm-mono text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {value}
        </span>
        {delta && (
          <span
            style={deltaStyle}
            className="tm-mono rounded-[var(--radius-pill)] px-2 py-0.5 text-[10.5px] font-semibold"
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
