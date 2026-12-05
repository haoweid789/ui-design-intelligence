import type { CSSProperties } from "react";

export type OperationalSeverity =
  | "sev1"
  | "sev2"
  | "sev3"
  | "nominal"
  | "degraded"
  | "offline";

export interface StatusBadgeProps {
  severity: OperationalSeverity;
  label?: string;
  pulse?: boolean;
  className?: string;
}

interface SeveritySpec {
  defaultLabel: string;
  dotColor: string;
  textColor: string;
  bgColor: string;
  borderColor: string;
  defaultPulse: boolean;
}

const SEVERITY_MAP: Record<OperationalSeverity, SeveritySpec> = {
  sev1: {
    defaultLabel: "SEV-1",
    dotColor: "var(--mr-crimson)",
    textColor: "var(--mr-crimson)",
    bgColor: "var(--mr-crimson-wash)",
    borderColor: "var(--mr-crimson-border)",
    defaultPulse: true,
  },
  sev2: {
    defaultLabel: "SEV-2",
    dotColor: "var(--mr-amber)",
    textColor: "var(--mr-amber)",
    bgColor: "var(--mr-amber-wash)",
    borderColor: "var(--mr-amber-border)",
    defaultPulse: true,
  },
  sev3: {
    defaultLabel: "SEV-3",
    dotColor: "var(--mr-ice)",
    textColor: "var(--mr-ice)",
    bgColor: "var(--mr-ice-wash)",
    borderColor: "var(--mr-ice-border)",
    defaultPulse: false,
  },
  nominal: {
    defaultLabel: "NOMINAL",
    dotColor: "var(--mr-emerald)",
    textColor: "var(--mr-emerald)",
    bgColor: "var(--mr-emerald-wash)",
    borderColor: "var(--mr-emerald-border)",
    defaultPulse: false,
  },
  degraded: {
    defaultLabel: "DEGRADED",
    dotColor: "var(--mr-amber)",
    textColor: "var(--mr-amber)",
    bgColor: "var(--mr-amber-wash)",
    borderColor: "var(--mr-amber-border)",
    defaultPulse: true,
  },
  offline: {
    defaultLabel: "OFFLINE",
    dotColor: "var(--muted-foreground)",
    textColor: "var(--muted-foreground)",
    bgColor: "var(--muted)",
    borderColor: "var(--border)",
    defaultPulse: false,
  },
};

/**
 * Tactical 2px-beveled Meridian severity badge pairing explicit uppercase text
 * with a calibrated status beacon dot and optional .mr-beacon-blink animation.
 */
export function StatusBadge({
  severity,
  label,
  pulse,
  className = "",
}: StatusBadgeProps) {
  const spec = SEVERITY_MAP[severity];
  const shouldPulse = pulse ?? spec.defaultPulse;

  const badgeStyle: CSSProperties = {
    color: spec.textColor,
    backgroundColor: spec.bgColor,
    borderColor: spec.borderColor,
  };

  return (
    <span
      style={badgeStyle}
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] leading-none whitespace-nowrap ${className}`}
    >
      <span
        aria-hidden="true"
        style={{ backgroundColor: spec.dotColor }}
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${shouldPulse ? "mr-beacon-blink" : ""}`}
      />
      <span>{label ?? spec.defaultLabel}</span>
    </span>
  );
}
