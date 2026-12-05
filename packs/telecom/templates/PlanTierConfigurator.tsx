"use client";

import { useState } from "react";
import {
  Check,
  GlobeHemisphereWest,
  Lightning,
  Minus,
  Plus,
  SimCard,
  WifiHigh,
} from "@phosphor-icons/react";

export type PlanTierId = "essential" | "unlimited" | "ultra-fiber";

export interface CarrierPlanTier {
  id: PlanTierId;
  name: string;
  eyebrow: string;
  pricePerLine: number;
  maxDownlinkGbps: number;
  fiberIncluded: string;
  perks: string[];
}

export interface PlanTierConfiguratorProps {
  billingCycle?: "monthly" | "annual";
  initialLines?: number;
  initialTier?: PlanTierId;
  initialRoaming?: boolean;
  onStageOrder?: (summary: {
    tierId: PlanTierId;
    lines: number;
    roaming: boolean;
    monthlyTotal: number;
  }) => void;
}

const PLAN_TIERS: CarrierPlanTier[] = [
  {
    id: "essential",
    name: "Essential 50GB 5G",
    eyebrow: "TIER 01 // METRO 5G",
    pricePerLine: 45,
    maxDownlinkGbps: 1.4,
    fiberIncluded: "Optional add-on",
    perks: [
      "50 GB priority C-Band 5G data per line",
      "Instant eSIM provisioning in 40 seconds",
      "99.95% regional metro uptime guarantee",
    ],
  },
  {
    id: "unlimited",
    name: "Unlimited Ultra 5G",
    eyebrow: "TIER 02 // STANDALONE 5G",
    pricePerLine: 65,
    maxDownlinkGbps: 3.2,
    fiberIncluded: "500 Mbps office backup",
    perks: [
      "Uncapped mmWave + C-Band 5G standalone core",
      "60 GB high-speed mobile hotspot per line",
      "99.99% enterprise SLA with auto failover",
    ],
  },
  {
    id: "ultra-fiber",
    name: "Ultra 5G + 2 Gbps Fiber",
    eyebrow: "TIER 03 // CONVERGED CORE",
    pricePerLine: 95,
    maxDownlinkGbps: 4.4,
    fiberIncluded: "2 Gbps symmetrical Kestrel Fiber",
    perks: [
      "Uncapped 5G standalone + 2 Gbps office fiber handoff",
      "Dedicated low-jitter routing across 4 global regions",
      "99.998% multi-carrier SLA with 15m NOC response",
    ],
  },
];

/**
 * Interactive 0px 5G + Fiber bundle configurator with Lines 1-6 stepper,
 * Global Roaming toggle, annual discount parity, and live tabular bill calculation.
 */
export function PlanTierConfigurator({
  billingCycle = "monthly",
  initialLines = 3,
  initialTier = "unlimited",
  initialRoaming = true,
  onStageOrder,
}: PlanTierConfiguratorProps) {
  const [lines, setLines] = useState(Math.max(1, Math.min(6, initialLines)));
  const [tierId, setTierId] = useState<PlanTierId>(initialTier);
  const [roaming, setRoaming] = useState(initialRoaming);
  const [staged, setStaged] = useState(false);

  const activeTier = PLAN_TIERS.find((t) => t.id === tierId) ?? PLAN_TIERS[1];
  const baseLinesCost = activeTier.pricePerLine * lines;
  const roamingCost = roaming ? 18 * lines : 0;
  const multiLineRate = lines >= 5 ? 0.18 : lines >= 3 ? 0.1 : 0;
  const multiLineDiscount = Math.round(baseLinesCost * multiLineRate);
  const subtotal = baseLinesCost + roamingCost - multiLineDiscount;
  const annualDiscount = billingCycle === "annual" ? Math.round(subtotal * 0.15) : 0;
  const monthlyTotal = subtotal - annualDiscount;
  const effectivePerLine = Math.round(monthlyTotal / lines);
  const capacityPct = Math.min(100, Math.round((activeTier.maxDownlinkGbps / 4.4) * 100));

  function handleStage() {
    setStaged(true);
    onStageOrder?.({
      tierId,
      lines,
      roaming,
      monthlyTotal,
    });
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.55fr_1fr]">
      <div className="space-y-5">
        <div className="tc-tile p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="tc-mono block text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--primary)]">
                STEP 01 // ACTIVE 5G LINES
              </span>
              <h3 className="mt-1 text-[18px] font-bold text-[var(--foreground)]">
                Select Fleet Line Count (1–6)
              </h3>
              <p className="mt-0.5 text-[13px] text-[var(--muted-foreground)]">
                3+ lines unlock 10% volume savings; 5–6 lines unlock 18% enterprise volume pricing.
              </p>
            </div>

            <div className="flex items-center border border-[var(--tc-border-strong)] bg-[var(--surface)]">
              <button
                type="button"
                aria-label="Decrease lines"
                disabled={lines <= 1}
                onClick={() => {
                  setLines((n) => Math.max(1, n - 1));
                  setStaged(false);
                }}
                className="inline-flex h-11 w-11 items-center justify-center rounded-none border-r border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--tc-surface-hover)] disabled:opacity-40"
              >
                <Minus size={14} weight="bold" aria-hidden="true" />
              </button>
              <span className="tc-mono inline-flex h-11 min-w-[68px] items-center justify-center px-3 text-[16px] font-bold text-[var(--foreground)]">
                {lines} {lines === 1 ? "line" : "lines"}
              </span>
              <button
                type="button"
                aria-label="Increase lines"
                disabled={lines >= 6}
                onClick={() => {
                  setLines((n) => Math.min(6, n + 1));
                  setStaged(false);
                }}
                className="inline-flex h-11 w-11 items-center justify-center rounded-none border-l border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--tc-surface-hover)] disabled:opacity-40"
              >
                <Plus size={14} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-6 gap-1.5">
            {[1, 2, 3, 4, 5, 6].map((count) => {
              const selected = count === lines;
              return (
                <button
                  key={count}
                  type="button"
                  onClick={() => {
                    setLines(count);
                    setStaged(false);
                  }}
                  aria-pressed={selected}
                  className={`tc-mono h-9 rounded-none border text-[12px] font-bold transition-colors ${
                    selected
                      ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {count}x
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {PLAN_TIERS.map((tier) => {
            const selected = tier.id === tierId;
            return (
              <button
                key={tier.id}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setTierId(tier.id);
                  setStaged(false);
                }}
                className={`tc-tile flex flex-col justify-between p-4 text-left transition-colors ${
                  selected
                    ? "border-2 border-[var(--primary)] bg-[var(--surface)]"
                    : "border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--surface)]"
                }`}
              >
                <div>
                  <span className="tc-mono block text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--primary)]">
                    {tier.eyebrow}
                  </span>
                  <span className="tc-display mt-1.5 block text-[24px] text-[var(--foreground)]">
                    {tier.name}
                  </span>
                  <div className="tc-mono mt-2 flex items-baseline gap-1 text-[22px] font-bold text-[var(--foreground)]">
                    <span>${tier.pricePerLine}</span>
                    <span className="text-[11px] font-normal text-[var(--muted-foreground)]">
                      /line/mo
                    </span>
                  </div>
                  <p className="tc-mono mt-1 text-[11px] text-[var(--muted-foreground)]">
                    Peak {tier.maxDownlinkGbps.toFixed(1)} Gbps · {tier.fiberIncluded}
                  </p>
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-3 text-[12px] text-[var(--muted-foreground)]">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-1.5">
                      <Check
                        size={13}
                        weight="bold"
                        className="mt-0.5 shrink-0 text-[var(--primary)]"
                        aria-hidden="true"
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        <div className="tc-tile flex flex-wrap items-center justify-between gap-4 p-4">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-[var(--surface)] text-[var(--primary)]">
              <GlobeHemisphereWest size={20} weight="bold" aria-hidden="true" />
            </span>
            <div>
              <div className="text-[14px] font-bold text-[var(--foreground)]">
                Vesper Global Roaming (140+ Countries)
              </div>
              <p className="text-[12.5px] text-[var(--muted-foreground)]">
                Zero-throttle cross-border 5G handoff with flat +$18/line/mo pricing.
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={roaming}
            onClick={() => {
              setRoaming((prev) => !prev);
              setStaged(false);
            }}
            className={`tc-mono inline-flex h-10 items-center gap-2 rounded-none border px-4 text-[12px] font-bold uppercase ${
              roaming
                ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                : "border-[var(--tc-border-strong)] bg-[var(--background)] text-[var(--foreground)]"
            }`}
          >
            <span>{roaming ? "ENABLED · +$18/LINE" : "ADD ROAMING"}</span>
          </button>
        </div>
      </div>

      <aside className="tc-chapter-dark flex flex-col justify-between border border-[var(--tc-border-charcoal)] p-6">
        <div>
          <div className="flex items-center justify-between gap-2 border-b border-[var(--tc-border-charcoal)] pb-3">
            <span className="tc-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--primary)]">
              LIVE CARRIER LEDGER
            </span>
            <span className="tc-mono border border-[var(--tc-border-charcoal)] px-2 py-0.5 text-[10px] uppercase text-[var(--tc-charcoal-muted)]">
              {billingCycle === "annual" ? "ANNUAL -15%" : "MONTHLY"}
            </span>
          </div>

          <div className="mt-5" aria-live="polite">
            <div className="tc-mono text-[11px] uppercase text-[var(--tc-charcoal-muted)]">
              Estimated Monthly Total
            </div>
            <div
              key={monthlyTotal}
              className="tc-mono tc-metric-tick mt-1 flex items-baseline gap-2 text-[42px] font-bold leading-none text-[var(--tc-charcoal-ink)]"
            >
              <span>${monthlyTotal.toLocaleString("en-US")}</span>
              <span className="text-[14px] font-normal text-[var(--tc-charcoal-muted)]">/mo</span>
            </div>
            <p className="tc-mono mt-1.5 text-[12px] text-[var(--tc-charcoal-muted)]">
              ${effectivePerLine.toLocaleString("en-US")}/line effective · $
              {(monthlyTotal * 12).toLocaleString("en-US")}/yr projected
            </p>
          </div>

          <div className="mt-5 border-t border-[var(--tc-border-charcoal)] pt-4">
            <div className="flex items-center justify-between text-[11px]">
              <span className="tc-mono uppercase text-[var(--tc-charcoal-muted)]">
                Peak 5G Ceiling
              </span>
              <span className="tc-mono font-bold text-[var(--tc-charcoal-ink)]">
                {activeTier.maxDownlinkGbps.toFixed(1)} Gbps
              </span>
            </div>
            <div className="mt-2 h-2 w-full bg-[var(--tc-charcoal-surface)]">
              <div
                key={activeTier.id}
                style={{ width: `${capacityPct}%` }}
                className="tc-signal-bar h-full bg-[var(--primary)]"
              />
            </div>
          </div>

          <dl className="tc-mono mt-5 space-y-2.5 border-t border-[var(--tc-border-charcoal)] pt-4 text-[12px]">
            <div className="flex justify-between gap-2">
              <dt className="flex items-center gap-1.5 text-[var(--tc-charcoal-muted)]">
                <SimCard size={13} weight="bold" aria-hidden="true" />
                <span>
                  {activeTier.name} × {lines}
                </span>
              </dt>
              <dd className="text-[var(--tc-charcoal-ink)]">
                ${baseLinesCost.toLocaleString("en-US")}
              </dd>
            </div>

            {roaming && (
              <div className="flex justify-between gap-2">
                <dt className="flex items-center gap-1.5 text-[var(--tc-charcoal-muted)]">
                  <GlobeHemisphereWest size={13} weight="bold" aria-hidden="true" />
                  <span>Global Roaming × {lines}</span>
                </dt>
                <dd className="text-[var(--tc-charcoal-ink)]">
                  +${roamingCost.toLocaleString("en-US")}
                </dd>
              </div>
            )}

            {multiLineDiscount > 0 && (
              <div className="flex justify-between gap-2 text-[var(--success)]">
                <dt>Volume Savings ({Math.round(multiLineRate * 100)}%)</dt>
                <dd>-${multiLineDiscount.toLocaleString("en-US")}</dd>
              </div>
            )}

            {annualDiscount > 0 && (
              <div className="flex justify-between gap-2 text-[var(--success)]">
                <dt>Annual Contract Credit (15%)</dt>
                <dd>-${annualDiscount.toLocaleString("en-US")}</dd>
              </div>
            )}
          </dl>
        </div>

        <div className="mt-6 space-y-2.5 border-t border-[var(--tc-border-charcoal)] pt-4">
          <button
            type="button"
            onClick={handleStage}
            className="tc-btn-primary tc-cta-snap w-full"
          >
            <Lightning size={15} weight="bold" aria-hidden="true" />
            <span>{staged ? "Provisioning Order Staged" : "Stage 5G + Fiber Order"}</span>
          </button>
          <p className="flex items-center gap-1.5 text-[11px] text-[var(--tc-charcoal-muted)]">
            <WifiHigh size={13} weight="bold" aria-hidden="true" />
            <span>Sample preview quote · no live billing commitment.</span>
          </p>
        </div>
      </aside>
    </div>
  );
}
