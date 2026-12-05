"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy, Gauge, Lightning, Warning } from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface TrimPreset {
  id: string;
  name: string;
  code: string;
  description: string;
  basePriceUsd: number;
  zeroToHundredSec: number;
  rangeKm: number;
  peakPowerKw: number;
  massKg: number;
  maxMassKg: number;
}

export interface EngineeringOption {
  id: string;
  label: string;
  detail: string;
  priceUsd: number;
  massDeltaKg: number;
  rangeDeltaKm: number;
  powerDeltaKw: number;
}

export interface TelemetrySpecConfiguratorProps {
  units?: "metric" | "imperial";
  onUnitsChange?: (units: "metric" | "imperial") => void;
  onReserve?: (summary: {
    trimId: string;
    optionIds: string[];
    totalPriceUsd: number;
    massKg: number;
  }) => void;
}

const TRIMS: TrimPreset[] = [
  {
    id: "kestrel-endurance",
    name: "KESTREL ENDURANCE",
    code: "DUAL-MOTOR AWD",
    description: "Long-range solid-state touring chassis tuned for sustained highway efficiency.",
    basePriceUsd: 118000,
    zeroToHundredSec: 2.85,
    rangeKm: 840,
    peakPowerKw: 680,
    massKg: 2040,
    maxMassKg: 2180,
  },
  {
    id: "kestrel-gtr",
    name: "KESTREL GT-R TRACK",
    code: "TRI-MOTOR VECTOR",
    description: "Active carbon aero and tri-motor torque vectoring calibrated for endurance circuits.",
    basePriceUsd: 148500,
    zeroToHundredSec: 1.98,
    rangeKm: 710,
    peakPowerKw: 1080,
    massKg: 2110,
    maxMassKg: 2180,
  },
  {
    id: "northstar-core",
    name: "NORTHSTAR CORE-V",
    code: "PROTOTYPE TESTBED",
    description: "Instrumented telemetry mule with full-rate optical bus and trackside uplink.",
    basePriceUsd: 184000,
    zeroToHundredSec: 1.84,
    rangeKm: 640,
    peakPowerKw: 1240,
    massKg: 1960,
    maxMassKg: 2140,
  },
];

const OPTIONS: EngineeringOption[] = [
  {
    id: "aero-carbon",
    label: "Active Carbon Aero Package",
    detail: "+210 kg peak downforce · forged diffuser",
    priceUsd: 12400,
    massDeltaKg: 18,
    rangeDeltaKm: -24,
    powerDeltaKw: 0,
  },
  {
    id: "ceramic-matrix",
    label: "Carbon-Ceramic Rotor Matrix",
    detail: "420 mm ventilated thermal discs · fade-free track braking",
    priceUsd: 9800,
    massDeltaKg: -14,
    rangeDeltaKm: 12,
    powerDeltaKw: 0,
  },
  {
    id: "cryo-pack",
    label: "Extended Cryo-Thermal Cooling",
    detail: "Sustained 1,000+ kW continuous lap discharge loop",
    priceUsd: 7600,
    massDeltaKg: 42,
    rangeDeltaKm: -10,
    powerDeltaKw: 90,
  },
  {
    id: "guidance-pro",
    label: "Helios LiDAR & Track Telemetry",
    detail: "100 Hz inertial guidance + live sector delta overlay",
    priceUsd: 6200,
    massDeltaKg: 34,
    rangeDeltaKm: -6,
    powerDeltaKw: 0,
  },
];

/**
 * Interactive Apex vehicle & hardware spec configurator featuring animated .ax-spec-bar-fill
 * calibration bars, metric/imperial switching, mass envelope validation, and 1px ghost actions.
 */
export function TelemetrySpecConfigurator({
  units: controlledUnits,
  onUnitsChange,
  onReserve,
}: TelemetrySpecConfiguratorProps) {
  const [internalUnits, setInternalUnits] = useState<"metric" | "imperial">("metric");
  const units = controlledUnits ?? internalUnits;

  const [selectedTrimId, setSelectedTrimId] = useState<string>(TRIMS[1].id);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([
    "aero-carbon",
    "ceramic-matrix",
  ]);
  const [copied, setCopied] = useState(false);
  const [reservedMsg, setReservedMsg] = useState<string | null>(null);

  const trim = TRIMS.find((t) => t.id === selectedTrimId) ?? TRIMS[0];
  const activeOptionObjs = OPTIONS.filter((o) => selectedOptions.includes(o.id));

  const totalPrice =
    trim.basePriceUsd + activeOptionObjs.reduce((acc, o) => acc + o.priceUsd, 0);
  const totalMassKg =
    trim.massKg + activeOptionObjs.reduce((acc, o) => acc + o.massDeltaKg, 0);
  const totalRangeKm =
    trim.rangeKm + activeOptionObjs.reduce((acc, o) => acc + o.rangeDeltaKm, 0);
  const totalPowerKw =
    trim.peakPowerKw + activeOptionObjs.reduce((acc, o) => acc + o.powerDeltaKw, 0);
  const overMassLimit = totalMassKg > trim.maxMassKg;

  const toggleUnits = (next: "metric" | "imperial") => {
    setInternalUnits(next);
    onUnitsChange?.(next);
  };

  const toggleOption = (id: string) => {
    setReservedMsg(null);
    setSelectedOptions((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const rangeValue =
    units === "metric" ? `${totalRangeKm}` : `${Math.round(totalRangeKm * 0.621371)}`;
  const rangeUnit = units === "metric" ? "KM WLTP" : "MI EPA";

  const powerValue =
    units === "metric"
      ? `${totalPowerKw.toLocaleString()}`
      : `${Math.round(totalPowerKw * 1.34102).toLocaleString()}`;
  const powerUnit = units === "metric" ? "KW" : "HP";

  const massValue =
    units === "metric"
      ? `${totalMassKg.toLocaleString()}`
      : `${Math.round(totalMassKg * 2.20462).toLocaleString()}`;
  const massUnit = units === "metric" ? "KG" : "LB";

  const accelPct = Math.round(Math.max(25, Math.min(100, (3.2 - trim.zeroToHundredSec) * 65)));
  const powerPct = Math.round(Math.min(100, (totalPowerKw / 1350) * 100));
  const rangePct = Math.round(Math.min(100, (totalRangeKm / 900) * 100));
  const massPct = Math.round(Math.min(100, (totalMassKg / trim.maxMassKg) * 100));

  const handleCopySpec = () => {
    const specText = `${trim.name} | ${powerValue} ${powerUnit} | ${rangeValue} ${rangeUnit} | ${massValue} ${massUnit} | $${totalPrice.toLocaleString()}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(specText).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleReserve = () => {
    if (overMassLimit) return;
    onReserve?.({
      trimId: trim.id,
      optionIds: selectedOptions,
      totalPriceUsd: totalPrice,
      massKg: totalMassKg,
    });
    setReservedMsg(
      `ALLOCATION LOCKED · ${trim.name} ($${totalPrice.toLocaleString()} · ${units.toUpperCase()})`,
    );
  };

  return (
    <section
      aria-label="Vehicle and propulsion specification configurator"
      className="ax-module overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
        <div className="flex items-center gap-3">
          <Gauge className="h-4 w-4 shrink-0 text-[var(--ax-crimson-text)]" aria-hidden="true" />
          <div>
            <div className="ax-eyebrow">BUILD SPECIFICATION · CALIBRATION STUDIO</div>
            <h2 className="ax-display mt-0.5 text-2xl text-[var(--foreground)]">
              {trim.name}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <StatusBadge
            tone={overMassLimit ? "abort" : "nominal"}
            label={overMassLimit ? "MASS ENVELOPE EXCEEDED" : "TRACK HOMOLOGATED"}
          />
          <div
            role="group"
            aria-label="Measurement units"
            className="inline-flex border border-[var(--border)] bg-[var(--app-bg)]"
          >
            <button
              type="button"
              onClick={() => toggleUnits("metric")}
              aria-pressed={units === "metric"}
              className={`px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.10em] transition-colors ${
                units === "metric"
                  ? "bg-[var(--highlight)] font-semibold text-[var(--highlight-foreground)]"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              METRIC
            </button>
            <button
              type="button"
              onClick={() => toggleUnits("imperial")}
              aria-pressed={units === "imperial"}
              className={`px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.10em] transition-colors ${
                units === "imperial"
                  ? "bg-[var(--highlight)] font-semibold text-[var(--highlight-foreground)]"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              IMPERIAL
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 divide-y divide-[var(--border)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left: Trim & Engineering Package Controls */}
        <div className="space-y-6 p-5 lg:col-span-7">
          <div>
            <div className="ax-eyebrow mb-3">01 · SELECT DRIVETRAIN ARCHITECTURE</div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {TRIMS.map((preset) => {
                const active = preset.id === trim.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedTrimId(preset.id);
                      setReservedMsg(null);
                    }}
                    className={`border p-3.5 text-left transition-colors ${
                      active
                        ? "border-[var(--accent)] bg-[var(--surface-elevated)]"
                        : "border-[var(--border)] bg-[var(--background)] hover:border-[var(--ax-border-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--muted-foreground)]">
                        {preset.code}
                      </span>
                      {active && (
                        <Lightning
                          className="h-3.5 w-3.5 text-[var(--ax-crimson-text)]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="ax-display mt-1.5 text-xl text-[var(--foreground)]">
                      {preset.name}
                    </div>
                    <div className="mt-1 font-mono text-xs tabular-nums text-[var(--muted-foreground)]">
                      ${preset.basePriceUsd.toLocaleString()}
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-sm text-[var(--muted-foreground)]">{trim.description}</p>
          </div>

          <div>
            <div className="ax-eyebrow mb-3">02 · HARDWARE & TELEMETRY PACKAGES</div>
            <div className="divide-y divide-[var(--border)] border border-[var(--border)]">
              {OPTIONS.map((opt) => {
                const checked = selectedOptions.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => toggleOption(opt.id)}
                    className={`flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors ${
                      checked
                        ? "bg-[var(--surface-elevated)] text-[var(--foreground)]"
                        : "bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--surface-elevated)]"
                    }`}
                  >
                    <span className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border ${
                          checked
                            ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]"
                            : "border-[var(--ax-border-strong)] bg-transparent"
                        }`}
                        aria-hidden="true"
                      >
                        {checked && <Check className="h-3 w-3" weight="bold" />}
                      </span>
                      <span>
                        <span className="block text-sm font-medium">{opt.label}</span>
                        <span className="block text-xs text-[var(--muted-foreground)]">
                          {opt.detail}
                        </span>
                      </span>
                    </span>
                    <span className="shrink-0 text-right font-mono text-xs tabular-nums">
                      <span className="block text-[var(--foreground)]">
                        +${opt.priceUsd.toLocaleString()}
                      </span>
                      <span className="block text-[10px] text-[var(--muted-foreground)]">
                        {opt.massDeltaKg >= 0 ? `+${opt.massDeltaKg}` : opt.massDeltaKg} KG
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Calibrated Spec Meters & Actions */}
        <div className="flex flex-col justify-between bg-[var(--app-bg)] p-5 lg:col-span-5">
          <div className="space-y-5">
            <div className="ax-eyebrow">03 · CALIBRATED TELEMETRY ENVELOPE</div>

            <div className="space-y-4">
              <div>
                <div className="flex items-baseline justify-between font-mono text-xs">
                  <span className="text-[var(--muted-foreground)]">0–100 KM/H SPRINT</span>
                  <span
                    key={`${trim.id}-accel`}
                    className="ax-counter-roll font-semibold tabular-nums text-[var(--foreground)]"
                  >
                    {trim.zeroToHundredSec.toFixed(2)} S
                  </span>
                </div>
                <div className="mt-2 h-1 w-full bg-[var(--muted)]">
                  <div
                    key={`${trim.id}-accel-bar`}
                    className="ax-spec-bar-fill h-full bg-[var(--accent)]"
                    style={{ width: `${accelPct}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between font-mono text-xs">
                  <span className="text-[var(--muted-foreground)]">PEAK OUTPUT</span>
                  <span
                    key={`${powerValue}-${powerUnit}`}
                    className="ax-counter-roll font-semibold tabular-nums text-[var(--foreground)]"
                  >
                    {powerValue} {powerUnit}
                  </span>
                </div>
                <div className="mt-2 h-1 w-full bg-[var(--muted)]">
                  <div
                    key={`${powerPct}-power-bar`}
                    className="ax-spec-bar-fill h-full bg-[var(--highlight)]"
                    style={{ width: `${powerPct}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between font-mono text-xs">
                  <span className="text-[var(--muted-foreground)]">CERTIFIED RANGE</span>
                  <span
                    key={`${rangeValue}-${rangeUnit}`}
                    className="ax-counter-roll font-semibold tabular-nums text-[var(--ax-cyan)]"
                  >
                    {rangeValue} {rangeUnit}
                  </span>
                </div>
                <div className="mt-2 h-1 w-full bg-[var(--muted)]">
                  <div
                    key={`${rangePct}-range-bar`}
                    className="ax-spec-bar-fill h-full bg-[var(--ax-cyan)]"
                    style={{ width: `${rangePct}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between font-mono text-xs">
                  <span className="text-[var(--muted-foreground)]">CURB MASS ENVELOPE</span>
                  <span
                    key={`${massValue}-${massUnit}`}
                    className={`ax-counter-roll font-semibold tabular-nums ${
                      overMassLimit ? "text-[var(--ax-crimson-text)]" : "text-[var(--foreground)]"
                    }`}
                  >
                    {massValue} {massUnit}
                  </span>
                </div>
                <div className="mt-2 h-1 w-full bg-[var(--muted)]">
                  <div
                    key={`${massPct}-mass-bar`}
                    className={`ax-spec-bar-fill h-full ${
                      overMassLimit ? "bg-[var(--accent)]" : "bg-[var(--success)]"
                    }`}
                    style={{ width: `${massPct}%` }}
                  />
                </div>
              </div>
            </div>

            {overMassLimit && (
              <div
                role="alert"
                className="flex items-start gap-2.5 border border-[var(--ax-crimson-border)] bg-[var(--ax-crimson-wash)] p-3 text-xs text-[var(--ax-crimson-text)]"
              >
                <Warning className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Configured mass ({totalMassKg} kg) exceeds homologation ceiling of{" "}
                  {trim.maxMassKg} kg. Select Carbon-Ceramic Rotors or deselect one ballast module.
                </span>
              </div>
            )}

            {reservedMsg && (
              <div
                role="status"
                aria-live="polite"
                className="border border-[var(--ax-success-border)] bg-[var(--ax-success-wash)] p-3 font-mono text-[11px] text-[var(--success)]"
              >
                {reservedMsg}
              </div>
            )}
          </div>

          <div className="mt-6 border-t border-[var(--border)] pt-5">
            <div className="flex items-baseline justify-between">
              <span className="ax-eyebrow">CONFIGURED ALLOCATION</span>
              <span
                key={totalPrice}
                className="ax-counter-roll ax-display text-3xl tabular-nums text-[var(--foreground)]"
              >
                ${totalPrice.toLocaleString()}
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                disabled={overMassLimit}
                onClick={handleReserve}
                className="ax-crimson-btn min-h-[44px] flex-1 px-5 disabled:opacity-45"
              >
                <span>RESERVE BUILD</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleCopySpec}
                className="ax-ghost-btn min-h-[44px] px-4"
              >
                {copied ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{copied ? "COPIED" : "COPY SPEC"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
