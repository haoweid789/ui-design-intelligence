"use client";

import { Lightning } from "@phosphor-icons/react";

export interface EvTrimOption {
  id: string;
  name: string;
  drivetrain: string;
  rangeKm: number;
  zeroToHundred: number;
  peakChargeKw: number;
  priceUsd: number;
}

export interface RangeChargingConfiguratorProps {
  trims: EvTrimOption[];
  selectedTrimId: string;
  onSelectTrim: (id: string) => void;
  units?: "km" | "mi";
  wheelOffsetKm?: number;
  wheelPriceUsd?: number;
  paintPriceUsd?: number;
  onReserve?: () => void;
}

/**
 * Strict 0px Aurora EV trim, WLTP range, and 800V charging configurator card
 * with live km/mi conversion and .au-range-calibrate telemetry bars.
 */
export function RangeChargingConfigurator({
  trims,
  selectedTrimId,
  onSelectTrim,
  units = "km",
  wheelOffsetKm = 0,
  wheelPriceUsd = 0,
  paintPriceUsd = 0,
  onReserve,
}: RangeChargingConfiguratorProps) {
  const active = trims.find((t) => t.id === selectedTrimId) ?? trims[0];
  if (!active) return null;

  const netKm = Math.max(300, active.rangeKm + wheelOffsetKm);
  const displayRange = units === "km" ? netKm : Math.round(netKm * 0.621371);
  const rangePct = Math.min(100, Math.round((netKm / 760) * 100));
  const chargePct = Math.min(100, Math.round((active.peakChargeKw / 360) * 100));
  const totalPrice = active.priceUsd + wheelPriceUsd + paintPriceUsd;

  return (
    <section className="au-panel p-6" aria-label="Electric trim configurator">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--border)] pb-4">
        <div>
          <span className="au-mono text-[11px] uppercase tracking-[0.1em] text-[var(--highlight)]">
            Powertrain Architecture
          </span>
          <h2 className="au-display mt-1 text-[24px] text-[var(--foreground)]">
            {active.name}
          </h2>
        </div>
        <div className="au-mono text-right">
          <div className="text-[24px] font-semibold text-[var(--foreground)]">
            ${totalPrice.toLocaleString("en-US")}
          </div>
          <div className="text-[11px] text-[var(--muted-foreground)]">
            Direct showroom price
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {trims.map((trim) => {
          const selected = trim.id === active.id;
          return (
            <button
              key={trim.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelectTrim(trim.id)}
              className={`rounded-none border p-3.5 text-left transition-colors ${
                selected
                  ? "au-trim-snap border-[var(--primary)] bg-[var(--au-amber-wash)] text-[var(--foreground)]"
                  : "border-[var(--border)] bg-[var(--au-panel-inset)] text-[var(--muted-foreground)] hover:border-[var(--au-border-strong)] hover:text-[var(--foreground)]"
              }`}
            >
              <div className="text-[13px] font-semibold text-[var(--foreground)]">
                {trim.name}
              </div>
              <div className="au-mono mt-1 text-[11px] text-[var(--muted-foreground)]">
                {trim.drivetrain} · ${trim.priceUsd.toLocaleString("en-US")}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-4 border-t border-[var(--border)] pt-5">
        <div>
          <div className="au-mono flex items-center justify-between text-[12px]">
            <span className="text-[var(--muted-foreground)]">WLTP ESTIMATED RANGE</span>
            <strong className="text-[var(--foreground)]">
              {displayRange.toLocaleString("en-US")} {units}
            </strong>
          </div>
          <div className="mt-2 h-2 w-full bg-[var(--au-panel-inset)]">
            <div
              key={`r-${netKm}`}
              style={{ width: `${rangePct}%` }}
              className="au-range-calibrate h-full bg-[var(--primary)]"
            />
          </div>
        </div>

        <div>
          <div className="au-mono flex items-center justify-between text-[12px]">
            <span className="text-[var(--muted-foreground)]">800V PEAK FAST CHARGE</span>
            <strong className="text-[var(--highlight)]">
              {active.peakChargeKw} kW · {active.zeroToHundred.toFixed(1)}s (0–100)
            </strong>
          </div>
          <div className="mt-2 h-2 w-full bg-[var(--au-panel-inset)]">
            <div
              key={`c-${active.peakChargeKw}`}
              style={{ width: `${chargePct}%` }}
              className="au-range-calibrate h-full bg-[var(--highlight)]"
            />
          </div>
        </div>
      </div>

      {onReserve && (
        <button
          type="button"
          onClick={onReserve}
          className="au-btn-solid mt-6 inline-flex h-11 w-full items-center justify-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em]"
        >
          <Lightning size={15} weight="fill" aria-hidden="true" />
          <span>Reserve {active.name}</span>
        </button>
      )}
    </section>
  );
}
