"use client";

import { CheckCircle, Clock, SealCheck, Warning } from "@phosphor-icons/react";

export type BadgeTone = "verified" | "success" | "warning" | "error" | "neutral";

/**
 * Semantic Microfeed status pill displaying verified author status, live stream health,
 * moderation warnings, rate-limit notices, and neutral topic tags.
 */
export function StatusBadge({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: BadgeTone;
}) {
  const toneClasses: Record<BadgeTone, string> = {
    verified: "border-[var(--verified-border)] bg-[var(--verified-wash)] text-[var(--verified-foreground)]",
    success: "border-[var(--success-border)] bg-[var(--success-wash)] text-[var(--success)]",
    warning: "border-[var(--warning-border)] bg-[var(--warning-wash)] text-[var(--warning)]",
    error: "border-[var(--destructive-border)] bg-[var(--destructive-wash)] text-[var(--destructive)]",
    neutral: "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]",
  };

  return (
    <span
      className={`mf-tabular inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${toneClasses[tone]}`}
    >
      {tone === "verified" && <SealCheck size={12} weight="fill" aria-hidden="true" />}
      {tone === "success" && <CheckCircle size={12} weight="fill" aria-hidden="true" />}
      {tone === "warning" && <Clock size={12} weight="fill" aria-hidden="true" />}
      {tone === "error" && <Warning size={12} weight="fill" aria-hidden="true" />}
      <span>{label}</span>
    </span>
  );
}
