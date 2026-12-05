import { CheckCircle, Clock, ShieldCheck, Warning } from "@phosphor-icons/react";

export type HorizonBadgeTone = "verified" | "tier" | "advisory" | "critical" | "neutral";

export interface StatusBadgeProps {
  tone: HorizonBadgeTone;
  label: string;
}

/**
 * Semantic Horizon status indicator for firmware channels, GNSS calibration,
 * product tiers, and hardware availability.
 */
export function StatusBadge({ tone, label }: StatusBadgeProps) {
  if (tone === "verified") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--hz-success-wash)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--success)]">
        <CheckCircle size={12} weight="bold" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (tone === "tier") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--hz-tier-wash)] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--hz-tier)]">
        <ShieldCheck size={12} weight="bold" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (tone === "advisory") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--hz-warning-wash)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--warning)]">
        <Clock size={12} weight="bold" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (tone === "critical") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--hz-destructive-wash)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--destructive)]">
        <Warning size={12} weight="bold" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full bg-[var(--muted)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--muted-foreground)]">
      {label}
    </span>
  );
}

export interface OpticalMetricTileProps {
  label: string;
  value: string;
  unit?: string;
  caption?: string;
}

export function OpticalMetricTile({
  label,
  value,
  unit,
  caption,
}: OpticalMetricTileProps) {
  return (
    <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
        {label}
      </div>
      <div className="mt-1.5 flex items-baseline gap-1.5">
        <span className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--foreground)] hz-tabular">
          {value}
        </span>
        {unit && (
          <span className="font-mono text-xs text-[var(--muted-foreground)]">{unit}</span>
        )}
      </div>
      {caption && (
        <p className="mt-1 text-xs text-[var(--muted-foreground)]">{caption}</p>
      )}
    </div>
  );
}
