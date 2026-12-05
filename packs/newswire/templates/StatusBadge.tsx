import { Broadcast, CheckCircle, Lightning, ShieldCheck, WarningCircle } from "@phosphor-icons/react";

export type WireStatusVariant = "live" | "breaking" | "developing" | "verified" | "analysis";

export interface StatusBadgeProps {
  variant: WireStatusVariant;
  label?: string;
  className?: string;
}

const DEFAULT_LABELS: Record<WireStatusVariant, string> = {
  live: "LIVE",
  breaking: "BREAKING",
  developing: "DEVELOPING",
  verified: "VERIFIED",
  analysis: "ANALYSIS",
};

const VARIANT_CLASSES: Record<WireStatusVariant, string> = {
  live: "bg-[var(--primary)] text-[var(--primary-foreground)] border-transparent",
  breaking: "bg-[var(--nw-live-wash)] text-[var(--primary)] border-[var(--nw-live-border)]",
  developing: "bg-[var(--accent)] text-[var(--accent-foreground)] border-transparent",
  verified: "bg-[var(--nw-success-wash)] text-[var(--nw-success)] border-[var(--border)]",
  analysis: "bg-[var(--surface)] text-[var(--foreground)] border-[var(--border)]",
};

/**
 * Editorial StatusBadge adhering to Newswire contrast rules:
 * LIVE crimson carries white/dark AA ink; DEVELOPING amber always pairs with dark ink.
 */
export function StatusBadge({ variant, label, className = "" }: StatusBadgeProps) {
  const text = label ?? DEFAULT_LABELS[variant];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-[var(--radius-xs)] border px-1.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider leading-none ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {variant === "live" && (
        <span className="nw-live-dot h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      )}
      {variant === "breaking" && <Lightning size={11} weight="fill" aria-hidden="true" />}
      {variant === "developing" && <WarningCircle size={11} weight="bold" aria-hidden="true" />}
      {variant === "verified" && <CheckCircle size={11} weight="bold" aria-hidden="true" />}
      {variant === "analysis" && <ShieldCheck size={11} weight="bold" aria-hidden="true" />}
      <span>{text}</span>
      {variant === "live" && <Broadcast size={10} weight="bold" className="sr-only" aria-hidden="true" />}
    </span>
  );
}
