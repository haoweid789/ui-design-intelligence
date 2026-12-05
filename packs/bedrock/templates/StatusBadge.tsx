"use client";

import type { CSSProperties } from "react";
import {
  ArrowsClockwise,
  CheckCircle,
  GitDiff,
  Warning,
  XCircle,
} from "@phosphor-icons/react";

export type BedrockStatus = "converged" | "planned" | "drifted" | "applying" | "blocked";

export interface StatusBadgeProps {
  status: BedrockStatus;
  label?: string;
  detail?: string;
  compact?: boolean;
  className?: string;
}

const STATUS_CFG: Record<
  BedrockStatus,
  { defaultLabel: string; wash: string; border: string; ink: string }
> = {
  converged: {
    defaultLabel: "CONVERGED",
    wash: "var(--bd-add-wash)",
    border: "var(--bd-add-border)",
    ink: "var(--success)",
  },
  planned: {
    defaultLabel: "PLANNED",
    wash: "var(--bd-blue-wash)",
    border: "var(--bd-blue-border)",
    ink: "var(--bd-link)",
  },
  drifted: {
    defaultLabel: "DRIFTED",
    wash: "var(--bd-change-wash)",
    border: "var(--bd-change-border)",
    ink: "var(--warning)",
  },
  applying: {
    defaultLabel: "APPLYING",
    wash: "var(--bd-blue-wash)",
    border: "var(--bd-blue-border)",
    ink: "var(--bd-link)",
  },
  blocked: {
    defaultLabel: "POLICY BLOCK",
    wash: "var(--bd-destroy-wash)",
    border: "var(--bd-destroy-border)",
    ink: "var(--destructive)",
  },
};

/**
 * Bedrock sharp 0px declarative state and drift indicator badge.
 * 100% CSS-variable driven with zero hardcoded hex values.
 */
export function StatusBadge({
  status,
  label,
  detail,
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
      className={`bd-mono inline-flex items-center gap-1.5 rounded-none border font-semibold ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[11px]"
      } ${className}`}
    >
      {status === "converged" && <CheckCircle size={12} weight="fill" aria-hidden="true" />}
      {status === "planned" && <GitDiff size={12} weight="bold" aria-hidden="true" />}
      {status === "drifted" && <Warning size={12} weight="fill" aria-hidden="true" />}
      {status === "applying" && <ArrowsClockwise size={12} weight="bold" aria-hidden="true" />}
      {status === "blocked" && <XCircle size={12} weight="fill" aria-hidden="true" />}
      <span>{label ?? cfg.defaultLabel}</span>
      {detail && <span className="border-l border-current pl-1.5 opacity-90">{detail}</span>}
    </span>
  );
}

export interface InfraKpiTileProps {
  label: string;
  value: string;
  status?: BedrockStatus;
  subtext?: string;
}

/**
 * Bedrock architectural 0px KPI grid tile.
 */
export function InfraKpiTile({
  label,
  value,
  status = "converged",
  subtext,
}: InfraKpiTileProps) {
  return (
    <div className="bd-tile p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[12px] font-medium text-[var(--muted-foreground)]">{label}</span>
        <StatusBadge status={status} compact />
      </div>
      <div className="bd-mono mt-2.5 text-[24px] font-semibold tracking-[-0.02em] text-[var(--foreground)]">
        {value}
      </div>
      {subtext && (
        <p className="mt-1.5 text-[12px] text-[var(--muted-foreground)]">{subtext}</p>
      )}
    </div>
  );
}
