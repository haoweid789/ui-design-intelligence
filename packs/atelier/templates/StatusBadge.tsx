import {
  CheckCircle,
  Sparkle,
  TrendDown,
  TrendUp,
  Warning,
} from "@phosphor-icons/react";

export type AtelierBadgeTone = "available" | "edition" | "waitlist" | "sold-out" | "archive";

/**
 * Razor-sharp 0px editorial status stamp bound strictly to semantic Atelier tokens.
 */
export function StatusBadge({
  tone,
  label,
}: {
  tone: AtelierBadgeTone;
  label: string;
}) {
  if (tone === "available") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-none border border-[var(--success-border)] bg-[var(--success-wash)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--success)]">
        <CheckCircle className="h-3 w-3" weight="regular" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "edition") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-none border border-[var(--border)] bg-[var(--accent-wash)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--at-highlight-ink)]">
        <Sparkle className="h-3 w-3" weight="regular" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "waitlist") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-none border border-[var(--warning-border)] bg-[var(--warning-wash)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--warning)]">
        <Warning className="h-3 w-3" weight="regular" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "sold-out") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-none border border-[var(--destructive-border)] bg-[var(--destructive-wash)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--destructive)]">
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-none border border-[var(--border)] bg-[var(--background)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--muted-foreground)]">
      {label}
    </span>
  );
}

export interface MetricCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  featured?: boolean;
  subtext?: string;
}

/**
 * Architectural 0px KPI plinth for private clienteling and seasonal allocation dashboards.
 */
export function MetricCard({
  label,
  value,
  delta,
  deltaTone = "neutral",
  featured = false,
  subtext,
}: MetricCardProps) {
  const deltaClass =
    deltaTone === "positive"
      ? "text-[var(--success)]"
      : deltaTone === "negative"
        ? "text-[var(--destructive)]"
        : "text-[var(--muted-foreground)]";

  return (
    <div
      className={
        featured
          ? "rounded-none bg-[var(--primary)] p-6 text-[var(--primary-foreground)]"
          : "rounded-none border border-[var(--border)] bg-[var(--at-packshot)] p-6 text-[var(--foreground)]"
      }
    >
      <div
        className={`text-[10px] font-medium uppercase tracking-[0.14em] ${
          featured ? "opacity-75" : "text-[var(--muted-foreground)]"
        }`}
      >
        {label}
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-3">
        <span className="font-mono text-2xl font-normal tracking-tight at-tabular">
          {value}
        </span>

        {delta && (
          <span
            className={`inline-flex items-center gap-1 font-mono text-[11px] at-tabular ${
              featured ? "opacity-90" : deltaClass
            }`}
          >
            {deltaTone === "positive" && (
              <TrendUp className="h-3 w-3" weight="light" aria-hidden="true" />
            )}
            {deltaTone === "negative" && (
              <TrendDown className="h-3 w-3" weight="light" aria-hidden="true" />
            )}
            <span>{delta}</span>
          </span>
        )}
      </div>

      {subtext && (
        <p
          className={`mt-2 text-xs ${
            featured ? "opacity-75" : "text-[var(--muted-foreground)]"
          }`}
        >
          {subtext}
        </p>
      )}
    </div>
  );
}
