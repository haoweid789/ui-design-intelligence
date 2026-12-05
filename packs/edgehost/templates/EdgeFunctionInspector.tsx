"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Cpu,
  GitCommit,
  GlobeHemisphereWest,
  Lightning,
  Play,
  Pulse,
  TerminalWindow,
} from "@phosphor-icons/react";
import { Sparkline } from "./Sparkline";

export interface EdgeRouteSpec {
  id: string;
  path: string;
  runtime: string;
  memoryMb: number;
  baseWarmMs: number;
  baseColdMs: number;
  cacheHitPct: number;
  throughputSeries: number[];
}

interface RegionSpec {
  code: string;
  city: string;
  zone: string;
  latencyDeltaMs: number;
  reqPerSec: number;
  isolates: number;
  hopToNextMs: number;
}

interface InvocationLog {
  id: string;
  timestamp: string;
  region: string;
  path: string;
  cacheState: "HIT" | "REVALIDATED";
  durationMs: number;
  statusCode: number;
}

const DEFAULT_ROUTES: EdgeRouteSpec[] = [
  {
    id: "geo-route",
    path: "/api/geo-route",
    runtime: "Edge Isolate v2",
    memoryMb: 18,
    baseWarmMs: 9,
    baseColdMs: 19,
    cacheHitPct: 98.4,
    throughputSeries: [420, 490, 535, 510, 620, 685, 740, 710, 815, 890, 940],
  },
  {
    id: "auth-gate",
    path: "/edge/auth-gate",
    runtime: "Edge Isolate v2",
    memoryMb: 24,
    baseWarmMs: 11,
    baseColdMs: 24,
    cacheHitPct: 94.2,
    throughputSeries: [280, 310, 295, 360, 410, 395, 445, 470, 520, 505, 560],
  },
  {
    id: "ab-variant",
    path: "/edge/ab-variant",
    runtime: "Edge Isolate v2",
    memoryMb: 14,
    baseWarmMs: 7,
    baseColdMs: 15,
    cacheHitPct: 99.1,
    throughputSeries: [610, 640, 700, 690, 750, 795, 830, 860, 910, 955, 1020],
  },
  {
    id: "og-render",
    path: "/edge/og-render",
    runtime: "Edge Isolate v2",
    memoryMb: 48,
    baseWarmMs: 22,
    baseColdMs: 41,
    cacheHitPct: 96.8,
    throughputSeries: [110, 130, 125, 165, 190, 180, 210, 205, 240, 255, 275],
  },
];

const REGIONS: RegionSpec[] = [
  {
    code: "sfo1",
    city: "San Jose",
    zone: "US-West",
    latencyDeltaMs: 1,
    reqPerSec: 340,
    isolates: 14,
    hopToNextMs: 62,
  },
  {
    code: "iad1",
    city: "Ashburn",
    zone: "US-East",
    latencyDeltaMs: 0,
    reqPerSec: 615,
    isolates: 26,
    hopToNextMs: 74,
  },
  {
    code: "fra1",
    city: "Frankfurt",
    zone: "EU-Central",
    latencyDeltaMs: 2,
    reqPerSec: 520,
    isolates: 22,
    hopToNextMs: 148,
  },
  {
    code: "sin1",
    city: "Singapore",
    zone: "AP-South",
    latencyDeltaMs: 4,
    reqPerSec: 290,
    isolates: 12,
    hopToNextMs: 68,
  },
  {
    code: "hnd1",
    city: "Tokyo",
    zone: "AP-East",
    latencyDeltaMs: 3,
    reqPerSec: 385,
    isolates: 18,
    hopToNextMs: 96,
  },
];

export interface EdgeFunctionInspectorProps {
  routes?: EdgeRouteSpec[];
  defaultRegion?: string;
  releaseHash?: string;
  onRegionChange?: (regionCode: string) => void;
}

/**
 * DOM-first Global Anycast PoP Routing Workbench & Deep Teal-Slate Contrast Inspector.
 * Pairs 5 interactive HTML/DOM PoP region cards (warm P95 micro-bars, cold start ms,
 * traffic throughput, and upstream/downstream peer highlighting), a dedicated-gutter
 * routing-hop trace strip, a unified hairline telemetry rail, SVG throughput sparkline,
 * and an electric-cyan pill action streaming live edge invocation response headers.
 */
export function EdgeFunctionInspector({
  routes = DEFAULT_ROUTES,
  defaultRegion = "iad1",
  releaseHash = "#48a9c1 · 8f2e41b",
  onRegionChange,
}: EdgeFunctionInspectorProps) {
  const [selectedRouteId, setSelectedRouteId] = useState(
    routes[0]?.id ?? "geo-route",
  );
  const [selectedRegion, setSelectedRegion] = useState(defaultRegion);
  const [invokePulse, setInvokePulse] = useState(false);
  const pulseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
      }
    };
  }, []);

  const [logs, setLogs] = useState<InvocationLog[]>([
    {
      id: "inv-01",
      timestamp: "14:22:08",
      region: defaultRegion,
      path: routes[0]?.path ?? "/api/geo-route",
      cacheState: "HIT",
      durationMs: routes[0]?.baseWarmMs ?? 9,
      statusCode: 200,
    },
  ]);

  const activeRoute = routes.find((r) => r.id === selectedRouteId) ?? routes[0];
  const activeRegionIdx = Math.max(
    0,
    REGIONS.findIndex((r) => r.code === selectedRegion),
  );
  const activeRegionSpec = REGIONS[activeRegionIdx] ?? REGIONS[1];
  const upstreamRegion =
    REGIONS[(activeRegionIdx - 1 + REGIONS.length) % REGIONS.length];
  const downstreamRegion = REGIONS[(activeRegionIdx + 1) % REGIONS.length];

  const totalReqPerSec = REGIONS.reduce((sum, r) => sum + r.reqPerSec, 0);
  const trafficSharePct = (
    (activeRegionSpec.reqPerSec / totalReqPerSec) *
    100
  ).toFixed(1);
  const ringSyncMs = REGIONS.slice(0, -1).reduce(
    (sum, r) => sum + r.hopToNextMs,
    0,
  );

  const warmMs = (activeRoute?.baseWarmMs ?? 9) + activeRegionSpec.latencyDeltaMs;
  const coldMs = (activeRoute?.baseColdMs ?? 19) + activeRegionSpec.latencyDeltaMs;
  const cachePct = activeRoute?.cacheHitPct ?? 98.4;
  const maxWarmScale = Math.max(20, (activeRoute?.baseWarmMs ?? 9) + 8);

  function handleRegionSelect(code: string) {
    setSelectedRegion(code);
    onRegionChange?.(code);
  }

  function handleInvoke() {
    if (!activeRoute) return;
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    const ts = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const jitter = Math.floor(Math.random() * 3);
    const entry: InvocationLog = {
      id: `inv-${Date.now().toString(36)}`,
      timestamp: ts,
      region: activeRegionSpec.code,
      path: activeRoute.path,
      cacheState: jitter === 2 ? "REVALIDATED" : "HIT",
      durationMs: warmMs + jitter,
      statusCode: 200,
    };
    setLogs((prev) => [entry, ...prev].slice(0, 4));
    setInvokePulse(true);
    if (pulseTimerRef.current !== null) {
      window.clearTimeout(pulseTimerRef.current);
    }
    pulseTimerRef.current = window.setTimeout(() => {
      setInvokePulse(false);
      pulseTimerRef.current = null;
    }, 260);
  }

  if (!activeRoute) return null;

  return (
    <section
      aria-label="Global Anycast PoP Routing & Edge Function Telemetry Inspector"
      className="eh-contrast-card overflow-hidden"
    >
      {/* Header Bar */}
      <div className="flex flex-col gap-3 border-b border-[var(--eh-contrast-border)] px-5 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--eh-electric-cyan)]">
              <GlobeHemisphereWest className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Global Anycast Edge Mesh</span>
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--eh-contrast-border)] bg-[var(--eh-contrast-card-raised)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--eh-contrast-ink)]">
              <span
                className="eh-region-dot h-1.5 w-1.5 rounded-full bg-[var(--highlight)]"
                aria-hidden="true"
              />
              <span>38 / 38 PoPs online</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--eh-contrast-border)] bg-[var(--accent-wash)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--eh-electric-cyan)] tabular-nums">
              <GitCommit className="h-3 w-3" aria-hidden="true" />
              <span>{releaseHash}</span>
            </span>
          </div>
          <h2 className="text-lg font-semibold tracking-tight text-[var(--eh-contrast-ink)]">
            Live PoP Routing &amp; Function Telemetry
          </h2>
        </div>

        <button
          type="button"
          onClick={handleInvoke}
          className={`eh-pill-electric inline-flex h-9 shrink-0 items-center justify-center gap-1.5 px-4 text-xs font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--eh-electric-cyan)] ${
            invokePulse ? "eh-pill-spring" : ""
          }`}
        >
          <Play className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
          <span>Invoke Edge Route</span>
        </button>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        {/* Route Switcher */}
        <div
          role="group"
          aria-label="Select edge function route"
          className="flex flex-wrap items-center gap-1.5"
        >
          <Lightning
            className="mr-0.5 h-3.5 w-3.5 text-[var(--eh-electric-cyan)]"
            weight="fill"
            aria-hidden="true"
          />
          {routes.map((route) => {
            const active = route.id === activeRoute.id;
            return (
              <button
                key={route.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedRouteId(route.id)}
                className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--eh-electric-cyan)] ${
                  active
                    ? "bg-[var(--eh-electric-cyan)] text-[var(--eh-electric-cyan-ink)] font-semibold"
                    : "border border-[var(--eh-contrast-border)] bg-[var(--eh-contrast-card-raised)] text-[var(--eh-contrast-ink)] hover:border-[var(--eh-electric-cyan)]"
                }`}
              >
                {route.path}
              </button>
            );
          })}
        </div>

        {/* 5 Interactive HTML/DOM PoP Region Cards */}
        <div
          role="group"
          aria-label="Select edge PoP region"
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-6"
        >
          {REGIONS.map((region, idx) => {
            const isSelected = region.code === activeRegionSpec.code;
            const isUpstream = region.code === upstreamRegion.code;
            const isDownstream = region.code === downstreamRegion.code;
            const relationLabel = isSelected
              ? "ACTIVE"
              : isUpstream
                ? "UPSTREAM"
                : isDownstream
                  ? "NEXT HOP"
                  : "SYNCED";
            const nodeWarm = activeRoute.baseWarmMs + region.latencyDeltaMs;
            const nodeCold = activeRoute.baseColdMs + region.latencyDeltaMs;
            const ratio = Math.min(1, Math.max(0.18, nodeWarm / maxWarmScale));
            const spanClass =
              idx < 3
                ? "lg:col-span-2"
                : idx === 4
                  ? "sm:col-span-2 lg:col-span-3"
                  : "lg:col-span-3";

            return (
              <button
                key={region.code}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleRegionSelect(region.code)}
                className={`flex flex-col justify-between gap-2.5 rounded-[var(--radius-sm)] border p-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--eh-electric-cyan)] ${spanClass} ${
                  isSelected
                    ? "border-[var(--eh-electric-cyan)] bg-[var(--accent-wash)]"
                    : isUpstream || isDownstream
                      ? "border-[var(--highlight)] bg-[var(--eh-contrast-card-raised)]"
                      : "border-[var(--eh-contrast-border)] bg-[var(--eh-contrast-card-raised)] hover:border-[var(--eh-electric-cyan)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className={
                        isSelected
                          ? "eh-region-dot h-2 w-2 rounded-full bg-[var(--eh-electric-cyan)]"
                          : `h-1.5 w-1.5 rounded-full ${
                              isUpstream || isDownstream
                                ? "bg-[var(--highlight)]"
                                : "bg-[var(--eh-contrast-muted)]"
                            }`
                      }
                      aria-hidden="true"
                    />
                    <span
                      className={`rounded-[var(--radius-xs)] px-1.5 py-0.5 font-mono text-[11px] font-semibold ${
                        isSelected
                          ? "bg-[var(--eh-electric-cyan)] text-[var(--eh-electric-cyan-ink)]"
                          : "bg-[var(--eh-contrast-card)] text-[var(--eh-contrast-ink)]"
                      }`}
                    >
                      {region.code}
                    </span>
                  </span>

                  <span
                    className={`font-mono text-[11px] font-semibold tracking-[0.04em] ${
                      isSelected
                        ? "text-[var(--eh-electric-cyan)]"
                        : isUpstream || isDownstream
                          ? "text-[var(--highlight)]"
                          : "text-[var(--eh-contrast-muted)]"
                    }`}
                  >
                    {relationLabel}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-[13px] font-semibold text-[var(--eh-contrast-ink)]">
                    {region.city}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-[var(--eh-contrast-muted)]">
                    {region.zone}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
                    <span className="text-[var(--eh-contrast-muted)]">Warm P95</span>
                    <strong className="font-semibold text-[var(--eh-contrast-ink)]">
                      {nodeWarm}ms
                    </strong>
                  </div>
                  <div
                    className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--eh-contrast-card)]"
                    aria-hidden="true"
                  >
                    <div
                      className={`h-full w-full origin-left rounded-full transition-transform duration-200 ${
                        isSelected
                          ? "bg-[var(--eh-electric-cyan)]"
                          : "bg-[var(--highlight)]"
                      }`}
                      style={{ transform: `scaleX(${ratio})` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-[var(--eh-contrast-border)] pt-2 font-mono text-[11px] tabular-nums text-[var(--eh-contrast-muted)]">
                  <span>Cold {nodeCold}ms</span>
                  <span className="text-[var(--eh-contrast-ink)]">
                    {region.reqPerSec} req/s
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Routing-Hop Trace Strip (Dedicated Flex Gutter Connectors) */}
        <div
          aria-label="Atomic replication routing-hop trace"
          className="rounded-[var(--radius-sm)] border border-[var(--eh-contrast-border)] bg-[var(--eh-contrast-card-raised)] px-3.5 py-3 space-y-2.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tabular-nums">
            <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.06em] text-[var(--eh-contrast-muted)]">
              <Pulse className="h-3.5 w-3.5 text-[var(--highlight)]" aria-hidden="true" />
              <span>Atomic Ring Hops</span>
            </span>
            <span className="text-[var(--eh-contrast-ink)]">
              {ringSyncMs}ms ring · {upstreamRegion.code} → {activeRegionSpec.code} →{" "}
              {downstreamRegion.code}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-y-2">
            {REGIONS.map((region, idx) => {
              const isSelected = region.code === activeRegionSpec.code;
              const isPeer =
                region.code === upstreamRegion.code ||
                region.code === downstreamRegion.code;
              const nextRegion = REGIONS[idx + 1];
              const isHotLink =
                nextRegion !== undefined &&
                (region.code === activeRegionSpec.code ||
                  nextRegion.code === activeRegionSpec.code);

              return (
                <div
                  key={region.code}
                  className={`flex items-center ${nextRegion ? "flex-1 min-w-fit" : "flex-none"}`}
                >
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleRegionSelect(region.code)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--eh-electric-cyan)] ${
                      isSelected
                        ? "border-[var(--eh-electric-cyan)] bg-[var(--eh-electric-cyan)] text-[var(--eh-electric-cyan-ink)]"
                        : isPeer
                          ? "border-[var(--highlight)] bg-[var(--accent-wash)] text-[var(--eh-contrast-ink)]"
                          : "border-[var(--eh-contrast-border)] bg-[var(--eh-contrast-card)] text-[var(--eh-contrast-muted)] hover:text-[var(--eh-contrast-ink)]"
                    }`}
                  >
                    <span>{region.code}</span>
                  </button>

                  {nextRegion && (
                    <div
                      className="flex flex-1 flex-col items-center gap-1 px-1.5 min-w-[48px]"
                      aria-label={`${region.code} to ${nextRegion.code} replication latency ${region.hopToNextMs}ms`}
                    >
                      <span
                        className={`font-mono text-[11px] leading-none tabular-nums ${
                          isHotLink
                            ? "font-semibold text-[var(--eh-electric-cyan)]"
                            : "text-[var(--eh-contrast-muted)]"
                        }`}
                      >
                        {region.hopToNextMs}ms
                      </span>
                      <div className="flex w-full items-center gap-1" aria-hidden="true">
                        <span
                          className={`h-[2px] flex-1 rounded-full ${
                            isHotLink
                              ? "bg-[var(--eh-electric-cyan)]"
                              : "bg-[var(--eh-contrast-border)]"
                          }`}
                        />
                        <ArrowRight
                          className={`h-3 w-3 shrink-0 ${
                            isHotLink
                              ? "text-[var(--eh-electric-cyan)]"
                              : "text-[var(--eh-contrast-muted)]"
                          }`}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Unified Hairline Telemetry Rail */}
        <div
          key={`${activeRoute.id}-${activeRegionSpec.code}`}
          className="eh-tab-panel grid grid-cols-2 divide-y sm:grid-cols-4 sm:divide-y-0 sm:divide-x divide-[var(--eh-contrast-border)] rounded-[var(--radius-sm)] border border-[var(--eh-contrast-border)] bg-[var(--eh-contrast-card-raised)]"
        >
          <div className="p-3">
            <span className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--eh-contrast-muted)]">
              Warm P95
            </span>
            <span className="mt-1 block font-mono text-base font-semibold tabular-nums text-[var(--eh-electric-cyan)]">
              {warmMs}ms
            </span>
          </div>

          <div className="p-3">
            <span className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--eh-contrast-muted)]">
              Cold Start
            </span>
            <span className="mt-1 block font-mono text-base font-semibold tabular-nums text-[var(--eh-contrast-ink)]">
              {coldMs}ms
            </span>
          </div>

          <div className="p-3">
            <span className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--eh-contrast-muted)]">
              Traffic Share
            </span>
            <span className="mt-1 block font-mono text-base font-semibold tabular-nums text-[var(--eh-contrast-ink)]">
              {trafficSharePct}%
            </span>
          </div>

          <div className="p-3">
            <span className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--eh-contrast-muted)]">
              Isolates · RAM
            </span>
            <span className="mt-1 block font-mono text-base font-semibold tabular-nums text-[var(--highlight)]">
              {activeRegionSpec.isolates} · {activeRoute.memoryMb}MB
            </span>
          </div>
        </div>

        {/* Throughput Sparkline & Cache Hit Bar */}
        <div className="rounded-[var(--radius-sm)] border border-[var(--eh-contrast-border)] bg-[var(--eh-contrast-card-raised)] p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--eh-contrast-muted)]">
              <Pulse className="h-3.5 w-3.5 text-[var(--highlight)]" aria-hidden="true" />
              <span>
                Throughput · {activeRegionSpec.city} ({activeRegionSpec.code})
              </span>
            </span>
            <span className="font-mono text-[11px] font-semibold tabular-nums text-[var(--eh-contrast-ink)]">
              Cache {cachePct.toFixed(1)}%
            </span>
          </div>

          <Sparkline
            data={activeRoute.throughputSeries}
            tone="highlight"
            height={40}
            label={`Edge invocation throughput for ${activeRoute.path} in ${activeRegionSpec.code}`}
          />

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--eh-contrast-card)]">
            <div
              className="h-full rounded-full bg-[var(--highlight)] transition-transform duration-300 origin-left"
              style={{ transform: `scaleX(${Math.min(1, Math.max(0.05, cachePct / 100))})` }}
            />
          </div>
        </div>

        {/* Invocation Trace Stream */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--eh-contrast-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <TerminalWindow className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Invocation Trace Stream</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{activeRoute.runtime}</span>
            </span>
          </div>

          <ul
            role="log"
            aria-live="polite"
            className="space-y-1.5 font-mono text-[11px] tabular-nums"
          >
            {logs.map((entry) => (
              <li
                key={entry.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-xs)] border border-[var(--eh-contrast-border)] bg-[var(--eh-contrast-card-raised)] px-3 py-1.5 text-[var(--eh-contrast-ink)]"
              >
                <span className="text-[var(--eh-contrast-muted)]">{entry.timestamp}</span>
                <span className="text-[var(--eh-electric-cyan)]">{entry.statusCode}</span>
                <span className="truncate">{entry.path}</span>
                <span className="text-[var(--eh-contrast-muted)]">
                  x-edge-region:{entry.region} · {entry.cacheState} · {entry.durationMs}ms
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
