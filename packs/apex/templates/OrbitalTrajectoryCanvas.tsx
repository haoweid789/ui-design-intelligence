"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowsClockwise, Pause, Play, RocketLaunch } from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface FlightStage {
  id: string;
  code: string;
  label: string;
  tPlusSec: number;
  altitudeKm: number;
  velocityKms: number;
  dynamicPressureKpa: number;
  progress: number;
}

export interface OrbitalTrajectoryCanvasProps {
  missionCode?: string;
  vehicleName?: string;
  units?: "metric" | "imperial";
  stages?: FlightStage[];
  onStageChange?: (stage: FlightStage) => void;
}

const DEFAULT_STAGES: FlightStage[] = [
  {
    id: "liftoff",
    code: "T+00:00",
    label: "LIFTOFF",
    tPlusSec: 0,
    altitudeKm: 0.1,
    velocityKms: 0.04,
    dynamicPressureKpa: 1.2,
    progress: 0.03,
  },
  {
    id: "maxq",
    code: "T+01:08",
    label: "MAX-Q",
    tPlusSec: 68,
    altitudeKm: 14.6,
    velocityKms: 0.56,
    dynamicPressureKpa: 34.8,
    progress: 0.28,
  },
  {
    id: "meco",
    code: "T+02:42",
    label: "MECO",
    tPlusSec: 162,
    altitudeKm: 72.4,
    velocityKms: 2.38,
    dynamicPressureKpa: 0.4,
    progress: 0.56,
  },
  {
    id: "orbit",
    code: "T+08:41",
    label: "LEO INSERT",
    tPlusSec: 521,
    altitudeKm: 540.2,
    velocityKms: 7.68,
    dynamicPressureKpa: 0.0,
    progress: 0.84,
  },
  {
    id: "landing",
    code: "T+09:12",
    label: "BOOSTER RTLS",
    tPlusSec: 552,
    altitudeKm: 0.0,
    velocityKms: 0.0,
    dynamicPressureKpa: 0.9,
    progress: 0.98,
  },
];

function evalCubic(
  t: number,
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
): [number, number] {
  const u = 1 - t;
  const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
  const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
  return [x, y];
}

const P0: [number, number] = [36, 196];
const P1: [number, number] = [132, 168];
const P2: [number, number] = [276, 36];
const P3: [number, number] = [564, 48];

/**
 * Dual-mode orbital trajectory SVG + Canvas telemetry plot with offscreen IntersectionObserver
 * pause, visibilitychange suspension, reduced-motion static fallback, keyboard stage scrubbing,
 * and sr-only numerical table parity.
 */
export function OrbitalTrajectoryCanvas({
  missionCode = "MISSION NST-14 · PAD 39B",
  vehicleName = "KESTREL HEAVY",
  units = "metric",
  stages = DEFAULT_STAGES,
  onStageChange,
}: OrbitalTrajectoryCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [activeIdx, setActiveIdx] = useState(3);
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const [markerProgress, setMarkerProgress] = useState(stages[3]?.progress ?? 0.84);

  const activeStage = stages[activeIdx] ?? stages[0];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setOffscreen(!entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !playing || offscreen) return;

    let rafId = 0;
    let lastTs = performance.now();
    let hidden = document.visibilityState === "hidden";

    const onVisibility = () => {
      hidden = document.visibilityState === "hidden";
      lastTs = performance.now();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const tick = (now: number) => {
      if (!hidden) {
        const dt = Math.min(64, now - lastTs) / 1000;
        lastTs = now;
        setMarkerProgress((prev) => {
          const next = prev + dt * 0.065;
          return next > 0.98 ? 0.03 : next;
        });
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [playing, reducedMotion, offscreen]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = getComputedStyle(canvas);
    const gridColor = styles.getPropertyValue("--chart-grid").trim() || "rgba(247, 248, 250, 0.10)";
    const accentColor = styles.getPropertyValue("--chart-1").trim() || "rgba(225, 29, 46, 0.85)";

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(w, y + 0.5);
      ctx.stroke();
    }

    const sweepX = Math.round(markerProgress * w);
    ctx.strokeStyle = accentColor;
    ctx.globalAlpha = 0.24;
    ctx.beginPath();
    ctx.moveTo(sweepX + 0.5, 0);
    ctx.lineTo(sweepX + 0.5, h);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }, [markerProgress, activeIdx]);

  const selectStage = (idx: number) => {
    const nextIdx = (idx + stages.length) % stages.length;
    setActiveIdx(nextIdx);
    setPlaying(false);
    const stage = stages[nextIdx];
    if (stage) {
      setMarkerProgress(stage.progress);
      onStageChange?.(stage);
    }
  };

  const markerT = reducedMotion ? activeStage.progress : markerProgress;
  const [mx, my] = evalCubic(markerT, P0, P1, P2, P3);

  const altitudeDisplay =
    units === "metric"
      ? `${activeStage.altitudeKm.toFixed(1)}`
      : `${(activeStage.altitudeKm * 0.621371).toFixed(1)}`;
  const altitudeUnit = units === "metric" ? "KM" : "MI";

  const velocityDisplay =
    units === "metric"
      ? `${activeStage.velocityKms.toFixed(2)}`
      : `${Math.round(activeStage.velocityKms * 2236.94).toLocaleString()}`;
  const velocityUnit = units === "metric" ? "KM/S" : "MPH";

  const pressureDisplay =
    units === "metric"
      ? `${activeStage.dynamicPressureKpa.toFixed(1)}`
      : `${(activeStage.dynamicPressureKpa * 0.145038).toFixed(2)}`;
  const pressureUnit = units === "metric" ? "KPA" : "PSI";

  return (
    <section
      ref={containerRef}
      data-offscreen={offscreen ? "true" : "false"}
      aria-label={`${vehicleName} orbital trajectory telemetry`}
      className="ax-module overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-3.5">
        <div className="flex items-center gap-3">
          <RocketLaunch
            className="h-4 w-4 shrink-0 text-[var(--ax-crimson-text)]"
            aria-hidden="true"
          />
          <div>
            <div className="ax-eyebrow">{missionCode}</div>
            <h3 className="ax-display mt-0.5 text-xl text-[var(--foreground)]">
              {vehicleName} · ASCENT ENVELOPE
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <StatusBadge
            tone={activeStage.id === "maxq" ? "hold" : "nominal"}
            label={activeStage.label}
            pulse={!reducedMotion && playing}
          />
          <button
            type="button"
            disabled={reducedMotion}
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause trajectory telemetry" : "Play trajectory telemetry"}
            className="inline-flex h-8 items-center gap-1.5 border border-[var(--border)] bg-[var(--secondary)] px-2.5 font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--foreground)] hover:border-[var(--ax-border-strong)] disabled:opacity-45"
          >
            {playing && !reducedMotion ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{reducedMotion ? "STATIC" : playing ? "LIVE" : "PAUSED"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveIdx(0);
              setMarkerProgress(stages[0]?.progress ?? 0.03);
              setPlaying(!reducedMotion);
            }}
            aria-label="Reset trajectory trace"
            className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border)] bg-[var(--secondary)] text-[var(--muted-foreground)] hover:border-[var(--ax-border-strong)] hover:text-[var(--foreground)]"
          >
            <ArrowsClockwise className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative bg-[var(--app-bg)] px-4 py-4">
        <canvas
          ref={canvasRef}
          width={600}
          height={224}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        <svg
          viewBox="0 0 600 224"
          role="img"
          aria-label={`Orbital flight curve for ${vehicleName}. Active stage ${activeStage.label} at ${altitudeDisplay} ${altitudeUnit} altitude and ${velocityDisplay} ${velocityUnit} velocity.`}
          className="relative z-10 h-56 w-full"
        >
          {/* Horizon baseline */}
          <line
            x1="24"
            y1="196"
            x2="576"
            y2="196"
            stroke="var(--chart-grid)"
            strokeWidth="1"
          />

          {/* Orbital apogee reference dashed arc */}
          <path
            d="M 36 196 C 148 156, 290 22, 564 36"
            fill="none"
            stroke="var(--border)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Primary traced orbital flight trajectory */}
          <path
            d={`M ${P0[0]} ${P0[1]} C ${P1[0]} ${P1[1]}, ${P2[0]} ${P2[1]}, ${P3[0]} ${P3[1]}`}
            fill="none"
            stroke="var(--chart-2)"
            strokeWidth="2"
            strokeLinecap="square"
            className="ax-trajectory-path"
          />

          {/* Stage waypoint markers */}
          {stages.map((stage, idx) => {
            const [sx, sy] = evalCubic(stage.progress, P0, P1, P2, P3);
            const isSelected = idx === activeIdx;
            return (
              <g key={stage.id}>
                <line
                  x1={sx}
                  y1={sy}
                  x2={sx}
                  y2={196}
                  stroke={isSelected ? "var(--ax-crimson-border)" : "var(--chart-grid)"}
                  strokeWidth="1"
                  strokeDasharray="2 3"
                />
                <rect
                  x={sx - (isSelected ? 4 : 3)}
                  y={sy - (isSelected ? 4 : 3)}
                  width={isSelected ? 8 : 6}
                  height={isSelected ? 8 : 6}
                  fill={isSelected ? "var(--chart-1)" : "var(--surface)"}
                  stroke={isSelected ? "var(--highlight)" : "var(--chart-2)"}
                  strokeWidth="1.5"
                />
                <text
                  x={sx}
                  y={212}
                  textAnchor="middle"
                  fill={isSelected ? "var(--foreground)" : "var(--chart-axis)"}
                  fontSize="9"
                  fontFamily="var(--font-mono)"
                >
                  {stage.code}
                </text>
              </g>
            );
          })}

          {/* Live animated telemetry marker */}
          <g transform={`translate(${mx.toFixed(1)}, ${my.toFixed(1)})`}>
            <line x1="-12" y1="0" x2="12" y2="0" stroke="var(--chart-1)" strokeWidth="1" />
            <line x1="0" y1="-12" x2="0" y2="12" stroke="var(--chart-1)" strokeWidth="1" />
            <rect
              x="-4"
              y="-4"
              width="8"
              height="8"
              fill="var(--chart-1)"
              stroke="var(--highlight)"
              strokeWidth="1.25"
            />
          </g>
        </svg>
      </div>

      {/* Keyboard-accessible stage scrub strip */}
      <div
        role="tablist"
        aria-label="Flight profile waypoints"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            selectStage(activeIdx + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            selectStage(activeIdx - 1);
          }
        }}
        className="grid grid-cols-2 border-t border-[var(--border)] sm:grid-cols-5"
      >
        {stages.map((stage, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => selectStage(idx)}
              className={`border-b border-r border-[var(--border)] px-3 py-2.5 text-left transition-colors last:border-r-0 ${
                isSelected
                  ? "border-t-2 border-t-[var(--accent)] bg-[var(--surface-elevated)] text-[var(--foreground)]"
                  : "bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              <div className="font-mono text-[10px] tabular-nums">{stage.code}</div>
              <div className="mt-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em]">
                {stage.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Live tabular telemetry strip */}
      <div className="grid grid-cols-2 divide-x divide-[var(--border)] bg-[var(--surface)] sm:grid-cols-4">
        <div className="px-4 py-3">
          <div className="ax-eyebrow">STAGE CLOCK</div>
          <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-[var(--foreground)]">
            {activeStage.code}
          </div>
        </div>
        <div className="px-4 py-3">
          <div className="ax-eyebrow">ALTITUDE</div>
          <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-[var(--foreground)]">
            {altitudeDisplay}{" "}
            <span className="text-[11px] text-[var(--muted-foreground)]">{altitudeUnit}</span>
          </div>
        </div>
        <div className="px-4 py-3">
          <div className="ax-eyebrow">VELOCITY</div>
          <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-[var(--ax-cyan)]">
            {velocityDisplay}{" "}
            <span className="text-[11px] text-[var(--muted-foreground)]">{velocityUnit}</span>
          </div>
        </div>
        <div className="px-4 py-3">
          <div className="ax-eyebrow">DYNAMIC PRESSURE</div>
          <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-[var(--foreground)]">
            {pressureDisplay}{" "}
            <span className="text-[11px] text-[var(--muted-foreground)]">{pressureUnit}</span>
          </div>
        </div>
      </div>

      {/* Screen-reader tabular parity */}
      <table className="sr-only">
        <caption>{vehicleName} orbital trajectory waypoints</caption>
        <thead>
          <tr>
            <th>Stage</th>
            <th>Clock</th>
            <th>Altitude (km)</th>
            <th>Velocity (km/s)</th>
            <th>Dynamic Pressure (kPa)</th>
          </tr>
        </thead>
        <tbody>
          {stages.map((s) => (
            <tr key={s.id}>
              <td>{s.label}</td>
              <td>{s.code}</td>
              <td>{s.altitudeKm}</td>
              <td>{s.velocityKms}</td>
              <td>{s.dynamicPressureKpa}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
