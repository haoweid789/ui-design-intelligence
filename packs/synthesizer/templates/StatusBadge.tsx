"use client";

import type { CSSProperties } from "react";
import {
  CheckCircle,
  Globe,
  Lightning,
  WarningCircle,
  Waveform,
  XCircle,
} from "@phosphor-icons/react";

export type VoiceRenderStatus =
  | "ready"
  | "streaming"
  | "dubbing"
  | "queued"
  | "error";

export interface StatusBadgeProps {
  status: VoiceRenderStatus;
  label?: string;
  latencyMs?: number;
  compact?: boolean;
  className?: string;
}

const STATUS_META: Record<
  VoiceRenderStatus,
  {
    defaultLabel: string;
    wash: string;
    border: string;
    ink: string;
  }
> = {
  ready: {
    defaultLabel: "PCM Ready",
    wash: "var(--sy-emerald-wash)",
    border: "var(--sy-emerald-border)",
    ink: "var(--sy-emerald)",
  },
  streaming: {
    defaultLabel: "Streaming",
    wash: "var(--sy-sky-wash)",
    border: "var(--sy-sky-border)",
    ink: "var(--highlight)",
  },
  dubbing: {
    defaultLabel: "Multilingual",
    wash: "var(--sy-violet-wash)",
    border: "var(--sy-violet-border)",
    ink: "var(--sy-violet)",
  },
  queued: {
    defaultLabel: "Buffering",
    wash: "var(--sy-amber-wash)",
    border: "var(--sy-amber-border)",
    ink: "var(--sy-amber)",
  },
  error: {
    defaultLabel: "Synthesis Error",
    wash: "var(--sy-crimson-wash)",
    border: "var(--sy-crimson-border)",
    ink: "var(--sy-crimson)",
  },
};

/**
 * Synthesizer acoustic status pill driven 100% by semantic CSS variables.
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
      className={`sy-mono inline-flex items-center gap-1.5 rounded-full border font-medium ${
        compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-0.5 text-[11px]"
      } ${className}`}
    >
      {status === "ready" && <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "streaming" && <Waveform className="h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />}
      {status === "dubbing" && <Globe className="h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />}
      {status === "queued" && <Lightning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "error" && <XCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      <span>{label ?? cfg.defaultLabel}</span>
      {typeof latencyMs === "number" && (
        <span className="opacity-85">· {latencyMs} ms</span>
      )}
    </span>
  );
}

export interface AcousticAlertBannerProps {
  message: string;
  onRetry?: () => void;
}

export function AcousticAlertBanner({ message, onRetry }: AcousticAlertBannerProps) {
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-sm)] border px-4 py-3 text-sm"
      style={{
        backgroundColor: "var(--sy-crimson-wash)",
        borderColor: "var(--sy-crimson-border)",
        color: "var(--foreground)",
      }}
    >
      <span className="flex items-center gap-2">
        <WarningCircle size={16} weight="fill" style={{ color: "var(--sy-crimson)" }} aria-hidden="true" />
        <span>{message}</span>
      </span>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="sy-btn-outline h-8 px-3 text-xs"
        >
          Retry render
        </button>
      )}
    </div>
  );
}
