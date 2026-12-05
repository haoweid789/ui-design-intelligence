"use client";

import { CheckCircle, Clock, Globe, Warning } from "@phosphor-icons/react";

export type BadgeTone = "ready" | "streaming" | "grounded" | "warning" | "error" | "neutral";

/**
 * Semantic Skylight assistant status pill for model readiness, live streaming,
 * grounded web citations, rate limits, and guardrail alerts.
 */
export function StatusBadge({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: BadgeTone;
}) {
  const toneClasses: Record<BadgeTone, string> = {
    ready: "border-[var(--success-border)] bg-[var(--success-wash)] text-[var(--success)]",
    streaming: "border-[var(--accent-border)] bg-[var(--accent-wash)] text-[var(--primary)]",
    grounded: "border-[var(--info-border)] bg-[var(--info-wash)] text-[var(--info)]",
    warning: "border-[var(--warning-border)] bg-[var(--warning-wash)] text-[var(--warning)]",
    error: "border-[var(--destructive-border)] bg-[var(--destructive-wash)] text-[var(--destructive)]",
    neutral: "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium tabular-nums ${toneClasses[tone]}`}
    >
      {tone === "ready" && <CheckCircle className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "streaming" && (
        <span className="sk-stream-dot h-1.5 w-1.5" aria-hidden="true" />
      )}
      {tone === "grounded" && <Globe className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "warning" && <Clock className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "error" && <Warning className="h-3 w-3" weight="fill" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}
