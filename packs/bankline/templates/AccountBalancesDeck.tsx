"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CreditCard,
  Eye,
  EyeSlash,
  PiggyBank,
  TrendUp,
  Wallet,
} from "@phosphor-icons/react";
import { Sparkline } from "./Sparkline";
import { StatusBadge } from "./StatusBadge";

export interface BankAccountSummary {
  id: string;
  name: string;
  kind: "checking" | "savings" | "card";
  maskedNumber: string;
  fullNumber: string;
  balance: number;
  secondaryLabel: string;
  apy?: number;
  trend: number[];
  status: "insured" | "posted" | "pending";
}

export interface AccountBalancesDeckProps {
  accounts?: BankAccountSummary[];
  currency?: "USD" | "GBP";
  masked?: boolean;
  onToggleMask?: () => void;
  onSelectAccount?: (accountId: string) => void;
  onOpenAccount?: () => void;
}

const DEFAULT_ACCOUNTS: BankAccountSummary[] = [
  {
    id: "chk-4812",
    name: "Total Checking",
    kind: "checking",
    maskedNumber: "•••• 4812",
    fullNumber: "0041-8892-4812",
    balance: 14820.5,
    secondaryLabel: "Available today · $0.00 pending",
    trend: [11200, 12450, 11900, 13680, 14120, 14820],
    status: "insured",
  },
  {
    id: "sav-9104",
    name: "Premier Savings",
    kind: "savings",
    maskedNumber: "•••• 9104",
    fullNumber: "0041-7710-9104",
    balance: 48650.0,
    secondaryLabel: "4.35% APY · Paid monthly",
    apy: 4.35,
    trend: [41200, 43100, 44900, 46200, 47550, 48650],
    status: "insured",
  },
  {
    id: "crd-3319",
    name: "Platinum Rewards Card",
    kind: "card",
    maskedNumber: "•••• 3319",
    fullNumber: "4821-0094-3319",
    balance: 1428.75,
    secondaryLabel: "Statement due Dec 22 · 42,600 pts",
    trend: [1820, 1650, 2140, 1590, 1710, 1428],
    status: "posted",
  },
];

function formatMoney(amount: number, currency: "USD" | "GBP"): string {
  const rate = currency === "GBP" ? 0.79 : 1;
  const symbol = currency === "GBP" ? "£" : "$";
  return `${symbol}${(amount * rate).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Bankline checking, savings, and card balance deck paired with an interactive
 * APY interest projection calculator. 100% CSS-variable driven with tabular numerals.
 */
export function AccountBalancesDeck({
  accounts = DEFAULT_ACCOUNTS,
  currency = "USD",
  masked: controlledMasked,
  onToggleMask,
  onSelectAccount,
  onOpenAccount,
}: AccountBalancesDeckProps) {
  const [internalMasked, setInternalMasked] = useState(true);
  const [depositBase, setDepositBase] = useState(35000);
  const [apyRate, setApyRate] = useState(4.35);

  const isMasked = controlledMasked ?? internalMasked;
  const handleToggleMask = () => {
    if (onToggleMask) {
      onToggleMask();
    } else {
      setInternalMasked((prev) => !prev);
    }
  };

  const totalCash = accounts
    .filter((acc) => acc.kind !== "card")
    .reduce((sum, acc) => sum + acc.balance, 0);

  const annualInterest = depositBase * (apyRate / 100);
  const monthlyInterest = annualInterest / 12;

  return (
    <section aria-label="Account balances and APY estimator" className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: "var(--bk-blue-link)" }}
          >
            Household Liquidity
          </p>
          <div className="mt-1 flex flex-wrap items-baseline gap-3">
            <h2 className="bk-mono bk-balance-settle text-3xl font-semibold tracking-tight">
              {formatMoney(totalCash, currency)}
            </h2>
            <span className="text-xs font-medium" style={{ color: "var(--muted-foreground)" }}>
              Combined checking &amp; savings
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleMask}
            className="bk-btn-outline px-3 py-2 text-xs"
          >
            {isMasked ? (
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <EyeSlash className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{isMasked ? "Show full digits" : "Mask digits"}</span>
          </button>

          {onOpenAccount && (
            <button
              type="button"
              onClick={onOpenAccount}
              className="bk-btn-open px-3.5 py-2 text-xs"
            >
              <span>Open Premier Savings</span>
              <ArrowUpRight className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* 3-Up Account Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {accounts.map((acc, idx) => (
          <article
            key={acc.id}
            style={{ ["--bk-stagger" as string]: `${idx * 45}ms` }}
            className={`bk-card bk-card-elevate flex flex-col justify-between p-5 ${
              acc.kind === "savings" ? "bk-card-featured" : ""
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="inline-flex h-9 w-9 items-center justify-center"
                    style={{
                      backgroundColor:
                        acc.kind === "savings" ? "var(--bk-green-wash)" : "var(--bk-blue-wash)",
                      color: acc.kind === "savings" ? "var(--highlight)" : "var(--bk-blue-link)",
                      borderRadius: "var(--radius-xs)",
                    }}
                  >
                    {acc.kind === "checking" && <Wallet className="h-4 w-4" weight="bold" aria-hidden="true" />}
                    {acc.kind === "savings" && <PiggyBank className="h-4 w-4" weight="bold" aria-hidden="true" />}
                    {acc.kind === "card" && <CreditCard className="h-4 w-4" weight="bold" aria-hidden="true" />}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">{acc.name}</h3>
                    <p className="bk-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
                      {isMasked ? acc.maskedNumber : acc.fullNumber}
                    </p>
                  </div>
                </div>
                <StatusBadge status={acc.status} compact />
              </div>

              <div className="mt-4">
                <div className="bk-mono bk-balance-settle text-2xl font-semibold tracking-tight">
                  {formatMoney(acc.balance, currency)}
                </div>
                <p className="mt-1 text-xs" style={{ color: "var(--muted-foreground)" }}>
                  {acc.secondaryLabel}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-3 border-t pt-3" style={{ borderColor: "var(--border)" }}>
              <Sparkline
                data={acc.trend}
                label={`${acc.name} 6-month balance trend`}
                unit={currency}
                height={34}
                series={acc.kind === "savings" ? 2 : acc.kind === "card" ? 4 : 1}
              />
              {onSelectAccount && (
                <button
                  type="button"
                  onClick={() => onSelectAccount(acc.id)}
                  className="inline-flex items-center gap-1 text-xs font-semibold"
                  style={{ color: "var(--bk-blue-link)" }}
                >
                  <span>Inspect statements</span>
                  <ArrowUpRight className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
                </button>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Interactive APY Yield Estimator */}
      <div
        className="bk-card p-5"
        style={{ backgroundColor: "var(--surface)" }}
      >
        <div className="grid gap-5 md:grid-cols-12 md:items-center">
          <div className="space-y-2 md:col-span-7">
            <div className="flex items-center gap-2">
              <TrendUp className="h-4 w-4" style={{ color: "var(--highlight)" }} weight="bold" aria-hidden="true" />
              <h3 className="text-sm font-semibold">Premier Savings APY Yield Estimator</h3>
            </div>
            <label className="block text-xs" style={{ color: "var(--muted-foreground)" }}>
              Simulated savings deposit:{" "}
              <span className="bk-mono font-semibold" style={{ color: "var(--foreground)" }}>
                {formatMoney(depositBase, currency)}
              </span>
            </label>
            <input
              type="range"
              min={5000}
              max={150000}
              step={2500}
              value={depositBase}
              onChange={(event) => setDepositBase(Number(event.target.value))}
              aria-label="Simulated savings deposit amount"
              className="w-full accent-[var(--highlight)]"
            />
            <div className="flex flex-wrap gap-2 pt-1">
              {[3.85, 4.35, 4.75].map((tierApy) => {
                const active = apyRate === tierApy;
                return (
                  <button
                    key={tierApy}
                    type="button"
                    onClick={() => setApyRate(tierApy)}
                    className="bk-mono border px-2.5 py-1 text-xs font-medium"
                    style={{
                      borderRadius: "var(--radius-xs)",
                      borderColor: active ? "var(--highlight)" : "var(--border)",
                      backgroundColor: active ? "var(--bk-green-wash)" : "var(--card)",
                      color: active ? "var(--highlight)" : "var(--foreground)",
                    }}
                  >
                    {tierApy.toFixed(2)}% APY
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="grid grid-cols-2 gap-3 border p-4 md:col-span-5"
            style={{
              backgroundColor: "var(--card)",
              borderColor: "var(--border)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            <div>
              <div className="text-[11px] font-medium" style={{ color: "var(--muted-foreground)" }}>
                Projected 12-mo Interest
              </div>
              <div className="bk-mono mt-1 text-lg font-semibold" style={{ color: "var(--highlight)" }}>
                +{formatMoney(annualInterest, currency)}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-medium" style={{ color: "var(--muted-foreground)" }}>
                Monthly Accrual
              </div>
              <div className="bk-mono mt-1 text-lg font-semibold">
                +{formatMoney(monthlyInterest, currency)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
