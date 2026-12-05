import type { ReactNode } from "react";

export type StatusTone = "mint" | "violet" | "sky" | "amber" | "coral" | "neutral";

export interface StatusBadgeProps {
  children: ReactNode;
  tone?: StatusTone;
  size?: "sm" | "md";
  dot?: boolean;
  spring?: boolean;
  className?: string;
}

const TONE_CLASSES: Record<StatusTone, { container: string; dot: string }> = {
  mint: {
    container:
      "border-[var(--sp-mint-border)] bg-[var(--sp-mint-wash)] text-[var(--sp-mint-text)]",
    dot: "bg-[var(--sp-mint)]",
  },
  violet: {
    container:
      "border-[var(--sp-violet-border)] bg-[var(--sp-violet-wash)] text-[var(--sp-violet-text)]",
    dot: "bg-[var(--sp-violet)]",
  },
  sky: {
    container:
      "border-[var(--sp-sky-border)] bg-[var(--sp-sky-wash)] text-[var(--sp-sky)]",
    dot: "bg-[var(--sp-sky)]",
  },
  amber: {
    container:
      "border-[var(--sp-amber-border)] bg-[var(--sp-amber-wash)] text-[var(--sp-amber)]",
    dot: "bg-[var(--sp-amber)]",
  },
  coral: {
    container:
      "border-[var(--sp-coral-border)] bg-[var(--sp-coral-wash)] text-[var(--destructive)]",
    dot: "bg-[var(--destructive)]",
  },
  neutral: {
    container:
      "border-[var(--border)] bg-[var(--muted)] text-[var(--muted-foreground)]",
    dot: "bg-[var(--muted-foreground)]",
  },
};

export function StatusBadge({
  children,
  tone = "neutral",
  size = "md",
  dot = false,
  spring = false,
  className = "",
}: StatusBadgeProps) {
  const palette = TONE_CLASSES[tone];
  const sizeClass =
    size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs";

  return (
    <span
      className={`sp-mono inline-flex items-center gap-1.5 rounded-full border font-medium leading-none ${palette.container} ${sizeClass} ${
        spring ? "sp-pill-snap" : ""
      } ${className}`.trim()}
    >
      {dot ? (
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${palette.dot}`}
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}
