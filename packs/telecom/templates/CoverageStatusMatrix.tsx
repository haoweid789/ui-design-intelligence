"use client";

import { useMemo, useState } from "react";
import {
  CellTower,
  MagnifyingGlass,
  MapPin,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type CarrierStatus } from "./StatusBadge";

export type CarrierRegion =
  | "All Regions"
  | "North America"
  | "Western Europe"
  | "East Asia"
  | "Nordic Core";

export interface TowerSiteRecord {
  id: string;
  metro: string;
  region: Exclude<CarrierRegion, "All Regions">;
  spectrum: string;
  downlinkGbps: number;
  latencyMs: number;
  slaUptime: string;
  status: CarrierStatus;
  incidentNote: string;
}

export interface CoverageStatusMatrixProps {
  sites?: TowerSiteRecord[];
  defaultRegion?: CarrierRegion;
  showLatencyMs?: boolean;
  onSelectSite?: (site: TowerSiteRecord) => void;
}

const DEFAULT_SITES: TowerSiteRecord[] = [
  {
    id: "NA-NYC-5G04",
    metro: "New York · Midtown Optical Core",
    region: "North America",
    spectrum: "n77 C-Band + n258 mmWave",
    downlinkGbps: 4.12,
    latencyMs: 8.4,
    slaUptime: "99.998%",
    status: "optimal",
    incidentNote: "All 12 mmWave sectors operating at peak throughput with 100G redundant optical backhaul.",
  },
  {
    id: "EU-FRA-5G11",
    metro: "Frankfurt · Main-Exchange Hub",
    region: "Western Europe",
    spectrum: "n78 3.5 GHz Standalone",
    downlinkGbps: 3.68,
    latencyMs: 9.1,
    slaUptime: "99.996%",
    status: "optimal",
    incidentNote: "Zero packet loss verified across cross-border Vesper Roam peering interfaces.",
  },
  {
    id: "AP-TYO-5G08",
    metro: "Tokyo · Bayfront Transit Ring",
    region: "East Asia",
    spectrum: "n79 + n257 mmWave",
    downlinkGbps: 3.94,
    latencyMs: 7.8,
    slaUptime: "99.999%",
    status: "optimal",
    incidentNote: "Sub-8ms standalone handover locked across 48 metropolitan rail repeater cells.",
  },
  {
    id: "ND-STO-5G02",
    metro: "Stockholm · Kista Fiber Trunk",
    region: "Nordic Core",
    spectrum: "n78 + 700 MHz Wideband",
    downlinkGbps: 2.86,
    latencyMs: 14.6,
    slaUptime: "99.942%",
    status: "degraded",
    incidentNote: "Elevated peak-hour contention on Sector B; automated load shedding balancing traffic to Helios Backhaul.",
  },
  {
    id: "EU-LON-5G19",
    metro: "London · Docklands Core",
    region: "Western Europe",
    spectrum: "n78 C-Band + 10G Fiber",
    downlinkGbps: 3.18,
    latencyMs: 11.4,
    slaUptime: "99.984%",
    status: "maintenance",
    incidentNote: "Scheduled dual-homing optical card firmware upgrade window (zero dropped handoffs).",
  },
];

const REGIONS: CarrierRegion[] = [
  "All Regions",
  "North America",
  "Western Europe",
  "East Asia",
  "Nordic Core",
];

/**
 * Searchable 0px regional 5G tower and SLA status matrix with region filter,
 * toggleable latency column, and expandable inline site inspection panel.
 */
export function CoverageStatusMatrix({
  sites = DEFAULT_SITES,
  defaultRegion = "All Regions",
  showLatencyMs = true,
  onSelectSite,
}: CoverageStatusMatrixProps) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<CarrierRegion>(defaultRegion);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sites.filter((site) => {
      if (region !== "All Regions" && site.region !== region) return false;
      if (!q) return true;
      return (
        site.id.toLowerCase().includes(q) ||
        site.metro.toLowerCase().includes(q) ||
        site.spectrum.toLowerCase().includes(q) ||
        site.status.toLowerCase().includes(q)
      );
    });
  }, [sites, region, query]);

  const activeSite = filtered.find((s) => s.id === selectedId) ?? null;

  return (
    <div className="space-y-4">
      <div className="tc-tile flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1">
          <MagnifyingGlass
            size={15}
            weight="bold"
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search cell towers by ID, metro, or spectrum"
            placeholder="Filter by tower ID, metro corridor, or spectrum (e.g. n77, NYC)..."
            className="h-10 w-full rounded-none border border-[var(--border)] bg-[var(--background)] pl-9 pr-3 text-[13px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by region">
          {REGIONS.map((item) => {
            const active = region === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setRegion(item)}
                className={`rounded-none border px-3 py-2 text-[11.5px] font-semibold uppercase tracking-[0.03em] transition-colors ${
                  active
                    ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--tc-surface-hover)]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="tc-tile overflow-x-auto">
        {filtered.length === 0 ? (
          <div className="px-6 py-10 text-center">
            <p className="text-[14px] font-bold text-[var(--foreground)]">
              No cell towers match &ldquo;{query}&rdquo; in {region}.
            </p>
            <p className="mt-1 text-[12.5px] text-[var(--muted-foreground)]">
              Reset active search and region filters to restore all global 5G sites.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setRegion("All Regions");
              }}
              className="tc-btn-primary mt-4"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="tc-mono border-b border-[var(--tc-border-strong)] bg-[var(--surface)] text-[10.5px] font-bold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                <th className="px-4 py-3">Site ID</th>
                <th className="px-4 py-3">Metro Corridor</th>
                <th className="px-4 py-3">Spectrum</th>
                <th className="px-4 py-3">Peak Downlink</th>
                {showLatencyMs && <th className="px-4 py-3">p95 Latency</th>}
                <th className="px-4 py-3">30d SLA</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] text-[13px]">
              {filtered.map((site) => {
                const isSelected = site.id === selectedId;
                return (
                  <tr
                    key={site.id}
                    onClick={() => {
                      setSelectedId(isSelected ? null : site.id);
                      onSelectSite?.(site);
                    }}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-[var(--tc-red-wash)]"
                        : "hover:bg-[var(--tc-surface-hover)]"
                    }`}
                  >
                    <td className="tc-mono px-4 py-3 font-bold text-[var(--foreground)]">
                      {site.id}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[var(--foreground)]">{site.metro}</div>
                      <div className="tc-mono flex items-center gap-1 text-[11px] text-[var(--muted-foreground)]">
                        <MapPin size={11} weight="bold" aria-hidden="true" />
                        <span>{site.region}</span>
                      </div>
                    </td>
                    <td className="tc-mono px-4 py-3 text-[12px] text-[var(--muted-foreground)]">
                      {site.spectrum}
                    </td>
                    <td className="tc-mono px-4 py-3 font-semibold text-[var(--foreground)]">
                      {site.downlinkGbps.toFixed(2)} Gbps
                    </td>
                    {showLatencyMs && (
                      <td className="tc-mono px-4 py-3 text-[var(--foreground)]">
                        {site.latencyMs.toFixed(1)} ms
                      </td>
                    )}
                    <td className="tc-mono px-4 py-3 font-semibold text-[var(--foreground)]">
                      {site.slaUptime}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={site.status} compact />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {activeSite && (
        <div className="tc-chapter-dark tc-accordion-open border border-[var(--tc-border-charcoal)] p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-none bg-[var(--primary)] text-[var(--primary-foreground)]">
                <CellTower size={16} weight="bold" aria-hidden="true" />
              </span>
              <div>
                <div className="tc-mono text-[11px] uppercase text-[var(--tc-charcoal-muted)]">
                  TOWER TELEMETRY DETAIL · {activeSite.id}
                </div>
                <h4 className="text-[16px] font-bold text-[var(--tc-charcoal-ink)]">
                  {activeSite.metro}
                </h4>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close site telemetry detail"
              onClick={() => setSelectedId(null)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-none border border-[var(--tc-border-charcoal)] text-[var(--tc-charcoal-ink)] hover:border-[var(--primary)]"
            >
              <X size={14} weight="bold" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-3 text-[13px] text-[var(--tc-charcoal-muted)]">
            {activeSite.incidentNote}
          </p>
        </div>
      )}
    </div>
  );
}
