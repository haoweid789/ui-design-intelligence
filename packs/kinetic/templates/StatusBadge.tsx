"use client";

import type { CSSProperties } from "react";
import {
  CheckCircle,
  Clock,
  GitBranch,
  Lightning,
  WarningCircle,
} from "@phosphor-icons/react";

export type KineticStatus =
  | "production"
  | "staging"
  | "preview"
  | "smooth"
  | "rollback";

export interface StatusBadgeProps {
  status: KineticStatus;
  label?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_CFG: Record<
  KineticStatus,
  { defaultLabel: string; wash: string; border: string; ink: string }
> = {
  production: {
    defaultLabel: "Production",
    wash: "var(--kn-emerald-wash)",
    border: "var(--kn-emerald-border)",
    ink: "var(--kn-emerald)",
  },
  staging: {
    defaultLabel: "Staging",
    wash: "var(--kn-amber-wash)",
    border: "var(--kn-amber-border)",
    ink: "var(--kn-amber)",
  },
  preview: {
    defaultLabel: "Preview",
    wash: "var(--kn-blue-wash)",
    border: "var(--kn-blue-border)",
    ink: "var(--highlight)",
  },
  smooth: {
    defaultLabel: "60 FPS",
    wash: "var(--kn-cyan-wash)",
    border: "var(--kn-cyan-border)",
    ink: "var(--highlight)",
  },
  rollback: {
    defaultLabel: "Rolled Back",
    wash: "var(--kn-crimson-wash)",
    border: "var(--kn-crimson-border)",
    ink: "var(--kn-crimson)",
  },
};

/**
 * Kinetic deployment environment and motion frame-rate telemetry status badge.
 */
export function StatusBadge({
  status,
  label,
  compact = false,
  className = "",
}: StatusBadgeProps) {
  const cfg = STATUS_CFG[status];
  const style: CSSProperties = {
    backgroundColor: cfg.wash,
    borderColor: cfg.border,
    color: cfg.ink,
  };

  return (
    <span
      style={style}
      className={`kn-mono inline-flex items-center gap-1.5 rounded-full border font-semibold ${
        compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-0.5 text-[11px]"
      } ${className}`}
    >
      {status === "production" && <CheckCircle size={12} weight="fill" aria-hidden="true" />}
      {status === "staging" && <Clock size={12} weight="bold" aria-hidden="true" />}
      {status === "preview" && <GitBranch size={12} weight="bold" aria-hidden="true" />}
      {status === "smooth" && <Lightning size={12} weight="fill" aria-hidden="true" />}
      {status === "rollback" && <WarningCircle size={12} weight="fill" aria-hidden="true" />}
      <span>{label ?? cfg.defaultLabel}</span>
    </span>
  );
}
