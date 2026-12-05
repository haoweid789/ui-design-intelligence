"use client";

import { useEffect, useRef, useState } from "react";
import { Timer } from "@phosphor-icons/react";

export type TrackEpoch = "berlinetta" | "corsa" | "hybrid";

interface LapTrace {
  label: string;
  lapTime: string;
  peakKmh: number;
  maxRpm: number;
  sectorsKmh: readonly [number, number, number, number];
}

const LAP_TRACES: Record<TrackEpoch, LapTrace> = {
  berlinetta: {
    label: "1964 Berlinetta",
    lapTime: "2:08.412",
    peakKmh: 282,
    maxRpm: 8000,
    sectorsKmh: [164, 218, 192, 282],
  },
  corsa: {
    label: "1987 Corsa V8",
    lapTime: "1:51.904",
    peakKmh: 324,
    maxRpm: 7800,
    sectorsKmh: [198, 258, 232, 324],
  },
  hybrid: {
    label: "2026 Hybrid LMH",
    lapTime: "1:36.218",
    peakKmh: 368,
    maxRpm: 9200,
    sectorsKmh: [236, 304, 278, 368],
  },
};

export interface TrackTelemetryCardProps {
  units?: "metric" | "imperial";
  initialEpoch?: TrackEpoch;
}

/**
 * Precision chiaroscuro SVG lap telemetry card with specular hairline frame,
 * opaque 0px sector readout pills, and IntersectionObserver offscreen pause.
 */
export function TrackTelemetryCard({
  units = "metric",
  initialEpoch = "hybrid",
}: TrackTelemetryCardProps) {
  const [epoch, setEpoch] = useState<TrackEpoch>(initialEpoch);
  const [offscreen, setOffscreen] = useState(false);
  const hostRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => setOffscreen(!entries[0]?.isIntersecting),
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const trace = LAP_TRACES[epoch];
  const speedFactor = units === "metric" ? 1 : 0.621371;
  const speedUnit = units === "metric" ? "km/h" : "mph";
  const sectors = ["S1 Apex", "S2 Chicane", "S3 Ascent", "Main Straight"];

  const w = 540;
  const h = 224;
  const padL = 56;
  const padR = 32;
  const padT = 32;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const maxKmh = 400;

  const pts = trace.sectorsKmh.map((v, i) => ({
    x: padL + (i / 3) * plotW,
    y: padT + plotH - (v / maxKmh) * plotH,
    v,
  }));
  const benchPts = LAP_TRACES.berlinetta.sectorsKmh.map((v, i) => ({
    x: padL + (i / 3) * plotW,
    y: padT + plotH - (v / maxKmh) * plotH,
  }));

  const pathD = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const benchD = benchPts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const peakDisplay = Math.round(trace.peakKmh * speedFactor).toLocaleString("en-US");
  const lastPt = pts[pts.length - 1];

  return (
    <section
      ref={hostRef}
      data-offscreen={offscreen ? "true" : "false"}
      aria-label="Circuito Valenti lap telemetry"
      className="sd-plinth rounded-none border border-[var(--border)] bg-[var(--surface)] p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div className="flex items-center gap-2.5">
          <Timer className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
          <h3 className="font-display text-2xl font-normal text-[var(--foreground)]">
            Circuito Valenti Sector Telemetry
          </h3>
        </div>
        <div role="tablist" aria-label="Era telemetry trace" className="flex flex-wrap gap-1">
          {(Object.keys(LAP_TRACES) as TrackEpoch[]).map((key) => {
            const active = key === epoch;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setEpoch(key)}
                className={
                  active
                    ? "rounded-none bg-[var(--primary)] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--primary-foreground)]"
                    : "rounded-none border border-[var(--border)] bg-transparent px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }
              >
                {LAP_TRACES[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 border-b border-[var(--border)] pb-4">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
            Official Lap
          </div>
          <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-[var(--primary)]">
            {trace.lapTime}
          </div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
            Trap Speed
          </div>
          <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-[var(--foreground)]">
            {peakDisplay} <span className="text-xs text-[var(--muted-foreground)]">{speedUnit}</span>
          </div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
            Peak Engine
          </div>
          <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-[var(--foreground)]">
            {trace.maxRpm.toLocaleString("en-US")} <span className="text-xs text-[var(--muted-foreground)]">RPM</span>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          role="img"
          aria-label={`${trace.label} lap telemetry recording ${trace.lapTime} and ${peakDisplay} ${speedUnit} peak velocity`}
          className="h-auto w-full"
        >
          {[100, 200, 300, 400].map((tick) => {
            const y = padT + plotH - (tick / maxKmh) * plotH;
            const val = Math.round(tick * speedFactor).toLocaleString("en-US");
            return (
              <g key={tick}>
                <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="var(--chart-grid)" strokeWidth="1" />
                <text
                  x={padL - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  fill="var(--chart-axis)"
                  fontFamily="var(--font-mono)"
                  fontSize="10"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {pts.map((pt, i) => (
            <text
              key={sectors[i]}
              x={pt.x}
              y={h - 10}
              textAnchor={i === 3 ? "end" : "middle"}
              fill="var(--chart-axis)"
              fontFamily="var(--font-mono)"
              fontSize="10"
            >
              {sectors[i]}
            </text>
          ))}

          <path d={benchD} fill="none" stroke="var(--chart-3)" strokeWidth="1.5" strokeDasharray="5 3" />
          <path d={pathD} fill="none" stroke="var(--chart-1)" strokeWidth="2.25" />

          {pts.map((pt, idx) => (
            <rect key={idx} x={pt.x - 3} y={pt.y - 3} width="6" height="6" fill="var(--chart-1)" />
          ))}

          <g transform={`translate(${Math.min(lastPt.x - 118, w - padR - 120)}, ${Math.max(padT + 2, lastPt.y - 28)})`}>
            <rect
              x="0"
              y="0"
              width="118"
              height="22"
              rx="0"
              fill="var(--sd-plinth-raised)"
              stroke="var(--sd-crimson-border)"
              strokeWidth="1"
            />
            <text
              x="59"
              y="14.5"
              textAnchor="middle"
              fill="var(--foreground)"
              fontFamily="var(--font-mono)"
              fontSize="10"
              fontWeight="600"
            >
              {peakDisplay} {speedUnit}
            </text>
          </g>
        </svg>
      </div>
    </section>
  );
}
