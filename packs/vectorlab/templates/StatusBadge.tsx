import type { ReactNode } from "react";

export type StatusTone = "neutral" | "amber" | "verified" | "info" | "warning" | "destructive";

export interface StatusBadgeProps {
  label: string;
  tone?: StatusTone;
  icon?: ReactNode;
  className?: string;
}

const TONE_CLASSES: Record<StatusTone, string> = {
  neutral:
    "border border-[var(--border)] bg-[var(--vl-surface-muted)] text-[var(--foreground)]",
  amber:
    "border border-[var(--vl-amber-border)] bg-[var(--vl-highlight)] text-[var(--vl-highlight-ink)]",
  verified:
    "border border-[var(--vl-verified-border)] bg-[var(--vl-verified-surface)] text-[var(--vl-verified-ink)]",
  info:
    "border border-[var(--vl-info-border)] bg-[var(--vl-info-surface)] text-[var(--vl-info-ink)]",
  warning:
    "border border-[var(--vl-warning-border)] bg-[var(--vl-warning-surface)] text-[var(--vl-warning-ink)]",
  destructive:
    "border border-[var(--vl-destructive-border)] bg-[var(--vl-destructive-surface)] text-[var(--vl-destructive-ink)]",
};

/**
 * Vectorlab semantic status badge. Diamond amber tone always binds to dark ink
 * (--vl-highlight-ink) to guarantee >= 8.3:1 WCAG AAA legibility.
 */
export function StatusBadge({
  label,
  tone = "neutral",
  icon,
  className = "",
}: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold tracking-wide ${TONE_CLASSES[tone]} ${className}`.trim()}
    >
      {icon}
      <span>{label}</span>
    </span>
  );
}
