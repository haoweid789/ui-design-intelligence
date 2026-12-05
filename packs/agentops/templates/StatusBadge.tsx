"use client";

import type { CSSProperties } from "react";
import {
  ArrowsClockwise,
  CheckCircle,
  Pulse,
  ShieldWarning,
  WarningCircle,
  XCircle,
} from "@phosphor-icons/react";

export type AgentRunStatus =
  | "completed"
  | "running"
  | "retried"
  | "blocked"
  | "killed";

export interface StatusBadgeProps {
  status: AgentRunStatus;
  label?: string;
  latencyMs?: number;
  compact?: boolean;
  className?: string;
}

const STATUS_META: Record<
  AgentRunStatus,
  {
    defaultLabel: string;
    wash: string;
    border: string;
    ink: string;
  }
> = {
  completed: {
    defaultLabel: "Completed",
    wash: "var(--ao-emerald-wash)",
    border: "var(--ao-emerald-border)",
    ink: "var(--highlight)",
  },
  running: {
    defaultLabel: "Running",
    wash: "var(--ao-sky-wash)",
    border: "var(--ao-sky-border)",
    ink: "var(--ao-sky)",
  },
  retried: {
    defaultLabel: "Retried",
    wash: "var(--ao-amber-wash)",
    border: "var(--ao-amber-border)",
    ink: "var(--ao-amber)",
  },
  blocked: {
    defaultLabel: "Blocked",
    wash: "var(--ao-crimson-wash)",
    border: "var(--ao-crimson-border)",
    ink: "var(--ao-crimson)",
  },
  killed: {
    defaultLabel: "Killed",
    wash: "var(--ao-crimson-wash)",
    border: "var(--ao-crimson-border)",
    ink: "var(--ao-crimson)",
  },
};

/**
 * Agentops execution status pill driven 100% by semantic CSS variables.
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
      className={`ao-mono inline-flex items-center gap-1.5 rounded-full border font-medium ${
        compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-0.5 text-[11px]"
      } ${className}`}
    >
      {status === "completed" && <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "running" && <Pulse className="ao-node-pulse h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />}
      {status === "retried" && <ArrowsClockwise className="h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />}
      {status === "blocked" && <ShieldWarning className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      {status === "killed" && <XCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />}
      <span>{label ?? cfg.defaultLabel}</span>
      {typeof latencyMs === "number" && <span>· {latencyMs} ms</span>}
    </span>
  );
}

export interface GuardrailAlertProps {
  message: string;
  onRetry?: () => void;
}

export function GuardrailAlert({ message, onRetry }: GuardrailAlertProps) {
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius)] border px-4 py-3 text-xs"
      style={{
        backgroundColor: "var(--ao-crimson-wash)",
        borderColor: "var(--ao-crimson-border)",
        color: "var(--foreground)",
      }}
    >
      <span className="ao-mono flex items-center gap-2">
        <WarningCircle size={15} weight="fill" style={{ color: "var(--ao-crimson)" }} aria-hidden="true" />
        <span>{message}</span>
      </span>
      {onRetry && (
        <button type="button" onClick={onRetry} className="ao-btn-outline h-7 px-3 text-[11px]">
          Retry stage
        </button>
      )}
    </div>
  );
}
