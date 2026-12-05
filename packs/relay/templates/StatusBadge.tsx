"use client";

import { CheckCircle, Clock, Robot, Warning } from "@phosphor-icons/react";

export type BadgeTone = "success" | "warning" | "error" | "ai" | "neutral";

/**
 * Semantic Relay support status pill displaying SLA timers, AI copilot flags,
 * or escalation warnings bound strictly to Light/Dark CSS custom properties.
 */
export function StatusBadge({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: BadgeTone;
}) {
  const toneClasses: Record<BadgeTone, string> = {
    success:
      "border-[var(--rl-success-border)] bg-[var(--rl-success-bg)] text-[var(--rl-success)]",
    warning:
      "border-[var(--rl-warning-border)] bg-[var(--rl-warning-bg)] text-[var(--warning)]",
    error:
      "border-[var(--rl-danger-border)] bg-[var(--rl-danger-bg)] text-[var(--rl-danger-text)]",
    ai: "border-[var(--rl-blue-border)] bg-[var(--rl-blue-tint)] text-[var(--primary)]",
    neutral:
      "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`rl-pill-pop inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium tabular-nums ${toneClasses[tone]}`}
    >
      {tone === "success" && <CheckCircle className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "warning" && <Clock className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "error" && <Warning className="h-3 w-3" weight="fill" aria-hidden="true" />}
      {tone === "ai" && <Robot className="h-3 w-3" weight="fill" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}
