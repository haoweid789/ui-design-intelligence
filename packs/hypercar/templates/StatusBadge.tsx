import { CheckCircle, Clock, SealCheck, Warning } from "@phosphor-icons/react";

export type ProvenanceTone = "delivered" | "allocated" | "autoclave" | "alert" | "neutral";

export function StatusBadge({
  tone,
  label,
}: {
  tone: ProvenanceTone;
  label: string;
}) {
  if (tone === "delivered") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-none border border-[var(--hc-ok)]/40 bg-[var(--hc-ok-wash)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--hc-ok)]">
        <CheckCircle className="h-3 w-3" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (tone === "allocated") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-none border border-[var(--hc-gold-border)] bg-[var(--hc-gold-wash)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">
        <SealCheck className="h-3 w-3" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (tone === "autoclave") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-none border border-[var(--hc-warn)]/40 bg-[var(--hc-warn-wash)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--hc-warn)]">
        <Clock className="h-3 w-3" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (tone === "alert") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-none border border-[var(--destructive)]/40 bg-[var(--hc-danger-wash)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--destructive)]">
        <Warning className="h-3 w-3" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-none border border-[var(--border)] bg-[var(--muted)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
      {label}
    </span>
  );
}

export function PlinthMetric({
  label,
  value,
  subtext,
  accent = false,
}: {
  label: string;
  value: string;
  subtext?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={
        accent
          ? "hc-plinth rounded-none border border-[var(--hc-gold-border)] bg-[var(--surface)] p-5"
          : "hc-plinth rounded-none border border-[var(--border)] bg-[var(--surface)] p-5"
      }
    >
      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
        {label}
      </div>
      <div
        className={
          accent
            ? "mt-2 font-mono text-2xl font-semibold tabular-nums text-[var(--primary)]"
            : "mt-2 font-mono text-2xl font-semibold tabular-nums text-[var(--foreground)]"
        }
      >
        {value}
      </div>
      {subtext && (
        <div className="mt-1.5 font-sans text-xs text-[var(--muted-foreground)]">{subtext}</div>
      )}
    </div>
  );
}
