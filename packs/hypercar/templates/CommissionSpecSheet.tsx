"use client";

import { useState } from "react";
import { Check, SlidersHorizontal } from "@phosphor-icons/react";

export interface CommissionOption {
  id: string;
  label: string;
  detail: string;
  priceDeltaUsd: number;
  weightDeltaKg: number;
  downforceDeltaKgf: number;
}

const WEAVE_OPTIONS: readonly CommissionOption[] = [
  { id: "gloss-twill", label: "Exposed Gloss Twill", detail: "Autoclave clear-lacquered 2x2 weave", priceDeltaUsd: 0, weightDeltaKg: 0, downforceDeltaKgf: 0 },
  { id: "satin-carbon", label: "Satin Obsidian Carbon", detail: "Zero-glare monolithic matte finish", priceDeltaUsd: 95000, weightDeltaKg: -8, downforceDeltaKgf: 0 },
  { id: "champagne-tint", label: "Champagne Gold Tint", detail: "Hand-tinted metallic clear lacquer", priceDeltaUsd: 180000, weightDeltaKg: 4, downforceDeltaKgf: 0 },
];

const AERO_OPTIONS: readonly CommissionOption[] = [
  { id: "vmax", label: "Vmax Low-Drag Pack", detail: "Flush active louvres & long-tail diffuser", priceDeltaUsd: 0, weightDeltaKg: 0, downforceDeltaKgf: 0 },
  { id: "track", label: "Cathedral Track Pack", detail: "Dual-element rear wing & dive planes", priceDeltaUsd: 240000, weightDeltaKg: -14, downforceDeltaKgf: 250 },
];

export interface CommissionSpecSheetProps {
  basePriceUsd?: number;
  baseWeightKg?: number;
  baseDownforceKgf?: number;
  units?: "metric" | "imperial";
  onReserve?: (summary: { weave: string; aero: string; totalUsd: number }) => void;
}

/**
 * 0px architectural hypercar specification configurator recalculating dry mass,
 * peak downforce, and chassis allocation total with tabular numerals.
 */
export function CommissionSpecSheet({
  basePriceUsd = 3850000,
  baseWeightKg = 1285,
  baseDownforceKgf = 690,
  units = "metric",
  onReserve,
}: CommissionSpecSheetProps) {
  const [weaveId, setWeaveId] = useState(WEAVE_OPTIONS[0].id);
  const [aeroId, setAeroId] = useState(AERO_OPTIONS[0].id);
  const [reserved, setReserved] = useState(false);

  const weave = WEAVE_OPTIONS.find((o) => o.id === weaveId) ?? WEAVE_OPTIONS[0];
  const aero = AERO_OPTIONS.find((o) => o.id === aeroId) ?? AERO_OPTIONS[0];

  const totalUsd = basePriceUsd + weave.priceDeltaUsd + aero.priceDeltaUsd;
  const dryWeightKg = baseWeightKg + weave.weightDeltaKg + aero.weightDeltaKg;
  const downforceKgf = baseDownforceKgf + weave.downforceDeltaKgf + aero.downforceDeltaKgf;

  const displayMass =
    units === "metric"
      ? `${dryWeightKg.toLocaleString("en-US")} kg`
      : `${Math.round(dryWeightKg * 2.20462).toLocaleString("en-US")} lb`;

  const displayForce =
    units === "metric"
      ? `${downforceKgf.toLocaleString("en-US")} kgf`
      : `${Math.round(downforceKgf * 2.20462).toLocaleString("en-US")} lbf`;

  function handleReserve() {
    setReserved(true);
    onReserve?.({ weave: weave.label, aero: aero.label, totalUsd });
  }

  return (
    <section
      aria-label="Chassis specification builder"
      className="hc-plinth rounded-none border border-[var(--border)] bg-[var(--surface)] p-6"
    >
      <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
          <h3 className="font-display text-xl font-medium uppercase tracking-[0.06em] text-[var(--foreground)]">
            Commission Specification Sheet
          </h3>
        </div>
        <span className="font-mono text-xs tabular-nums text-[var(--primary)]">
          ${totalUsd.toLocaleString("en-US")}
        </span>
      </div>

      <div className="mt-5 space-y-5">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
            01 / Monocoque Carbon Weave
          </div>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
            {WEAVE_OPTIONS.map((opt) => {
              const selected = opt.id === weaveId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setWeaveId(opt.id);
                    setReserved(false);
                  }}
                  className={
                    selected
                      ? "rounded-none border border-[var(--primary)] bg-[var(--hc-gold-wash)] p-3.5 text-left"
                      : "rounded-none border border-[var(--border)] bg-[var(--background)] p-3.5 text-left transition-colors hover:border-[var(--hc-hairline-strong)]"
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[var(--foreground)]">
                      {opt.label}
                    </span>
                    {selected && <Check className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />}
                  </div>
                  <p className="mt-1 text-xs text-[var(--muted-foreground)]">{opt.detail}</p>
                  <div className="mt-2 font-mono text-[11px] tabular-nums text-[var(--primary)]">
                    {opt.priceDeltaUsd === 0 ? "Included" : `+$${opt.priceDeltaUsd.toLocaleString("en-US")}`}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
            02 / Active Aerodynamics Package
          </div>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {AERO_OPTIONS.map((opt) => {
              const selected = opt.id === aeroId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setAeroId(opt.id);
                    setReserved(false);
                  }}
                  className={
                    selected
                      ? "rounded-none border border-[var(--primary)] bg-[var(--hc-gold-wash)] p-3.5 text-left"
                      : "rounded-none border border-[var(--border)] bg-[var(--background)] p-3.5 text-left transition-colors hover:border-[var(--hc-hairline-strong)]"
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[var(--foreground)]">
                      {opt.label}
                    </span>
                    {selected && <Check className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />}
                  </div>
                  <p className="mt-1 text-xs text-[var(--muted-foreground)]">{opt.detail}</p>
                  <div className="mt-2 font-mono text-[11px] tabular-nums text-[var(--primary)]">
                    {opt.priceDeltaUsd === 0 ? "Standard" : `+$${opt.priceDeltaUsd.toLocaleString("en-US")}`}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
        <div className="flex flex-wrap gap-6">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
              Dry Mass
            </div>
            <div className="font-mono text-base font-semibold tabular-nums text-[var(--foreground)]">
              {displayMass}
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
              Peak Downforce
            </div>
            <div className="font-mono text-base font-semibold tabular-nums text-[var(--foreground)]">
              {displayForce}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReserve}
          className="h-11 rounded-none bg-[var(--primary)] px-6 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
        >
          {reserved ? "Specification Locked" : "Reserve Chassis Build"}
        </button>
      </div>
    </section>
  );
}
