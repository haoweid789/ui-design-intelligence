import { CheckCircle, Clock, FlagCheckered, SealCheck } from "@phosphor-icons/react";

export type PaddockTone = "certified" | "race" | "restoration" | "telemetry" | "neutral";

export function StatusBadge({
  tone,
  label,
}: {
  tone: PaddockTone;
  label: string;
}) {
  if (tone === "race") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-none border border-[var(--sd-crimson-border)] bg-[var(--sd-crimson-wash)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">
        <FlagCheckered className="h-3 w-3" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (tone === "certified") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-none border border-[var(--sd-ok)]/40 bg-[var(--sd-ok-wash)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--sd-ok)]">
        <CheckCircle className="h-3 w-3" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (tone === "restoration") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-none border border-[var(--sd-warn)]/40 bg-[var(--sd-warn-wash)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--sd-warn)]">
        <Clock className="h-3 w-3" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (tone === "telemetry") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-none border border-[var(--sd-info)]/40 bg-[var(--sd-info-wash)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--sd-info)]">
        <SealCheck className="h-3 w-3" aria-hidden="true" />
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

export function ChronometryCell({
  label,
  value,
  subtext,
  crimson = false,
}: {
  label: string;
  value: string;
  subtext?: string;
  crimson?: boolean;
}) {
  return (
    <div className="sd-plinth rounded-none border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
        {label}
      </div>
      <div
        className={
          crimson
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
