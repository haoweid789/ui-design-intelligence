import { CheckCircle as CheckCircle2, Warning as AlertTriangle, Clock } from "@phosphor-icons/react";

export type BadgeTone = "proved" | "triaged" | "blast" | "syncing" | "neutral";

export function StatusBadge({
  tone,
  label,
}: {
  tone: BadgeTone;
  label: string;
}) {
  if (tone === "proved") {
    return (
      <span className="inline-flex items-center gap-1 rounded-[var(--radius)] bg-[var(--accent)] px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase text-[var(--accent-foreground)]">
        <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (tone === "triaged") {
    return (
      <span className="inline-flex items-center gap-1 rounded-[var(--radius)] bg-[var(--accent-wash)] px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase text-[var(--accent)]">
        <span>{label}</span>
      </span>
    );
  }
  if (tone === "blast") {
    return (
      <span className="inline-flex items-center gap-1 rounded-[var(--radius)] bg-[var(--destructive-wash)] px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase text-[var(--destructive)]">
        <AlertTriangle className="h-2.5 w-2.5" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (tone === "syncing") {
    return (
      <span className="inline-flex items-center gap-1 rounded-[var(--radius)] bg-[var(--warning-wash)] px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase text-[var(--warning)]">
        <Clock className="h-2.5 w-2.5" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-[var(--radius)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10px] uppercase text-[var(--muted-foreground)]">
      {label}
    </span>
  );
}

export function MetricCard({
  label,
  value,
  delta,
  deltaTone = "positive",
  featured = false,
  subtext,
}: {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  featured?: boolean;
  subtext?: string;
}) {
  const deltaClass =
    deltaTone === "positive"
      ? "bg-[var(--accent-wash)] text-[var(--accent)]"
      : deltaTone === "negative"
      ? "bg-[var(--destructive-wash)] text-[var(--destructive)]"
      : "bg-[var(--muted)] text-[var(--muted-foreground)]";

  return (
    <div
      className={
        featured
          ? "bg-[var(--surface)] corner-brackets-green border border-[var(--border)] p-5"
          : "bg-[var(--card)] dashed-box p-5"
      }
    >
      <div className="font-mono text-[10.5px] uppercase tracking-[0.10em] text-[var(--muted-foreground)]">
        {label}
      </div>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <span className="font-mono text-[28px] font-medium tabular-nums tracking-tight text-[var(--foreground)]">
          {value}
        </span>
        {delta && (
          <span className={`rounded-[var(--radius)] px-1.5 py-0.5 font-mono text-[11px] tabular-nums ${deltaClass}`}>
            {delta}
          </span>
        )}
      </div>
      {subtext && (
        <div className="mt-1.5 text-xs text-[var(--muted-foreground)]">{subtext}</div>
      )}
    </div>
  );
}
