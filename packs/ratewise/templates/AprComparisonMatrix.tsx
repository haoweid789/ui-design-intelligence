"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Medal, Scales, Star } from "@phosphor-icons/react";

export interface RateProductItem {
  id: string;
  institution: string;
  accountName: string;
  apyPct: number;
  minDeposit: number;
  monthlyFee: number;
  rating: number;
  compounding: string;
  tag?: string;
}

export interface AprComparisonMatrixProps {
  products?: RateProductItem[];
  depositAmount?: number;
  termMonths?: number;
  showEffectiveBreakdown?: boolean;
  onSelectOffer?: (item: RateProductItem) => void;
}

const DEFAULT_PRODUCTS: RateProductItem[] = [
  {
    id: "arbor-hysa",
    institution: "Arbor Direct",
    accountName: "Premier High-Yield Savings",
    apyPct: 5.15,
    minDeposit: 0,
    monthlyFee: 0,
    rating: 4.9,
    compounding: "Daily compounding",
    tag: "Editor Top Pick",
  },
  {
    id: "northstar-vault",
    institution: "Northstar Vault",
    accountName: "Reserve Online Savings",
    apyPct: 5.05,
    minDeposit: 500,
    monthlyFee: 0,
    rating: 4.8,
    compounding: "Daily compounding",
    tag: "No Fee Tier",
  },
  {
    id: "kestrel-fed",
    institution: "Kestrel Federal",
    accountName: "Member Advantage Yield",
    apyPct: 4.92,
    minDeposit: 100,
    monthlyFee: 0,
    rating: 4.7,
    compounding: "Monthly compounding",
  },
  {
    id: "veridian-online",
    institution: "Veridian Online",
    accountName: "Plus Cash Savings",
    apyPct: 4.85,
    minDeposit: 1000,
    monthlyFee: 5,
    rating: 4.5,
    compounding: "Monthly compounding",
  },
];

type SortKey = "net" | "apy" | "rating" | "min";

function calcProjectedNet(apyPct: number, deposit: number, months: number, monthlyFee: number): number {
  const gross = deposit * (Math.pow(1 + apyPct / 100 / 12, months) - 1);
  return Math.max(0, gross - monthlyFee * months);
}

/**
 * Ratewise hairline-ruled side-by-side institution comparison matrix with live
 * compound yield calculation, sorting controls, effective APR fee breakdown, and pin tray.
 */
export function AprComparisonMatrix({
  products = DEFAULT_PRODUCTS,
  depositAmount = 25000,
  termMonths = 12,
  showEffectiveBreakdown = true,
  onSelectOffer,
}: AprComparisonMatrixProps) {
  const [sortBy, setSortBy] = useState<SortKey>("net");
  const [pinnedIds, setPinnedIds] = useState<string[]>([products[0]?.id ?? ""]);

  const ranked = useMemo(() => {
    const withCalc = products.map((p) => {
      const net = calcProjectedNet(p.apyPct, depositAmount, termMonths, p.monthlyFee);
      const effectiveApy =
        depositAmount > 0 ? (net / depositAmount) * (12 / Math.max(1, termMonths)) * 100 : p.apyPct;
      return { ...p, net, effectiveApy };
    });
    return withCalc.sort((a, b) => {
      if (sortBy === "apy") return b.apyPct - a.apyPct;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "min") return a.minDeposit - b.minDeposit;
      return b.net - a.net;
    });
  }, [products, depositAmount, termMonths, sortBy]);

  function togglePin(id: string) {
    setPinnedIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : prev.length >= 3
          ? [...prev.slice(1), id]
          : [...prev, id]
    );
  }

  return (
    <section aria-label="Side-by-side APR and APY comparison matrix" className="rw-panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-5 py-3.5">
        <div className="flex items-center gap-2">
          <Scales className="h-4 w-4 text-[var(--primary)]" weight="bold" aria-hidden="true" />
          <h2 className="rw-display text-[16px] text-[var(--foreground)]">
            Verified Rate Comparison Matrix
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Sort comparison rows">
          {(
            [
              ["net", "Highest Net Return"],
              ["apy", "Headline APY"],
              ["rating", "Editor Score"],
              ["min", "Lowest Min"],
            ] as Array<[SortKey, string]>
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={sortBy === key}
              onClick={() => setSortBy(key)}
              className={`rounded-[var(--radius)] px-2.5 py-1 text-[11.5px] font-semibold transition-colors ${
                sortBy === key
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                  : "border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-[var(--border)]">
        {ranked.map((row, idx) => {
          const isTop = idx === 0;
          const isPinned = pinnedIds.includes(row.id);
          return (
            <div
              key={row.id}
              className="rw-rank-settle grid grid-cols-1 items-center gap-4 px-5 py-4 transition-colors hover:bg-[var(--rw-surface-hover)] md:grid-cols-[minmax(0,1.6fr)_130px_140px_160px_auto]"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rw-display text-[15.5px] text-[var(--foreground)]">
                    {row.institution}
                  </span>
                  {isTop && (
                    <span className="rw-badge-pop rw-mono inline-flex items-center gap-1 rounded-[var(--radius-xs)] border border-[var(--rw-spruce-border)] bg-[var(--rw-surface-mint-100)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--primary)]">
                      <Medal className="h-3 w-3" weight="fill" aria-hidden="true" />
                      #1 Projected Return
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-[13px] text-[var(--muted-foreground)]">
                  {row.accountName}
                </p>
                {showEffectiveBreakdown && (
                  <p className="rw-mono mt-1 text-[11px] text-[var(--muted-foreground)]">
                    {row.compounding} · Fee ${row.monthlyFee}/mo · Effective{" "}
                    <strong className="text-[var(--foreground)]">
                      {row.effectiveApy.toFixed(2)}% net APY
                    </strong>
                  </p>
                )}
              </div>

              <div>
                <span className="rw-mono block text-[10px] uppercase tracking-[0.07em] text-[var(--muted-foreground)]">
                  Editor Rating
                </span>
                <span className="rw-mono mt-1 inline-flex items-center gap-1 text-[13.5px] font-bold text-[var(--foreground)]">
                  <Star className="h-3.5 w-3.5 text-[var(--primary)]" weight="fill" aria-hidden="true" />
                  {row.rating.toFixed(1)} / 5
                </span>
              </div>

              <div>
                <span className="rw-mono block text-[10px] uppercase tracking-[0.07em] text-[var(--muted-foreground)]">
                  Headline APY
                </span>
                <span className="rw-mono mt-0.5 block text-[20px] font-bold text-[var(--primary)]">
                  {row.apyPct.toFixed(2)}%
                </span>
                <span className="rw-mono text-[11px] text-[var(--muted-foreground)]">
                  Min ${row.minDeposit.toLocaleString("en-US")}
                </span>
              </div>

              <div>
                <span className="rw-mono block text-[10px] uppercase tracking-[0.07em] text-[var(--muted-foreground)]">
                  Est. {termMonths}m Net Yield
                </span>
                <span className="rw-mono mt-0.5 block text-[18px] font-bold text-[var(--foreground)]">
                  +${Math.round(row.net).toLocaleString("en-US")}
                </span>
                <span className="rw-mono text-[11px] text-[var(--muted-foreground)]">
                  on ${depositAmount.toLocaleString("en-US")}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-pressed={isPinned}
                  onClick={() => togglePin(row.id)}
                  className="rw-btn-outline h-9 px-3 text-[12px]"
                >
                  {isPinned && <Check className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />}
                  <span>{isPinned ? "Pinned" : "Pin"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectOffer?.(row)}
                  className="rw-btn-primary h-9 px-3.5 text-[12.5px]"
                >
                  <span>Inspect</span>
                  <ArrowUpRight className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {pinnedIds.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--rw-panel-inset)] px-5 py-2.5 text-[12px]">
          <span className="rw-mono text-[var(--muted-foreground)]">
            Pinned for side-by-side review ({pinnedIds.length}/3):{" "}
            <strong className="text-[var(--foreground)]">
              {ranked
                .filter((r) => pinnedIds.includes(r.id))
                .map((r) => `${r.institution} (${r.apyPct.toFixed(2)}%)`)
                .join(" · ")}
            </strong>
          </span>
          <button
            type="button"
            onClick={() => setPinnedIds([])}
            className="rw-mono text-[11px] font-semibold text-[var(--rw-link-blue)] underline"
          >
            Clear pins
          </button>
        </div>
      )}
    </section>
  );
}
