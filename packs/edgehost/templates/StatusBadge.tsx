"use client";

import {
  ArrowClockwise,
  CheckCircle,
  Clock,
  GlobeHemisphereWest,
  XCircle,
} from "@phosphor-icons/react";

export type DeployStatusTone = "ready" | "building" | "queued" | "failed" | "preview" | "neutral";

export interface StatusBadgeProps {
  label: string;
  tone?: DeployStatusTone;
  pulse?: boolean;
}

/**
 * Semantic Edgehost deployment status pill indicating live production releases,
 * active atomic builds, preview snapshots, queued jobs, and failed rollbacks.
 */
export function StatusBadge({
  label,
  tone = "neutral",
  pulse = false,
}: StatusBadgeProps) {
  const toneClasses: Record<DeployStatusTone, string> = {
    ready: "border-[var(--success-border)] bg-[var(--success-wash)] text-[var(--success)]",
    building: "border-[var(--warning-border)] bg-[var(--warning-wash)] text-[var(--warning)]",
    queued: "border-[var(--border)] bg-[var(--secondary)] text-[var(--muted-foreground)]",
    failed: "border-[var(--destructive-border)] bg-[var(--destructive-wash)] text-[var(--destructive)]",
    preview: "border-[var(--info-border)] bg-[var(--info-wash)] text-[var(--info)]",
    neutral: "border-[var(--border)] bg-[var(--secondary)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium tabular-nums ${toneClasses[tone]}`}
    >
      {pulse ? (
        <span
          className="eh-region-dot h-1.5 w-1.5 rounded-full bg-current"
          aria-hidden="true"
        />
      ) : (
        <>
          {tone === "ready" && <CheckCircle className="h-3 w-3" weight="fill" aria-hidden="true" />}
          {tone === "building" && <ArrowClockwise className="h-3 w-3" aria-hidden="true" />}
          {tone === "queued" && <Clock className="h-3 w-3" weight="fill" aria-hidden="true" />}
          {tone === "failed" && <XCircle className="h-3 w-3" weight="fill" aria-hidden="true" />}
          {tone === "preview" && <GlobeHemisphereWest className="h-3 w-3" weight="fill" aria-hidden="true" />}
        </>
      )}
      <span>{label}</span>
    </span>
  );
}
