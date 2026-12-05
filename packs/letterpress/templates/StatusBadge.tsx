import { CheckCircle, Clock, Highlighter, Info, WarningCircle } from "@phosphor-icons/react";

export type LetterStatusTone = "published" | "highlighted" | "draft" | "archived" | "alert";

export interface StatusBadgeProps {
  tone?: LetterStatusTone;
  label: string;
  pulse?: boolean;
  className?: string;
}

const TONE_CLASSES: Record<LetterStatusTone, string> = {
  published:
    "rounded-[6px] border border-[var(--lp-verified-border)] bg-[var(--lp-verified-surface)] text-[var(--lp-verified-ink)]",
  highlighted:
    "rounded-none border border-[var(--lp-highlight-ink)]/15 bg-[var(--lp-highlight)] font-semibold text-[var(--lp-highlight-ink)]",
  draft:
    "rounded-[6px] border border-[var(--lp-warning-border)] bg-[var(--lp-warning-surface)] text-[var(--lp-warning-ink)]",
  archived:
    "rounded-[6px] border border-[var(--border)] bg-[var(--muted)] text-[var(--muted-foreground)]",
  alert:
    "rounded-[6px] border border-[var(--lp-destructive-border)] bg-[var(--lp-destructive-surface)] text-[var(--lp-destructive-ink)]",
};

function StatusIcon({ tone }: { tone: LetterStatusTone }) {
  if (tone === "published") {
    return <CheckCircle className="h-3.5 w-3.5 shrink-0 text-[var(--lp-verified)]" aria-hidden="true" />;
  }
  if (tone === "highlighted") {
    return <Highlighter className="h-3.5 w-3.5 shrink-0 text-[var(--lp-highlight-ink)]" aria-hidden="true" />;
  }
  if (tone === "draft") {
    return <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--warning)]" aria-hidden="true" />;
  }
  if (tone === "alert") {
    return <WarningCircle className="h-3.5 w-3.5 shrink-0 text-[var(--destructive)]" aria-hidden="true" />;
  }
  return <Info className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />;
}

/**
 * Semantic Letterpress editorial status badge including hard-edged yellow marker variant.
 */
export function StatusBadge({
  tone = "published",
  label,
  pulse = false,
  className = "",
}: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 font-mono text-[11px] leading-[1.4] tracking-[0.02em] ${TONE_CLASSES[tone]} ${className}`.trim()}
    >
      {pulse ? (
        <span
          className="lp-pulse-dot h-2 w-2 shrink-0 rounded-full bg-[var(--lp-verified)]"
          aria-hidden="true"
        />
      ) : (
        <StatusIcon tone={tone} />
      )}
      <span>{label}</span>
    </span>
  );
}
