"use client";

import { useState } from "react";
import { Bank, CheckCircle, CurrencyDollar } from "@phosphor-icons/react";

export interface PayoutRecord {
  id: string;
  product: string;
  range: "7d" | "30d";
  sales: number;
  grossUsd: number;
}

const RECORDS: PayoutRecord[] = [
  { id: "po_01", product: "3D Geometry Pack · 140 Assets", range: "7d", sales: 48, grossUsd: 1392 },
  { id: "po_02", product: "CLI Starter Boilerplate v4", range: "7d", sales: 22, grossUsd: 1078 },
  { id: "po_03", product: "Tape Synth One-Shot Kit", range: "30d", sales: 114, grossUsd: 2166 },
  { id: "po_04", product: "Vector Wireframe Kit PRO", range: "30d", sales: 61, grossUsd: 2989 },
];

/**
 * Interactive neo-brutalist creator payout & fee ledger with timeframe filter,
 * 10% platform fee calculator, and one-tap payout trigger.
 */
export function CreatorPayoutLedger({
  records = RECORDS,
}: {
  records?: PayoutRecord[];
} = {}) {
  const [range, setRange] = useState<"7d" | "30d" | "All">("All");
  const [payoutSent, setPayoutSent] = useState(false);

  const visible = records.filter((r) => range === "All" || r.range === range);
  const gross = visible.reduce((sum, r) => sum + r.grossUsd, 0);
  const fees = Math.round(gross * 0.1);
  const net = gross - fees;

  return (
    <section
      aria-label="Creator Payout Ledger"
      className="rounded-[var(--radius-card)] border-2 border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--ar-shadow-card)] overflow-hidden"
    >
      {/* Summary Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--border)] bg-[var(--highlight)] text-[var(--highlight-foreground)] px-4 py-3.5">
        <div>
          <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider">
            Available Net Balance
          </div>
          <div className="flex items-center gap-1 text-2xl font-black tracking-tight tabular-nums">
            <CurrencyDollar aria-hidden="true" className="h-5 w-5" weight="bold" />
            <span>{net.toLocaleString("en-US")}.00</span>
          </div>
        </div>

        <div className="flex items-center gap-2" role="group" aria-label="Payout timeframe">
          {(["7d", "30d", "All"] as const).map((r) => {
            const active = range === r;
            return (
              <button
                key={r}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setRange(r);
                  setPayoutSent(false);
                }}
                className={`rounded-full border-2 border-[var(--highlight-foreground)] px-3 py-1 font-mono text-xs font-bold cursor-pointer transition-colors ${
                  active
                    ? "bg-[var(--ar-pop-chip-bg)] text-[var(--ar-pop-chip-fg)]"
                    : "bg-[var(--ar-pop-surface)] text-[var(--highlight-foreground)] hover:bg-[var(--accent)]"
                }`}
              >
                {r}
              </button>
            );
          })}
        </div>
      </div>

      {/* Breakdown Table */}
      <div className="overflow-x-auto bg-[var(--background)] text-[var(--foreground)]">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b-2 border-[var(--border)] font-mono text-[10.5px] uppercase text-[var(--muted-foreground)]">
              <th scope="col" className="px-4 py-2.5">Product</th>
              <th scope="col" className="px-3 py-2.5 text-right">Sales</th>
              <th scope="col" className="px-3 py-2.5 text-right">Gross</th>
              <th scope="col" className="px-4 py-2.5 text-right">Net (90%)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {visible.map((row) => (
              <tr key={row.id} className="hover:bg-[var(--surface)] transition-colors">
                <td className="px-4 py-2.5 font-semibold">{row.product}</td>
                <td className="px-3 py-2.5 text-right font-mono tabular-nums">{row.sales}</td>
                <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                  ${row.grossUsd.toLocaleString("en-US")}
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold tabular-nums">
                  ${Math.round(row.grossUsd * 0.9).toLocaleString("en-US")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Payout Action */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs">
        <div className="font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
          GROSS ${gross.toLocaleString("en-US")} · PLATFORM 10% (-${fees.toLocaleString("en-US")})
        </div>
        <button
          type="button"
          aria-live="polite"
          onClick={() => setPayoutSent(true)}
          className={`inline-flex items-center gap-1.5 rounded-[var(--radius)] border-2 border-[var(--border)] px-3.5 py-1.5 font-mono text-xs font-bold shadow-[var(--ar-shadow-pill)] transition-transform active:translate-x-[1px] active:translate-y-[1px] cursor-pointer ${
            payoutSent
              ? "bg-[var(--success)] text-[var(--success-foreground)]"
              : "bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--highlight)] hover:text-[var(--highlight-foreground)]"
          }`}
        >
          {payoutSent ? (
            <CheckCircle aria-hidden="true" className="h-4 w-4" weight="fill" />
          ) : (
            <Bank aria-hidden="true" className="h-4 w-4" weight="bold" />
          )}
          <span>{payoutSent ? `Sent $${net.toLocaleString("en-US")}` : "Request Payout"}</span>
        </button>
      </div>
    </section>
  );
}
