import type { CSSProperties } from "react";

export type InferenceStatus =
  | "active"
  | "scaling"
  | "thermal"
  | "draining"
  | "fault"
  | "idle";

export interface StatusBadgeProps {
  state: InferenceStatus;
  label?: string;
  pulse?: boolean;
  className?: string;
}

interface StatusSpec {
  defaultLabel: string;
  dotColor: string;
  textColor: string;
  bgColor: string;
  borderColor: string;
  defaultPulse: boolean;
}

const STATUS_MAP: Record<InferenceStatus, StatusSpec> = {
  active: {
    defaultLabel: "ACTIVE",
    dotColor: "var(--zp-emerald)",
    textColor: "var(--zp-emerald)",
    bgColor: "var(--zp-emerald-wash)",
    borderColor: "var(--zp-emerald-border)",
    defaultPulse: true,
  },
  scaling: {
    defaultLabel: "SCALING",
    dotColor: "var(--zp-violet)",
    textColor: "var(--zp-violet)",
    bgColor: "var(--zp-violet-wash)",
    borderColor: "var(--zp-violet-border)",
    defaultPulse: true,
  },
  thermal: {
    defaultLabel: "THERMAL",
    dotColor: "var(--zp-amber)",
    textColor: "var(--zp-amber)",
    bgColor: "var(--zp-amber-wash)",
    borderColor: "var(--zp-amber-border)",
    defaultPulse: true,
  },
  draining: {
    defaultLabel: "DRAINING",
    dotColor: "var(--zp-orange)",
    textColor: "var(--zp-orange)",
    bgColor: "var(--zp-orange-wash)",
    borderColor: "var(--zp-orange-border)",
    defaultPulse: false,
  },
  fault: {
    defaultLabel: "FAULT",
    dotColor: "var(--zp-coral)",
    textColor: "var(--zp-coral)",
    bgColor: "var(--zp-coral-wash)",
    borderColor: "var(--zp-coral-border)",
    defaultPulse: true,
  },
  idle: {
    defaultLabel: "IDLE",
    dotColor: "var(--muted-foreground)",
    textColor: "var(--muted-foreground)",
    bgColor: "var(--muted)",
    borderColor: "var(--border)",
    defaultPulse: false,
  },
};

/**
 * Razor 2px Zephyr telemetry status badge pairing explicit uppercase state
 * copy with an orthogonal indicator beacon and optional .zp-beacon-pulse motion.
 */
export function StatusBadge({
  state,
  label,
  pulse,
  className = "",
}: StatusBadgeProps) {
  const spec = STATUS_MAP[state];
  const shouldPulse = pulse ?? spec.defaultPulse;

  const badgeStyle: CSSProperties = {
    color: spec.textColor,
    backgroundColor: spec.bgColor,
    borderColor: spec.borderColor,
  };

  return (
    <span
      style={badgeStyle}
      className={`inline-flex items-center gap-1.5 rounded-[var(--radius-badge)] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] leading-none whitespace-nowrap ${className}`}
    >
      <span
        aria-hidden="true"
        style={{ backgroundColor: spec.dotColor }}
        className={`h-1.5 w-1.5 shrink-0 rounded-none ${shouldPulse ? "zp-beacon-pulse" : ""}`}
      />
      <span>{label ?? spec.defaultLabel}</span>
    </span>
  );
}
