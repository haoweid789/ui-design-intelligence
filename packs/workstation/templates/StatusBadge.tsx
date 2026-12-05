import type { ReactNode } from "react";

export type StatusTone = "neutral" | "signal" | "success" | "warning" | "destructive";

export interface StatusBadgeProps {
  label: string;
  tone?: StatusTone;
  pulse?: boolean;
  icon?: ReactNode;
  className?: string;
}

const TONE_CLASSES: Record<StatusTone, string> = {
  neutral: "border-[var(--border)] bg-[var(--secondary)] text-[var(--foreground)]",
  signal: "border-[var(--ws-signal-border)] bg-[var(--ws-signal-wash)] text-[var(--primary)]",
  success: "border-[var(--ws-success)]/30 bg-[var(--ws-success-wash)] text-[var(--ws-success)]",
  warning: "border-[var(--ws-warning)]/30 bg-[var(--ws-warning-wash)] text-[var(--ws-warning)]",
  destructive: "border-[var(--ws-destructive)]/30 bg-[var(--ws-destructive-wash)] text-[var(--ws-destructive)]",
};

const DOT_CLASSES: Record<StatusTone, string> = {
  neutral: "bg-[var(--muted-foreground)]",
  signal: "bg-[var(--primary)]",
  success: "bg-[var(--ws-success)]",
  warning: "bg-[var(--ws-warning)]",
  destructive: "bg-[var(--ws-destructive)]",
};

export function StatusBadge({
  label,
  tone = "neutral",
  pulse = false,
  icon,
  className = "",
}: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-[0.02em] whitespace-nowrap ${TONE_CLASSES[tone]} ${className}`.trim()}
    >
      {icon ? (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {icon}
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${DOT_CLASSES[tone]} ${pulse ? "ws-live-dot" : ""}`}
        />
      )}
      <span>{label}</span>
    </span>
  );
}
