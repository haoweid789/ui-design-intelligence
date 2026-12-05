"use client";

import { useState } from "react";
import { Archive, ArrowRight } from "@phosphor-icons/react";

export type HeritageEraId = "1960s" | "1980s" | "2000s" | "hybrid";

export interface HeritagePlate {
  era: HeritageEraId;
  eraLabel: string;
  model: string;
  chassisCode: string;
  engine: string;
  powerPs: number;
  torqueNm: number;
  redlineRpm: number;
  topSpeedKmh: number;
  notes: string;
}

const HERITAGE_PLATES: readonly HeritagePlate[] = [
  {
    era: "1960s",
    eraLabel: "1960s",
    model: "Valenti 250 Berlinetta",
    chassisCode: "PLATE #SV-064",
    engine: "3.0L Atmospheric V12 · Six Carburetors",
    powerPs: 310,
    torqueNm: 295,
    redlineRpm: 8000,
    topSpeedKmh: 282,
    notes: "Hand-formed aluminum coachwork weighing 880 kg dry, victorious across three consecutive endurance classes.",
  },
  {
    era: "1980s",
    eraLabel: "1980s",
    model: "Valenti 312 Corsa",
    chassisCode: "PLATE #SV-087",
    engine: "2.9L Twin-Turbo Flat-Crank V8",
    powerPs: 495,
    torqueNm: 575,
    redlineRpm: 7800,
    topSpeedKmh: 324,
    notes: "Kevlar-composite chassis built for Group-class homologation with raw mechanical steering and gated five-speed gearbox.",
  },
  {
    era: "2000s",
    eraLabel: "2000s",
    model: "Valenti 512 Stradale",
    chassisCode: "PLATE #SV-204",
    engine: "6.0L Naturally Aspirated V12",
    powerPs: 685,
    torqueNm: 657,
    redlineRpm: 8600,
    topSpeedKmh: 352,
    notes: "Carbon-ceramic braking pioneer with sculpted underbody ground-effect channels eliminating external wing drag.",
  },
  {
    era: "hybrid",
    eraLabel: "Hybrid Era",
    model: "Valenti 900 Hybrid",
    chassisCode: "PLATE #SV-900",
    engine: "3.8L Twin-Turbo V6 + Tri-Motor KERS",
    powerPs: 1120,
    torqueNm: 940,
    redlineRpm: 9200,
    topSpeedKmh: 368,
    notes: "Endurance prototype powertrain adapted for closed-circuit patronage with instant torque vectoring across every apex.",
  },
];

export interface HeritageArchiveGridProps {
  units?: "metric" | "imperial";
  onSelectDossier?: (plate: HeritagePlate) => void;
}

/**
 * Interactive chiaroscuro multi-era automotive monograph timeline with
 * tabular torque/redline progress meters and sparse crimson accents.
 */
export function HeritageArchiveGrid({
  units = "metric",
  onSelectDossier,
}: HeritageArchiveGridProps) {
  const [era, setEra] = useState<HeritageEraId>("1960s");
  const active = HERITAGE_PLATES.find((p) => p.era === era) ?? HERITAGE_PLATES[0];

  const torqueText =
    units === "metric"
      ? `${active.torqueNm.toLocaleString("en-US")} Nm`
      : `${Math.round(active.torqueNm * 0.737562).toLocaleString("en-US")} lb-ft`;
  const speedText =
    units === "metric"
      ? `${active.topSpeedKmh.toLocaleString("en-US")} km/h`
      : `${Math.round(active.topSpeedKmh * 0.621371).toLocaleString("en-US")} mph`;

  return (
    <section
      aria-label="Heritage era timeline"
      className="sd-plinth rounded-none border border-[var(--border)] bg-[var(--surface)] p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div className="flex items-center gap-2.5">
          <Archive className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
          <h3 className="font-display text-2xl font-normal text-[var(--foreground)]">
            Four Eras of Coachbuilt Velocity
          </h3>
        </div>

        <div role="tablist" aria-label="Historical eras" className="flex flex-wrap gap-1">
          {HERITAGE_PLATES.map((plate) => {
            const selected = plate.era === era;
            return (
              <button
                key={plate.era}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setEra(plate.era)}
                className={
                  selected
                    ? "rounded-none bg-[var(--primary)] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--primary-foreground)]"
                    : "rounded-none border border-[var(--border)] bg-transparent px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
                }
              >
                {plate.eraLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--primary)]">
            {active.chassisCode}
          </div>
          <h4 className="mt-2 font-display text-3xl font-normal text-[var(--foreground)]">
            {active.model}
          </h4>
          <div className="mt-2 font-mono text-xs text-[var(--muted-foreground)]">
            {active.engine}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[var(--sd-ink-soft)]">
            {active.notes}
          </p>

          {onSelectDossier && (
            <button
              type="button"
              onClick={() => onSelectDossier(active)}
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-none border border-[var(--sd-hairline-strong)] px-5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--foreground)] transition-colors hover:bg-[var(--foreground)] hover:text-[var(--background)]"
            >
              <span>Inspect Archive Dossier</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="space-y-4 border-t border-[var(--border)] pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
          <div>
            <div className="flex justify-between font-mono text-xs">
              <span className="uppercase tracking-[0.14em] text-[var(--muted-foreground)]">Output</span>
              <span className="tabular-nums text-[var(--foreground)]">{active.powerPs.toLocaleString("en-US")} PS</span>
            </div>
            <div className="mt-2 h-1.5 w-full bg-[var(--secondary)]">
              <div
                className="h-full bg-[var(--primary)] transition-all duration-300"
                style={{ width: `${Math.min(100, Math.round((active.powerPs / 1200) * 100))}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between font-mono text-xs">
              <span className="uppercase tracking-[0.14em] text-[var(--muted-foreground)]">Peak Torque</span>
              <span className="tabular-nums text-[var(--foreground)]">{torqueText}</span>
            </div>
            <div className="mt-2 h-1.5 w-full bg-[var(--secondary)]">
              <div
                className="h-full bg-[var(--foreground)] transition-all duration-300"
                style={{ width: `${Math.min(100, Math.round((active.torqueNm / 1000) * 100))}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between font-mono text-xs">
              <span className="uppercase tracking-[0.14em] text-[var(--muted-foreground)]">Redline Ceiling</span>
              <span className="tabular-nums text-[var(--foreground)]">{active.redlineRpm.toLocaleString("en-US")} RPM</span>
            </div>
            <div className="mt-2 h-1.5 w-full bg-[var(--secondary)]">
              <div
                className="h-full bg-[var(--foreground)] transition-all duration-300"
                style={{ width: `${Math.min(100, Math.round((active.redlineRpm / 9500) * 100))}%` }}
              />
            </div>
          </div>

          <div className="border-t border-[var(--border)] pt-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
              Timed Circuit Velocity
            </div>
            <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[var(--foreground)]">
              {speedText}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
