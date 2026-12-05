"use client";

import { useState } from "react";
import { CheckCircle, SlidersHorizontal } from "@phosphor-icons/react";

export interface CinemaRigSpec {
  id: string;
  name: string;
  tier: string;
  sensor: string;
  flightMinutes: number;
  windMs: number;
  bitrateMbps: number;
  rangeKm: number;
  weightGrams: number;
  priceUsd: number;
}

export interface GimbalSpecComparatorProps {
  rigs?: readonly CinemaRigSpec[];
  unitSystem?: "metric" | "imperial";
  showRawBitrate?: boolean;
  onSelectRig?: (rig: CinemaRigSpec) => void;
}

const DEFAULT_RIGS: readonly CinemaRigSpec[] = [
  {
    id: "kestrel-4",
    name: "Kestrel 4 Cine",
    tier: "Flagship Cinema",
    sensor: "Full-Frame 8K CMOS",
    flightMinutes: 46,
    windMs: 15,
    bitrateMbps: 420,
    rangeKm: 15,
    weightGrams: 1180,
    priceUsd: 4890,
  },
  {
    id: "vesper-3",
    name: "Vesper 3 Pro",
    tier: "Dual-Tele Pro",
    sensor: "4/3 CMOS + 70mm Tele",
    flightMinutes: 41,
    windMs: 12,
    bitrateMbps: 200,
    rangeKm: 12,
    weightGrams: 895,
    priceUsd: 2199,
  },
  {
    id: "arbor-mini",
    name: "Arbor Mini Air",
    tier: "Sub-249g Travel",
    sensor: "1/1.3-in 4K HDR",
    flightMinutes: 34,
    windMs: 10.7,
    bitrateMbps: 150,
    rangeKm: 10,
    weightGrams: 248,
    priceUsd: 899,
  },
];

/**
 * Multi-rig optical and flight performance comparator with calibrated progress bars,
 * live unit conversion (Metric / Imperial), and selectable studio configuration.
 */
export function GimbalSpecComparator({
  rigs = DEFAULT_RIGS,
  unitSystem = "metric",
  showRawBitrate = true,
  onSelectRig,
}: GimbalSpecComparatorProps) {
  const [selectedId, setSelectedId] = useState<string>(rigs[0]?.id ?? "");

  function handleSelect(rig: CinemaRigSpec) {
    setSelectedId(rig.id);
    onSelectRig?.(rig);
  }

  function formatWind(ms: number) {
    return unitSystem === "metric"
      ? `${ms.toFixed(1)} m/s`
      : `${(ms * 2.23694).toFixed(1)} mph`;
  }

  function formatRange(km: number) {
    return unitSystem === "metric"
      ? `${km.toFixed(1)} km`
      : `${(km * 0.621371).toFixed(1)} mi`;
  }

  function formatWeight(grams: number) {
    return unitSystem === "metric"
      ? `${grams.toLocaleString("en-US")} g`
      : `${(grams * 0.035274).toFixed(1)} oz`;
  }

  return (
    <section
      aria-label="Aerial rig specification comparator"
      className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-5 shadow-[var(--hz-shadow-tile)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal
            size={18}
            weight="regular"
            className="text-[var(--primary)]"
            aria-hidden="true"
          />
          <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[var(--foreground)]">
            Optical & Flight Spec Comparator
          </h3>
        </div>
        <span className="font-mono text-xs text-[var(--muted-foreground)]">
          Units: {unitSystem === "metric" ? "Metric (SI)" : "Imperial (US)"}
        </span>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {rigs.map((rig) => {
          const isSelected = rig.id === selectedId;
          return (
            <div
              key={rig.id}
              className={`flex flex-col justify-between rounded-[var(--radius)] border p-4 transition-colors ${
                isSelected
                  ? "border-[var(--primary)] bg-[var(--hz-blue-wash)]"
                  : "border-[var(--border)] bg-[var(--surface)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--hz-tier)]">
                    {rig.tier}
                  </span>
                  {isSelected && (
                    <CheckCircle
                      size={16}
                      weight="bold"
                      className="text-[var(--primary)]"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <h4 className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--foreground)]">
                  {rig.name}
                </h4>
                <p className="text-xs text-[var(--muted-foreground)]">{rig.sensor}</p>

                <dl className="mt-4 space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between">
                      <dt className="text-[var(--muted-foreground)]">Max Flight Time</dt>
                      <dd className="font-mono font-medium text-[var(--foreground)] hz-tabular">
                        {rig.flightMinutes} min
                      </dd>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-[var(--radius-sm)] bg-[var(--muted)]">
                      <div
                        className="hz-spec-bar h-full rounded-[var(--radius-sm)] bg-[var(--chart-1)]"
                        style={{ width: `${Math.min(100, (rig.flightMinutes / 50) * 100)}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between">
                      <dt className="text-[var(--muted-foreground)]">Wind Resistance</dt>
                      <dd className="font-mono font-medium text-[var(--foreground)] hz-tabular">
                        {formatWind(rig.windMs)}
                      </dd>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-[var(--radius-sm)] bg-[var(--muted)]">
                      <div
                        className="hz-spec-bar h-full rounded-[var(--radius-sm)] bg-[var(--chart-2)]"
                        style={{ width: `${Math.min(100, (rig.windMs / 16) * 100)}%` }}
                      />
                    </div>
                  </div>

                  {showRawBitrate && (
                    <div>
                      <div className="flex justify-between">
                        <dt className="text-[var(--muted-foreground)]">RAW Bitrate</dt>
                        <dd className="font-mono font-medium text-[var(--foreground)] hz-tabular">
                          {rig.bitrateMbps} Mbps
                        </dd>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-[var(--radius-sm)] bg-[var(--muted)]">
                        <div
                          className="hz-spec-bar h-full rounded-[var(--radius-sm)] bg-[var(--chart-3)]"
                          style={{ width: `${Math.min(100, (rig.bitrateMbps / 450) * 100)}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between border-t border-[var(--border)] pt-2">
                    <dt className="text-[var(--muted-foreground)]">Downlink / Weight</dt>
                    <dd className="font-mono text-[var(--foreground)] hz-tabular">
                      {formatRange(rig.rangeKm)} · {formatWeight(rig.weightGrams)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
                <span className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--foreground)] hz-tabular">
                  ${rig.priceUsd.toLocaleString("en-US")}
                </span>
                <button
                  type="button"
                  onClick={() => handleSelect(rig)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:border-[var(--primary)]"
                  }`}
                >
                  {isSelected ? "Selected Rig" : "Select Rig"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
