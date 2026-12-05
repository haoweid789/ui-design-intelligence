"use client";

import type { CSSProperties } from "react";

export type DriveMapMode = "road" | "sport" | "track";

export interface PowertrainMapSpec {
  id: DriveMapMode;
  label: string;
  rpmPeak: number;
  hp: number;
  torqueNm: number;
  sprintSec: number;
  topKmh: number;
}

export interface PowertrainTelemetryPanelProps {
  maps: PowertrainMapSpec[];
  activeMap: DriveMapMode;
  onSelectMap: (id: DriveMapMode) => void;
  speedUnit?: "km/h" | "mph";
  showTriTelemetry?: boolean;
}

/**
 * Precision 2px SVG semicircular tachometer & powertrain telemetry module
 * with Road/Sport/Track map toggles and zero-collision digital readouts.
 */
export function PowertrainTelemetryPanel({
  maps,
  activeMap,
  onSelectMap,
  speedUnit = "km/h",
  showTriTelemetry = true,
}: PowertrainTelemetryPanelProps) {
  const spec = maps.find((m) => m.id === activeMap) ?? maps[0];
  if (!spec) return null;

  const arcLen = 251;
  const pct = Math.min(1, spec.rpmPeak / 9000);
  const dashOffset = Math.round(arcLen * (1 - pct));
  const topSpeed =
    speedUnit === "km/h"
      ? `${spec.topKmh} km/h`
      : `${Math.round(spec.topKmh * 0.621371)} mph`;

  return (
    <section className="tr-panel p-5" aria-label="Powertrain tachometer telemetry">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div>
          <span className="tr-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
            Twin-Turbo Flat-Six · Telemetry
          </span>
          {showTriTelemetry && (
            <div className="tr-tri-pinstripe tr-pinstripe-draw mt-1.5" aria-hidden="true">
              <span className="bg-[var(--tr-ice)]" />
              <span className="bg-[var(--primary)]" />
              <span className="bg-[var(--highlight)]" />
            </div>
          )}
        </div>

        <div className="flex items-center gap-1" role="tablist" aria-label="Engine drive map">
          {maps.map((m) => {
            const selected = m.id === spec.id;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onSelectMap(m.id)}
                className={`rounded-[2px] border px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors ${
                  selected
                    ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "border-[var(--border)] bg-[var(--tr-panel-inset)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-col items-center">
        <svg
          viewBox="0 0 260 154"
          role="img"
          aria-label={`${spec.label} mode tachometer at ${spec.rpmPeak.toLocaleString("en-US")} RPM`}
          className="w-full max-w-[260px]"
        >
          <path
            d="M 30 132 A 100 100 0 0 1 230 132"
            fill="none"
            stroke="var(--border)"
            strokeWidth="12"
          />
          <path
            d="M 206 66 A 100 100 0 0 1 230 132"
            fill="none"
            stroke="var(--highlight)"
            strokeWidth="12"
            opacity="0.32"
          />
          <path
            key={spec.id}
            d="M 30 132 A 100 100 0 0 1 230 132"
            fill="none"
            stroke={spec.id === "track" ? "var(--highlight)" : "var(--primary)"}
            strokeWidth="12"
            strokeDasharray={arcLen}
            style={{ "--tr-tach-offset": dashOffset } as CSSProperties}
            className="tr-tach-sweep"
          />
          <rect
            x="68"
            y="84"
            width="124"
            height="46"
            rx="2"
            fill="var(--tr-panel-inset)"
            stroke="var(--border)"
          />
          <text
            x="130"
            y="106"
            textAnchor="middle"
            fill="var(--foreground)"
            fontSize="19"
            fontFamily="monospace"
            fontWeight="700"
          >
            {spec.rpmPeak.toLocaleString("en-US")}
          </text>
          <text
            x="130"
            y="122"
            textAnchor="middle"
            fill="var(--muted-foreground)"
            fontSize="9"
            fontFamily="monospace"
          >
            PEAK RPM LIMIT
          </text>
        </svg>

        <div className="tr-mono mt-3 grid w-full grid-cols-2 gap-2 border-t border-[var(--border)] pt-3 text-[12px] sm:grid-cols-4">
          <div className="rounded-[2px] border border-[var(--border)] bg-[var(--tr-panel-inset)] p-2.5">
            <div className="text-[10px] text-[var(--muted-foreground)]">OUTPUT</div>
            <strong className="text-[15px] text-[var(--foreground)]">{spec.hp} HP</strong>
          </div>
          <div className="rounded-[2px] border border-[var(--border)] bg-[var(--tr-panel-inset)] p-2.5">
            <div className="text-[10px] text-[var(--muted-foreground)]">TORQUE</div>
            <strong className="text-[15px] text-[var(--foreground)]">{spec.torqueNm} Nm</strong>
          </div>
          <div className="rounded-[2px] border border-[var(--border)] bg-[var(--tr-panel-inset)] p-2.5">
            <div className="text-[10px] text-[var(--muted-foreground)]">0–100</div>
            <strong className="text-[15px] text-[var(--foreground)]">{spec.sprintSec.toFixed(1)} s</strong>
          </div>
          <div className="rounded-[2px] border border-[var(--border)] bg-[var(--tr-panel-inset)] p-2.5">
            <div className="text-[10px] text-[var(--muted-foreground)]">VMAX</div>
            <strong className="text-[15px] text-[var(--foreground)]">{topSpeed}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
