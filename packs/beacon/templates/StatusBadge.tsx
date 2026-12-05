"use client";

import type { CSSProperties } from "react";
import {
  ArrowsClockwise,
  CheckCircle,
  Command,
  Lightning,
  Warning,
} from "@phosphor-icons/react";
import { HotkeyChord } from "./HotkeyChord";

export type BeaconBadgeTone =
  | "verified"
  | "crimson"
  | "bound"
  | "syncing"
  | "conflict"
  | "neutral";

export interface StatusBadgeProps {
  tone: BeaconBadgeTone;
  label: string;
  shortcut?: string[];
  className?: string;
}

const TONE_TOKEN: Record<BeaconBadgeTone, string> = {
  verified: "var(--chart-3)",
  crimson: "var(--accent)",
  bound: "var(--chart-2)",
  syncing: "var(--chart-4)",
  conflict: "var(--destructive)",
  neutral: "var(--muted-foreground)",
};

/**
 * Frosted glass obsidian badge for extension verification, hotkey bindings, sync health,
 * and shortcut conflict indicators. 100% semantic CSS variable driven for Dark & Light parity.
 */
export function StatusBadge({
  tone,
  label,
  shortcut,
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
      className={`inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-0.5 font-mono text-[10.5px] font-medium tracking-[0.01em] backdrop-blur-md ${className}`}
    >
      {tone === "verified" && <CheckCircle className="h-3 w-3 shrink-0" weight="fill" />}
      {tone === "crimson" && <Lightning className="h-3 w-3 shrink-0" weight="fill" />}
      {tone === "bound" && <Command className="h-3 w-3 shrink-0" weight="bold" />}
      {tone === "syncing" && <ArrowsClockwise className="h-3 w-3 shrink-0" />}
      {tone === "conflict" && <Warning className="h-3 w-3 shrink-0" weight="fill" />}
      {tone === "neutral" && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--muted-foreground)]"
        />
      )}
      <span>{label}</span>
      {shortcut && shortcut.length > 0 && (
        <span className="ml-0.5">
          <HotkeyChord keys={shortcut} />
        </span>
      )}
    </span>
  );
}

export interface TelemetryCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  featured?: boolean;
  badgeTone?: BeaconBadgeTone;
  badgeLabel?: string;
  subtext?: string;
}

/**
 * Frosted glass obsidian telemetry metric tile with specular top rim and optional crimson highlight.
 */
export function TelemetryCard({
  label,
  value,
  delta,
  deltaTone = "positive",
  featured = false,
  badgeTone,
  badgeLabel,
  subtext,
}: TelemetryCardProps) {
  const deltaColor =
    deltaTone === "positive"
      ? "var(--chart-3)"
      : deltaTone === "negative"
        ? "var(--destructive)"
        : "var(--muted-foreground)";

  const cardStyle: CSSProperties = featured
    ? {
        borderColor: "color-mix(in srgb, var(--accent) 40%, transparent)",
        boxShadow: "var(--bc-specular), var(--bc-crimson-aura)",
      }
    : {
        boxShadow: "var(--bc-specular)",
      };

  return (
    <div
      style={cardStyle}
      className="rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--card-foreground)] backdrop-blur-xl transition-colors duration-150 hover:border-[var(--input)]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
          {label}
        </span>
        {badgeTone && badgeLabel && <StatusBadge tone={badgeTone} label={badgeLabel} />}
      </div>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <span className="font-mono text-[26px] font-semibold tracking-tight text-[var(--foreground)] tabular-nums">
          {value}
        </span>
        {delta && (
          <span
            style={{
              backgroundColor: `color-mix(in srgb, ${deltaColor} 14%, transparent)`,
              color: deltaColor,
            }}
            className="rounded-[5px] px-1.5 py-0.5 font-mono text-[10.5px] font-medium tabular-nums"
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
