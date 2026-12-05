"use client";

import { CheckCircle, Clock, Lightning, Warning } from "@phosphor-icons/react";

export type BadgeTone = "live" | "success" | "warning" | "error" | "neutral";

/**
 * Semantic dual-mode arcade status badge for lobby health, live match queues, and server alerts.
 */
export function StatusBadge({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: BadgeTone;
}) {
  const toneClass =
    tone === "live" || tone === "success"
      ? "bg-[var(--highlight-wash)] text-[var(--highlight)] border-[var(--border)]"
      : tone === "warning"
        ? "bg-[var(--warning-wash)] text-[var(--warning)] border-[var(--border)]"
        : tone === "error"
          ? "bg-[var(--destructive-wash)] text-[var(--destructive)] border-[var(--border)]"
          : "bg-[var(--surface-2)] text-[var(--foreground)] border-[var(--border)]";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius)] border px-2 py-0.5 font-mono text-[10.5px] font-semibold tabular-nums ${toneClass}`}
    >
      {tone === "live" && (
        <span className="bz-pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--highlight)]" aria-hidden="true" />
      )}
      {tone === "success" && (
        <CheckCircle className="h-3 w-3 text-[var(--highlight)]" weight="fill" aria-hidden="true" />
      )}
      {tone === "warning" && (
        <Clock className="h-3 w-3 text-[var(--warning)]" weight="fill" aria-hidden="true" />
      )}
      {tone === "error" && (
        <Warning className="h-3 w-3 text-[var(--destructive)]" weight="fill" aria-hidden="true" />
      )}
      {tone === "neutral" && (
        <Lightning className="h-3 w-3 text-[var(--accent)]" weight="fill" aria-hidden="true" />
      )}
      <span>{label}</span>
    </span>
  );
}
