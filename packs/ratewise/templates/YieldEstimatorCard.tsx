"use client";

import { useState } from "react";
import { Calculator, TrendUp } from "@phosphor-icons/react";

export interface YieldEstimatorCardProps {
  defaultDeposit?: number;
  defaultTermMonths?: number;
  topApyPct?: number;
  nationalAvgPct?: number;
  onProjectionChange?: (deposit: number, termMonths: number) => void;
}

/**
 * Ratewise interactive APY yield estimator with deposit & term sliders,
 * national average benchmark bar comparison, and tabular compound projection.
 */
export function YieldEstimatorCard({
  defaultDeposit = 50000,
  defaultTermMonths = 12,
  topApyPct = 5.15,
  nationalAvgPct = 0.46,
  onProjectionChange,
}: YieldEstimatorCardProps) {
  const [deposit, setDeposit] = useState(defaultDeposit);
  const [months, setMonths] = useState(defaultTermMonths);

  const topReturn = deposit * (Math.pow(1 + topApyPct / 100 / 12, months) - 1);
  const avgReturn = deposit * (Math.pow(1 + nationalAvgPct / 100 / 12, months) - 1);
  const advantage = Math.max(0, topReturn - avgReturn);
  const avgBarPct = Math.max(6, Math.round((nationalAvgPct / topApyPct) * 100));

  function updateDeposit(val: number) {
    setDeposit(val);
    onProjectionChange?.(val, months);
  }

  function updateMonths(val: number) {
    setMonths(val);
    onProjectionChange?.(deposit, val);
  }

  return (
    <section aria-label="Compound APY yield estimator" className="rw-panel p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Calculator className="h-4 w-4 text-[var(--primary)]" weight="bold" aria-hidden="true" />
          <h3 className="rw-display text-[16px] text-[var(--foreground)]">
            Interactive Yield Estimator
          </h3>
        </div>
        <span className="rw-mono inline-flex items-center gap-1 rounded-[var(--radius-xs)] border border-[var(--rw-spruce-border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--primary)]">
          <TrendUp className="h-3 w-3" weight="bold" aria-hidden="true" />
          {(topApyPct / nationalAvgPct).toFixed(1)}× national avg
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--rw-panel-inset)] p-3.5">
          <div className="flex items-center justify-between text-[12px]">
            <label htmlFor="rw-est-deposit" className="font-semibold text-[var(--foreground)]">
              Initial Deposit
            </label>
            <span className="rw-mono text-[15px] font-bold text-[var(--primary)]">
              ${deposit.toLocaleString("en-US")}
            </span>
          </div>
          <input
            id="rw-est-deposit"
            type="range"
            min={5000}
            max={250000}
            step={5000}
            value={deposit}
            onChange={(e) => updateDeposit(Number(e.target.value))}
            className="mt-2.5 w-full accent-[var(--primary)]"
          />
          <div className="rw-mono mt-1 flex justify-between text-[10px] text-[var(--muted-foreground)]">
            <span>$5,000</span>
            <span>$250,000</span>
          </div>
        </div>

        <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--rw-panel-inset)] p-3.5">
          <div className="flex items-center justify-between text-[12px]">
            <label htmlFor="rw-est-months" className="font-semibold text-[var(--foreground)]">
              Savings Horizon
            </label>
            <span className="rw-mono text-[15px] font-bold text-[var(--primary)]">
              {months} months
            </span>
          </div>
          <input
            id="rw-est-months"
            type="range"
            min={6}
            max={60}
            step={6}
            value={months}
            onChange={(e) => updateMonths(Number(e.target.value))}
            className="mt-2.5 w-full accent-[var(--primary)]"
          />
          <div className="rw-mono mt-1 flex justify-between text-[10px] text-[var(--muted-foreground)]">
            <span>6 mo</span>
            <span>60 mo</span>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-2.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
        <div>
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-semibold text-[var(--foreground)]">
              Top Verified APY ({topApyPct.toFixed(2)}%)
            </span>
            <span className="rw-mono font-bold text-[var(--primary)]">
              +${Math.round(topReturn).toLocaleString("en-US")}
            </span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-[var(--radius-xs)] bg-[var(--card)]">
            <div
              key={`top-${deposit}-${months}`}
              className="rw-bar-glide h-full bg-[var(--primary)]"
              style={{ width: "100%" }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-[12px]">
            <span className="text-[var(--muted-foreground)]">
              National Average ({nationalAvgPct.toFixed(2)}%)
            </span>
            <span className="rw-mono font-semibold text-[var(--muted-foreground)]">
              +${Math.round(avgReturn).toLocaleString("en-US")}
            </span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-[var(--radius-xs)] bg-[var(--card)]">
            <div
              key={`avg-${deposit}-${months}`}
              className="rw-bar-glide h-full bg-[var(--rw-link-blue)]"
              style={{ width: `${avgBarPct}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
          <span className="text-[12.5px] font-semibold text-[var(--foreground)]">
            Extra Compound Earnings Captured
          </span>
          <span className="rw-mono text-[22px] font-bold text-[var(--primary)]">
            +${Math.round(advantage).toLocaleString("en-US")}
          </span>
        </div>
      </div>
    </section>
  );
}
