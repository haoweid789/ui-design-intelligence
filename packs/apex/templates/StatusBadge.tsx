import { CheckCircle, Lightning, Pulse, Warning } from "@phosphor-icons/react";

export type StatusTone = "nominal" | "armed" | "hold" | "abort" | "standby";

export interface StatusBadgeProps {
  tone: StatusTone;
  label: string;
  pulse?: boolean;
}

/**
 * Razor-sharp 0px aerospace operational status badge with icon, text, and optional pauseable telemetry beacon.
 */
export function StatusBadge({ tone, label, pulse = false }: StatusBadgeProps) {
  if (tone === "nominal") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--ax-success-border)] bg-[var(--ax-success-wash)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.10em] text-[var(--success)]">
        {pulse ? (
          <span
            className="ax-beacon inline-block h-1.5 w-1.5 shrink-0 bg-[var(--success)]"
            aria-hidden="true"
          />
        ) : (
          <CheckCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
        )}
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "armed") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--ax-cyan-border)] bg-[var(--ax-cyan-wash)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.10em] text-[var(--ax-cyan)]">
        <Lightning className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "hold") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--ax-warning-border)] bg-[var(--ax-warning-wash)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.10em] text-[var(--warning)]">
        <Warning className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "abort") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--ax-crimson-border)] bg-[var(--ax-crimson-wash)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.10em] text-[var(--ax-crimson-text)]">
        {pulse ? (
          <span
            className="ax-beacon inline-block h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
            aria-hidden="true"
          />
        ) : (
          <Warning className="h-3 w-3 shrink-0" aria-hidden="true" />
        )}
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--muted)] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.10em] text-[var(--muted-foreground)]">
      <Pulse className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export interface TelemetryMetricCellProps {
  label: string;
  value: string;
  unit?: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  calibrationPct?: number;
  highlight?: boolean;
}

/**
 * Hairline-divided aerospace KPI cell with condensed display readout, tabular delta, and calibrated fill bar.
 */
export function TelemetryMetricCell({
  label,
  value,
  unit,
  delta,
  deltaTone = "neutral",
  calibrationPct,
  highlight = false,
}: TelemetryMetricCellProps) {
  const deltaClass =
    deltaTone === "positive"
      ? "border-[var(--ax-success-border)] bg-[var(--ax-success-wash)] text-[var(--success)]"
      : deltaTone === "negative"
        ? "border-[var(--ax-crimson-border)] bg-[var(--ax-crimson-wash)] text-[var(--ax-crimson-text)]"
        : "border-[var(--border)] bg-[var(--muted)] text-[var(--muted-foreground)]";

  const clampedPct =
    typeof calibrationPct === "number" ? Math.max(0, Math.min(100, calibrationPct)) : null;

  return (
    <div
      className={`ax-module p-5 ${
        highlight ? "border-[var(--ax-crimson-border)]" : "border-[var(--border)]"
      }`}
    >
      <div className="ax-eyebrow flex items-center justify-between gap-2">
        <span>{label}</span>
        {delta && (
          <span
            className={`border px-1.5 py-0.5 font-mono text-[10px] font-medium tabular-nums ${deltaClass}`}
          >
            {delta}
          </span>
        )}
      </div>

      <div className="ax-counter-roll mt-3 flex items-baseline gap-1.5">
        <span className="ax-display text-4xl tracking-[0.03em] text-[var(--foreground)] tabular-nums">
          {value}
        </span>
        {unit && (
          <span className="font-mono text-xs uppercase tracking-[0.10em] text-[var(--muted-foreground)]">
            {unit}
          </span>
        )}
      </div>

      {clampedPct !== null && (
        <div
          className="mt-4 h-[3px] w-full bg-[var(--muted)]"
          role="progressbar"
          aria-label={`${label} calibration`}
          aria-valuenow={clampedPct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={`ax-spec-bar-fill h-full ${
              highlight ? "bg-[var(--accent)]" : "bg-[var(--highlight)]"
            }`}
            style={{ width: `${clampedPct}%` }}
          />
        </div>
      )}
    </div>
  );
}
