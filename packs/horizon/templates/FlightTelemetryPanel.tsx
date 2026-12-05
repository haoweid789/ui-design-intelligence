"use client";

import { useEffect, useRef, useState } from "react";
import { Compass, Gauge, Wind } from "@phosphor-icons/react";
import { Sparkline } from "./Sparkline";

export interface TelemetryChannel {
  id: string;
  label: string;
  metricValue: string;
  imperialValue: string;
  detail: string;
  series: number[];
}

export interface FlightTelemetryPanelProps {
  aircraftName?: string;
  gnssSatellites?: number;
  unitSystem?: "metric" | "imperial";
  channels?: readonly TelemetryChannel[];
}

const DEFAULT_CHANNELS: readonly TelemetryChannel[] = [
  {
    id: "endurance",
    label: "Hover Endurance",
    metricValue: "46 min",
    imperialValue: "46 min",
    detail: "Intelligent LiHV 4S cell pack at 22°C",
    series: [46, 44, 42, 39, 37, 34, 31, 28],
  },
  {
    id: "wind",
    label: "Crosswind Hold",
    metricValue: "15.0 m/s",
    imperialValue: "33.6 mph",
    detail: "Active 3-axis brushless gimbal lock",
    series: [8, 10, 12, 11, 14, 15, 13, 12],
  },
  {
    id: "downlink",
    label: "Optical Downlink",
    metricValue: "15.0 km",
    imperialValue: "9.3 mi",
    detail: "1080p 60fps encrypted dual-band feed",
    series: [98, 97, 96, 98, 95, 97, 99, 98],
  },
];

/**
 * Live flight telemetry module with IntersectionObserver offscreen animation pause
 * and tabular numeric precision across Metric and Imperial units.
 */
export function FlightTelemetryPanel({
  aircraftName = "Kestrel 4 Cine",
  gnssSatellites = 22,
  unitSystem = "metric",
  channels = DEFAULT_CHANNELS,
}: FlightTelemetryPanelProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [offscreen, setOffscreen] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setOffscreen(!entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={containerRef}
      data-offscreen={offscreen ? "true" : "false"}
      aria-label={`${aircraftName} live flight telemetry`}
      className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-5 shadow-[var(--hz-shadow-tile)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--hz-tier)]">
            Live Telemetry Feed
          </span>
          <h3 className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[var(--foreground)]">
            {aircraftName}
          </h3>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--foreground)] hz-tabular">
          <span
            className="hz-telemetry-dot inline-block h-2 w-2 rounded-full bg-[var(--success)]"
            aria-hidden="true"
          />
          <span>GNSS {gnssSatellites} SAT LOCK</span>
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {channels.map((ch, idx) => (
          <div
            key={ch.id}
            className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4"
          >
            <div className="flex items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]">
              <span className="font-mono uppercase tracking-[0.06em]">{ch.label}</span>
              {idx === 0 ? (
                <Gauge size={15} weight="regular" aria-hidden="true" />
              ) : idx === 1 ? (
                <Wind size={15} weight="regular" aria-hidden="true" />
              ) : (
                <Compass size={15} weight="regular" aria-hidden="true" />
              )}
            </div>
            <div className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--foreground)] hz-tabular">
              {unitSystem === "metric" ? ch.metricValue : ch.imperialValue}
            </div>
            <p className="mt-1 text-xs text-[var(--muted-foreground)]">{ch.detail}</p>
            <div className="mt-3">
              <Sparkline
                data={ch.series}
                label={`${ch.label} telemetry trend`}
                height={32}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
