"use client";

import {
  ArrowsClockwise,
  CheckCircle,
  PauseCircle,
  WarningCircle,
  XCircle,
} from "@phosphor-icons/react";

export type RunStatus = "succeeded" | "retried" | "halted" | "failed" | "running";

export interface StatusBadgeProps {
  status: RunStatus;
  label?: string;
  className?: string;
}

const STATUS_META: Record<
  RunStatus,
  { defaultLabel: string; bg: string; border: string; ink: string }
> = {
  succeeded: {
    defaultLabel: "Succeeded",
    bg: "var(--pp-emerald-wash)",
    border: "var(--pp-emerald-border)",
    ink: "var(--success)",
  },
  retried: {
    defaultLabel: "Retried 429",
    bg: "var(--pp-amber-wash)",
    border: "var(--pp-amber-border)",
    ink: "var(--warning)",
  },
  halted: {
    defaultLabel: "Halted",
    bg: "var(--pp-cobalt-wash)",
    border: "var(--pp-cobalt-border)",
    ink: "var(--pp-cobalt)",
  },
  failed: {
    defaultLabel: "Failed",
    bg: "var(--pp-crimson-wash)",
    border: "var(--pp-crimson-border)",
    ink: "var(--destructive)",
  },
  running: {
    defaultLabel: "Running",
    bg: "var(--pp-vermilion-wash)",
    border: "var(--pp-vermilion-border)",
    ink: "var(--primary)",
  },
};

/**
 * Semantic automation run status pill pairing non-color Phosphor icons
 * with WCAG 2.2 AA foreground variables across Light and Dark modes.
 */
export function StatusBadge({ status, label, className = "" }: StatusBadgeProps) {
  const cfg = STATUS_META[status];
  const text = label ?? cfg.defaultLabel;

  return (
    <span
      className={`pp-mono inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] font-semibold ${className}`.trim()}
      style={{
        borderRadius: "var(--radius-xs)",
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        color: cfg.ink,
      }}
    >
      {status === "succeeded" ? (
        <CheckCircle size={13} weight="fill" aria-hidden="true" />
      ) : status === "retried" ? (
        <WarningCircle size={13} weight="fill" aria-hidden="true" />
      ) : status === "halted" ? (
        <PauseCircle size={13} weight="fill" aria-hidden="true" />
      ) : status === "failed" ? (
        <XCircle size={13} weight="fill" aria-hidden="true" />
      ) : (
        <ArrowsClockwise size={13} weight="bold" aria-hidden="true" />
      )}
      <span>{text}</span>
    </span>
  );
}
