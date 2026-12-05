"use client";

import { FlagCheckered } from "@phosphor-icons/react";

export interface HardwarePackageOption {
  id: string;
  label: string;
  detail: string;
  weightDeltaKg: number;
  downforceDeltaKg: number;
  priceUsd: number;
  enabled: boolean;
}

export interface TrimBespokeConfiguratorProps {
  chassisName?: string;
  baseWeightKg?: number;
  baseDownforceKg?: number;
  basePriceUsd?: number;
  packages: HardwarePackageOption[];
  onTogglePackage: (id: string) => void;
  onCommission?: () => void;
}

/**
 * Touring 2px sharp bespoke motorsport Atelier builder recalculating curb weight,
 * aero downforce, and commission total live from selected track hardware.
 */
export function TrimBespokeConfigurator({
  chassisName = "Touring RS-640",
  baseWeightKg = 1550,
  baseDownforceKg = 225,
  basePriceUsd = 148500,
  packages,
  onTogglePackage,
  onCommission,
}: TrimBespokeConfiguratorProps) {
  const netWeight = packages.reduce(
    (sum, pkg) => sum + (pkg.enabled ? pkg.weightDeltaKg : 0),
    baseWeightKg
  );
  const netDownforce = packages.reduce(
    (sum, pkg) => sum + (pkg.enabled ? pkg.downforceDeltaKg : 0),
    baseDownforceKg
  );
  const netPrice = packages.reduce(
    (sum, pkg) => sum + (pkg.enabled ? pkg.priceUsd : 0),
    basePriceUsd
  );

  return (
    <section className="tr-panel p-5" aria-label="Bespoke motorsport hardware configurator">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--border)] pb-4">
        <div>
          <span className="tr-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
            Bespoke Atelier Spec
          </span>
          <h2 className="tr-display mt-1 text-[28px] text-[var(--foreground)]">
            {chassisName}
          </h2>
        </div>
        <div className="tr-mono text-right">
          <div className="text-[24px] font-bold text-[var(--foreground)]">
            ${netPrice.toLocaleString("en-US")}
          </div>
          <div className="text-[11px] text-[var(--muted-foreground)]">
            {netWeight.toLocaleString("en-US")} kg · {netDownforce} kg downforce
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-2.5">
        {packages.map((pkg) => (
          <button
            key={pkg.id}
            type="button"
            aria-pressed={pkg.enabled}
            onClick={() => onTogglePackage(pkg.id)}
            className={`flex items-center justify-between gap-3 rounded-[2px] border p-3.5 text-left transition-colors ${
              pkg.enabled
                ? "tr-swatch-snap border-[var(--primary)] bg-[var(--tr-cobalt-wash)] text-[var(--foreground)]"
                : "border-[var(--border)] bg-[var(--tr-panel-inset)] text-[var(--muted-foreground)] hover:border-[var(--tr-border-strong)] hover:text-[var(--foreground)]"
            }`}
          >
            <div>
              <div className="text-[13px] font-semibold text-[var(--foreground)]">
                {pkg.label}
              </div>
              <div className="tr-mono mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                {pkg.detail}
              </div>
            </div>
            <strong className="tr-mono shrink-0 text-[12px] text-[var(--foreground)]">
              +${pkg.priceUsd.toLocaleString("en-US")}
            </strong>
          </button>
        ))}
      </div>

      {onCommission && (
        <button
          type="button"
          onClick={onCommission}
          className="tr-btn-primary mt-5 inline-flex h-11 w-full items-center justify-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em]"
        >
          <FlagCheckered size={15} weight="fill" aria-hidden="true" />
          <span>Allocate Commission Build</span>
        </button>
      )}
    </section>
  );
}
