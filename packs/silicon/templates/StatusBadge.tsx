import { CheckCircle, Clock, Warning } from "@phosphor-icons/react";

export type SiliconBadgeTone = "verified" | "active" | "thermal" | "canary" | "neutral";

export interface StatusBadgeProps {
  tone: SiliconBadgeTone;
  label: string;
}

/**
 * Sharp 2px hardware telemetry status badge.
 * Uses kinetic lime fill with dark carbon foreground (8.6:1 AAA) for verified states.
 */
export function StatusBadge({ tone, label }: StatusBadgeProps) {
  if (tone === "verified") {
    return (
      <span className="inline-flex items-center gap-1 rounded-[var(--radius)] bg-[var(--primary)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--primary-foreground)]">
        <CheckCircle size={11} weight="bold" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "active") {
    return (
      <span className="inline-flex items-center gap-1 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--accent-wash)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--foreground)]">
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "thermal") {
    return (
      <span className="inline-flex items-center gap-1 rounded-[var(--radius)] bg-[var(--destructive-wash)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--destructive)]">
        <Warning size={11} weight="bold" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "canary") {
    return (
      <span className="inline-flex items-center gap-1 rounded-[var(--radius)] bg-[var(--warning-wash)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--warning)]">
        <Clock size={11} weight="bold" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
      {label}
    </span>
  );
}

export interface RackMetricTileProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  featured?: boolean;
  caption?: string;
}

export function RackMetricTile({
  label,
  value,
  delta,
  deltaTone = "positive",
  featured = false,
  caption,
}: RackMetricTileProps) {
  const deltaClass =
    deltaTone === "positive"
      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
      : deltaTone === "negative"
        ? "bg-[var(--destructive-wash)] text-[var(--destructive)]"
        : "bg-[var(--surface)] text-[var(--muted-foreground)]";

  return (
    <div
      className={`si-rack-panel relative p-5 ${
        featured ? "border-[var(--accent)]" : ""
      }`}
    >
      {featured && (
        <span
          aria-hidden="true"
          className="si-corner-square absolute right-0 top-0"
        />
      )}
      <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
        {label}
      </div>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <span className="font-display text-3xl font-bold uppercase tracking-tight tabular-nums text-[var(--foreground)]">
          {value}
        </span>
        {delta && (
          <span
            className={`rounded-[var(--radius)] px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${deltaClass}`}
          >
            {delta}
          </span>
        )}
      </div>
      {caption && (
        <div className="mt-1.5 font-mono text-[11px] text-[var(--muted-foreground)]">
          {caption}
        </div>
      )}
    </div>
  );
}
