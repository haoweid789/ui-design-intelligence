"use client";

import { useEffect, useRef, useState } from "react";
import { Wind } from "@phosphor-icons/react";

export type AeroMode = "vmax" | "corsa" | "track";

interface AeroProfile {
  label: string;
  cd: string;
  wingDeg: number;
  peakKgf: number;
  rearSplitPct: number;
  pointsKgf: readonly [number, number, number, number];
}

const AERO_PROFILES: Record<AeroMode, AeroProfile> = {
  vmax: {
    label: "Vmax Low-Drag",
    cd: "0.28",
    wingDeg: 4,
    peakKgf: 420,
    rearSplitPct: 54,
    pointsKgf: [48, 162, 310, 420],
  },
  corsa: {
    label: "Corsa Active",
    cd: "0.33",
    wingDeg: 14,
    peakKgf: 690,
    rearSplitPct: 58,
    pointsKgf: [76, 268, 520, 690],
  },
  track: {
    label: "Track Cathedral",
    cd: "0.39",
    wingDeg: 26,
    peakKgf: 940,
    rearSplitPct: 62,
    pointsKgf: [108, 392, 745, 940],
  },
};

export interface AeroDownforcePanelProps {
  units?: "metric" | "imperial";
  initialMode?: AeroMode;
  onModeChange?: (mode: AeroMode) => void;
}

/**
 * Precision wind-tunnel SVG telemetry workbench with specular hairline framing,
 * labeled coordinate grid, opaque 0px readout pills, and offscreen animation pause.
 */
export function AeroDownforcePanel({
  units = "metric",
  initialMode = "corsa",
  onModeChange,
}: AeroDownforcePanelProps) {
  const [mode, setMode] = useState<AeroMode>(initialMode);
  const [offscreen, setOffscreen] = useState(false);
  const hostRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        setOffscreen(!entries[0]?.isIntersecting);
      },
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const profile = AERO_PROFILES[mode];
  const forceFactor = units === "metric" ? 1 : 2.20462;
  const forceUnit = units === "metric" ? "kgf" : "lbf";
  const speedTicks = units === "metric" ? ["100", "200", "300", "400 km/h"] : ["62", "124", "186", "249 mph"];

  const width = 520;
  const height = 220;
  const padL = 56;
  const padR = 32;
  const padT = 30;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const maxVal = 1000;

  const coords = profile.pointsKgf.map((val, i) => {
    const x = padL + (i / 3) * plotW;
    const y = padT + plotH - (val / maxVal) * plotH;
    return { x, y, val };
  });

  const rearCoords = profile.pointsKgf.map((val, i) => {
    const rearVal = val * (profile.rearSplitPct / 100);
    const x = padL + (i / 3) * plotW;
    const y = padT + plotH - (rearVal / maxVal) * plotH;
    return { x, y };
  });

  const pathD = coords.map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(" ");
  const rearD = rearCoords.map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(" ");
  const peakDisplay = Math.round(profile.peakKgf * forceFactor).toLocaleString("en-US");
  const lastPt = coords[coords.length - 1];

  function handleSwitch(next: AeroMode) {
    setMode(next);
    onModeChange?.(next);
  }

  return (
    <section
      ref={hostRef}
      data-offscreen={offscreen ? "true" : "false"}
      aria-label="Aerodynamic downforce telemetry"
      className="hc-plinth rounded-none border border-[var(--border)] bg-[var(--surface)] p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div className="flex items-center gap-2.5">
          <Wind className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
          <h3 className="font-display text-lg font-medium uppercase tracking-[0.08em] text-[var(--foreground)]">
            Wind-Tunnel Downforce Curve
          </h3>
        </div>
        <div role="tablist" aria-label="Active aerodynamic regime" className="flex items-center gap-1">
          {(Object.keys(AERO_PROFILES) as AeroMode[]).map((key) => {
            const active = key === mode;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSwitch(key)}
                className={
                  active
                    ? "rounded-none bg-[var(--primary)] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--primary-foreground)]"
                    : "rounded-none border border-[var(--border)] bg-transparent px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
                }
              >
                {key}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 border-b border-[var(--border)] pb-4">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
            Peak Load
          </div>
          <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-[var(--foreground)]">
            {peakDisplay} <span className="text-xs text-[var(--muted-foreground)]">{forceUnit}</span>
          </div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
            Drag Index
          </div>
          <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-[var(--foreground)]">
            {profile.cd} <span className="text-xs text-[var(--muted-foreground)]">Cd</span>
          </div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
            Rear Wing Pitch
          </div>
          <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-[var(--primary)]">
            +{profile.wingDeg}&deg;
          </div>
        </div>
      </div>

      <div className="mt-4">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`${profile.label} downforce curve peaking at ${peakDisplay} ${forceUnit} with ${profile.cd} drag coefficient`}
          className="h-auto w-full"
        >
          {[0, 250, 500, 750, 1000].map((tick) => {
            const y = padT + plotH - (tick / maxVal) * plotH;
            const labelVal = Math.round(tick * forceFactor).toLocaleString("en-US");
            return (
              <g key={tick}>
                <line
                  x1={padL}
                  y1={y}
                  x2={width - padR}
                  y2={y}
                  stroke="var(--chart-grid)"
                  strokeWidth="1"
                />
                <text
                  x={padL - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  fill="var(--chart-axis)"
                  fontFamily="var(--font-mono)"
                  fontSize="10"
                >
                  {labelVal}
                </text>
              </g>
            );
          })}

          {coords.map((pt, i) => (
            <text
              key={speedTicks[i]}
              x={pt.x}
              y={height - 10}
              textAnchor={i === 3 ? "end" : "middle"}
              fill="var(--chart-axis)"
              fontFamily="var(--font-mono)"
              fontSize="10"
            >
              {speedTicks[i]}
            </text>
          ))}

          <path
            d={rearD}
            fill="none"
            stroke="var(--chart-3)"
            strokeWidth="1.5"
            strokeDasharray="5 3"
          />

          <path
            key={mode}
            d={pathD}
            fill="none"
            stroke="var(--chart-1)"
            strokeWidth="2.25"
            strokeDasharray="620"
            style={{
              animation: "hc-aero-curve-trace 680ms var(--hc-ease-cathedral) both",
            }}
          />

          {coords.map((pt, i) => (
            <rect
              key={i}
              x={pt.x - 3}
              y={pt.y - 3}
              width="6"
              height="6"
              fill="var(--chart-1)"
            />
          ))}

          <g transform={`translate(${Math.min(lastPt.x - 116, width - padR - 122)}, ${Math.max(padT + 2, lastPt.y - 30)})`}>
            <rect
              x="0"
              y="0"
              width="116"
              height="22"
              rx="0"
              fill="var(--hc-plinth-raised)"
              stroke="var(--hc-gold-border)"
              strokeWidth="1"
            />
            <text
              x="58"
              y="14.5"
              textAnchor="middle"
              fill="var(--foreground)"
              fontFamily="var(--font-mono)"
              fontSize="10"
              fontWeight="600"
            >
              {peakDisplay} {forceUnit}
            </text>
          </g>
        </svg>
      </div>
    </section>
  );
}
