"use client";

import { useState } from "react";
import { TrendDown, TrendUp } from "@phosphor-icons/react";

export type ForecastSector = "Energy" | "Banking" | "Logistics" | "Healthcare";
export type ForecastScenario = "base" | "accelerated" | "tight";

export interface RegionalMarginRow {
  region: string;
  baselinePct: number;
  projectedPct: number;
  capitalUsdBillions: number;
}

export interface SectorBenchmarkMatrixProps {
  currency?: "USD" | "EUR";
  showFootnotes?: boolean;
  initialSector?: ForecastSector;
}

const SECTOR_DATA: Record<
  ForecastSector,
  {
    footnote: string;
    thesis: string;
    rows: RegionalMarginRow[];
  }
> = {
  Energy: {
    footnote: "[01] Normalized EBITDA across 64 grid-modernization and generation operators.",
    thesis: "Grid storage and transmission capex discipline expands regulated utility margins across Northern Europe and North America.",
    rows: [
      { region: "North America", baselinePct: 21.4, projectedPct: 23.6, capitalUsdBillions: 142.5 },
      { region: "Europe", baselinePct: 19.2, projectedPct: 21.9, capitalUsdBillions: 128.4 },
      { region: "Asia-Pacific", baselinePct: 18.6, projectedPct: 20.4, capitalUsdBillions: 196.0 },
      { region: "Latin America", baselinePct: 17.5, projectedPct: 18.9, capitalUsdBillions: 54.2 },
    ],
  },
  Banking: {
    footnote: "[02] Pre-provision operating margin across 48 Tier-1 commercial and corporate lenders.",
    thesis: "Automated treasury underwriting offsets normalizing net-interest spreads while compressing cost-to-income ratios.",
    rows: [
      { region: "North America", baselinePct: 29.8, projectedPct: 31.4, capitalUsdBillions: 184.0 },
      { region: "Europe", baselinePct: 24.5, projectedPct: 26.2, capitalUsdBillions: 112.8 },
      { region: "Asia-Pacific", baselinePct: 27.1, projectedPct: 28.9, capitalUsdBillions: 164.5 },
      { region: "Latin America", baselinePct: 22.8, projectedPct: 23.5, capitalUsdBillions: 48.6 },
    ],
  },
  Logistics: {
    footnote: "[03] Intermodal freight and automated warehouse EBIT benchmark across 52 global carriers.",
    thesis: "Near-shoring corridors and predictive container routing lift utilization despite higher maritime decarbonization fees.",
    rows: [
      { region: "North America", baselinePct: 14.8, projectedPct: 16.5, capitalUsdBillions: 94.0 },
      { region: "Europe", baselinePct: 13.4, projectedPct: 14.9, capitalUsdBillions: 82.5 },
      { region: "Asia-Pacific", baselinePct: 16.2, projectedPct: 18.1, capitalUsdBillions: 138.2 },
      { region: "Latin America", baselinePct: 12.1, projectedPct: 13.2, capitalUsdBillions: 31.4 },
    ],
  },
  Healthcare: {
    footnote: "[04] Provider network and specialty diagnostics operating margin across 38 hospital systems.",
    thesis: "Outpatient diagnostic centralization and automated clinical coding recover operating margin ahead of wage inflation.",
    rows: [
      { region: "North America", baselinePct: 16.4, projectedPct: 18.2, capitalUsdBillions: 118.6 },
      { region: "Europe", baselinePct: 14.9, projectedPct: 16.1, capitalUsdBillions: 91.2 },
      { region: "Asia-Pacific", baselinePct: 15.8, projectedPct: 17.5, capitalUsdBillions: 104.8 },
      { region: "Latin America", baselinePct: 13.2, projectedPct: 14.0, capitalUsdBillions: 28.9 },
    ],
  },
};

const SCENARIO_DELTA: Record<ForecastScenario, { label: string; marginShift: number; capexFactor: number }> = {
  base: { label: "Base Case", marginShift: 0, capexFactor: 1 },
  accelerated: { label: "Accelerated Capex", marginShift: 1.4, capexFactor: 1.16 },
  tight: { label: "Tight Credit", marginShift: -1.1, capexFactor: 0.88 },
};

/**
 * Advisory zero-radius interactive sector forecast matrix with regional margin bars,
 * scenario sensitivity toggle, USD/EUR conversion, and optional methodology footnotes.
 */
export function SectorBenchmarkMatrix({
  currency = "USD",
  showFootnotes = true,
  initialSector = "Energy",
}: SectorBenchmarkMatrixProps) {
  const [sector, setSector] = useState<ForecastSector>(initialSector);
  const [scenario, setScenario] = useState<ForecastScenario>("base");

  const activeData = SECTOR_DATA[sector];
  const shift = SCENARIO_DELTA[scenario];
  const fxRate = currency === "EUR" ? 0.92 : 1;
  const symbol = currency === "EUR" ? "€" : "$";

  const computedRows = activeData.rows.map((row) => {
    const projected = Math.max(4, +(row.projectedPct + shift.marginShift).toFixed(1));
    const deltaBps = Math.round((projected - row.baselinePct) * 100);
    const capital = +(row.capitalUsdBillions * shift.capexFactor * fxRate).toFixed(1);
    return { ...row, projected, deltaBps, capital };
  });

  const totalCapital = computedRows.reduce((acc, row) => acc + row.capital, 0);

  return (
    <div
      className="border"
      style={{
        backgroundColor: "var(--card)",
        borderColor: "var(--border)",
      }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-4 border-b px-6 py-4"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div role="tablist" aria-label="Industry practice sector" className="flex flex-wrap gap-1">
          {(Object.keys(SECTOR_DATA) as ForecastSector[]).map((key) => {
            const active = sector === key;
            return (
              <button
                key={key}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSector(key)}
                className="rounded-none border-b-2 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors"
                style={{
                  borderBottomColor: active ? "var(--primary)" : "transparent",
                  color: active ? "var(--foreground)" : "var(--muted-foreground)",
                }}
              >
                {key}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Forecast scenario">
          {(Object.keys(SCENARIO_DELTA) as ForecastScenario[]).map((key) => {
            const active = scenario === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setScenario(key)}
                className="rounded-none border px-3 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor: active ? "var(--primary)" : "var(--background)",
                  borderColor: active ? "var(--primary)" : "var(--border)",
                  color: active ? "var(--primary-foreground)" : "var(--foreground)",
                }}
              >
                {SCENARIO_DELTA[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-1.5">
            <div className="av-mono text-[11px] uppercase tracking-widest" style={{ color: "var(--primary)" }}>
              {sector} Practice · {shift.label}
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--av-ink-secondary)" }}>
              {activeData.thesis}
            </p>
          </div>

          <div className="av-metric-enter border-l-2 pl-4" style={{ borderColor: "var(--primary)" }}>
            <div className="text-[11px] uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>
              Addressable Capex Pool
            </div>
            <div className="av-mono text-2xl font-medium" style={{ color: "var(--foreground)" }}>
              {symbol}
              {totalCapital.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}B
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {computedRows.map((row) => {
            const widthPct = Math.min(100, (row.projected / 36) * 100);
            const positive = row.deltaBps >= 0;
            return (
              <div
                key={row.region}
                className="grid grid-cols-1 gap-2 border-t pt-3.5 sm:grid-cols-[140px_1fr_110px_100px] sm:items-center sm:gap-4"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
                  {row.region}
                </div>

                <div
                  className="h-3 w-full overflow-hidden"
                  style={{ backgroundColor: "var(--av-panel-inset)" }}
                  aria-hidden="true"
                >
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${widthPct}%`,
                      backgroundColor: positive ? "var(--chart-1)" : "var(--chart-3)",
                    }}
                  />
                </div>

                <div className="av-mono flex items-center justify-end gap-1 text-xs font-medium">
                  {positive ? (
                    <TrendUp size={13} weight="bold" style={{ color: "var(--success)" }} aria-hidden="true" />
                  ) : (
                    <TrendDown size={13} weight="bold" style={{ color: "var(--destructive)" }} aria-hidden="true" />
                  )}
                  <span style={{ color: positive ? "var(--success)" : "var(--destructive)" }}>
                    {positive ? "+" : ""}
                    {row.deltaBps} bps
                  </span>
                </div>

                <div className="av-mono text-right text-sm font-medium" style={{ color: "var(--foreground)" }}>
                  {row.projected.toFixed(1)}%
                </div>
              </div>
            );
          })}
        </div>

        {showFootnotes && (
          <div
            className="av-mono border-t pt-3 text-[11px]"
            style={{
              borderColor: "var(--border)",
              color: "var(--muted-foreground)",
            }}
          >
            {activeData.footnote} Figures denominated in {currency}.
          </div>
        )}
      </div>
    </div>
  );
}
