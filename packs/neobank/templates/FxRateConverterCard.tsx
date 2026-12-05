"use client";

import { useState } from "react";
import {
  ArrowsLeftRight,
  CheckCircle,
  Globe,
  Lightning,
  WarningCircle,
} from "@phosphor-icons/react";

export type FxCurrency = "USD" | "EUR" | "GBP" | "JPY";

export interface FxConversionResult {
  from: FxCurrency;
  to: FxCurrency;
  sourceAmount: number;
  targetAmount: number;
  rate: number;
}

export interface FxRateConverterCardProps {
  defaultFrom?: FxCurrency;
  defaultTo?: FxCurrency;
  defaultAmount?: number;
  showInterbankSpread?: boolean;
  balances?: Partial<Record<FxCurrency, number>>;
  onConvert?: (result: FxConversionResult) => void;
}

const RATES_PER_USD: Record<FxCurrency, number> = {
  USD: 1,
  EUR: 0.9184,
  GBP: 0.7862,
  JPY: 152.4,
};

const SYMBOLS: Record<FxCurrency, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  JPY: "¥",
};

const CURRENCIES: FxCurrency[] = ["USD", "EUR", "GBP", "JPY"];

function formatAmount(amount: number, currency: FxCurrency): string {
  const digits = currency === "JPY" ? 0 : 2;
  return `${SYMBOLS[currency]}${amount.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
}

/**
 * Neobank live multi-currency interbank FX converter across USD, EUR, GBP, and JPY
 * with instant swap, optional spread breakdown, balance validation, and tabular figures.
 */
export function FxRateConverterCard({
  defaultFrom = "USD",
  defaultTo = "EUR",
  defaultAmount = 2500,
  showInterbankSpread = true,
  balances = { USD: 64200, EUR: 38450, GBP: 19820, JPY: 1420800 },
  onConvert,
}: FxRateConverterCardProps) {
  const [fromCurrency, setFromCurrency] = useState<FxCurrency>(defaultFrom);
  const [toCurrency, setToCurrency] = useState<FxCurrency>(defaultTo);
  const [amountInput, setAmountInput] = useState(String(defaultAmount));
  const [tickKey, setTickKey] = useState(0);
  const [confirmedText, setConfirmedText] = useState<string | null>(null);

  const numericAmount = Number(amountInput.replace(/,/g, ""));
  const validAmount = Number.isFinite(numericAmount) && numericAmount > 0 ? numericAmount : 0;
  const available = balances[fromCurrency] ?? 0;
  const exceedsBalance = validAmount > available;

  const rate = RATES_PER_USD[toCurrency] / RATES_PER_USD[fromCurrency];
  const converted = validAmount * rate;
  const retailBankFee = validAmount * 0.032;

  function handleSwap() {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setTickKey((k) => k + 1);
    setConfirmedText(null);
  }

  function handleCommit() {
    if (validAmount <= 0 || exceedsBalance) return;
    const payload: FxConversionResult = {
      from: fromCurrency,
      to: toCurrency,
      sourceAmount: validAmount,
      targetAmount: converted,
      rate,
    };
    onConvert?.(payload);
    setConfirmedText(
      `Converted ${formatAmount(validAmount, fromCurrency)} → ${formatAmount(converted, toCurrency)}`
    );
  }

  return (
    <section
      aria-label="Multi-currency interbank FX converter"
      className="nb-panel p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-[var(--accent)]" weight="bold" aria-hidden="true" />
          <h3 className="text-[15px] font-semibold text-[var(--foreground)]">
            Interbank FX Desk
          </h3>
        </div>
        <span
          key={tickKey}
          className="nb-fx-tick nb-mono inline-flex items-center gap-1.5 rounded-full border border-[var(--nb-emerald-border)] bg-[var(--nb-emerald-wash)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--highlight)]"
        >
          <Lightning className="h-3 w-3" weight="fill" aria-hidden="true" />
          1 {fromCurrency} = {rate.toFixed(toCurrency === "JPY" ? 2 : 4)} {toCurrency}
        </span>
      </div>

      <div className="mt-4 space-y-2.5">
        <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--nb-panel-inset)] p-3.5">
          <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--muted-foreground)]">
            <label htmlFor="nb-fx-source-input" className="nb-mono uppercase tracking-[0.06em]">
              You convert
            </label>
            <span className="nb-mono">Available: {formatAmount(available, fromCurrency)}</span>
          </div>

          <div className="mt-2 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {CURRENCIES.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    if (code === toCurrency) setToCurrency(fromCurrency);
                    setFromCurrency(code);
                    setTickKey((k) => k + 1);
                    setConfirmedText(null);
                  }}
                  aria-pressed={fromCurrency === code}
                  className={`nb-mono rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    fromCurrency === code
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <input
              id="nb-fx-source-input"
              type="text"
              inputMode="decimal"
              value={amountInput}
              onChange={(e) => {
                setAmountInput(e.target.value);
                setConfirmedText(null);
              }}
              aria-invalid={exceedsBalance}
              className="nb-mono w-32 bg-transparent text-right text-[20px] font-semibold text-[var(--foreground)] outline-none"
            />
          </div>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleSwap}
            aria-label={`Swap ${fromCurrency} and ${toCurrency}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--input)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--nb-surface-hover)]"
          >
            <ArrowsLeftRight className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--nb-panel-inset)] p-3.5">
          <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--muted-foreground)]">
            <span className="nb-mono uppercase tracking-[0.06em]">Recipient vault gets</span>
            <span className="nb-mono text-[var(--highlight)]">Instant settlement</span>
          </div>

          <div className="mt-2 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {CURRENCIES.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    if (code === fromCurrency) setFromCurrency(toCurrency);
                    setToCurrency(code);
                    setTickKey((k) => k + 1);
                    setConfirmedText(null);
                  }}
                  aria-pressed={toCurrency === code}
                  className={`nb-mono rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    toCurrency === code
                      ? "bg-[var(--nb-surface-active)] text-[var(--foreground)]"
                      : "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <span
              key={`${tickKey}-${converted.toFixed(2)}`}
              className="nb-fx-tick nb-mono text-right text-[20px] font-semibold text-[var(--highlight)]"
            >
              {formatAmount(converted, toCurrency)}
            </span>
          </div>
        </div>
      </div>

      {showInterbankSpread && (
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[11.5px] text-[var(--muted-foreground)]">
          <span className="nb-mono">Metal spread: 0.0 bps (weekday)</span>
          <span className="nb-mono text-[var(--highlight)]">
            Est. bank fee saved: {formatAmount(retailBankFee, fromCurrency)}
          </span>
        </div>
      )}

      {exceedsBalance && (
        <div
          role="alert"
          className="mt-3 flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--nb-rose-border)] bg-[var(--nb-rose-wash)] px-3 py-2 text-[12px] text-[var(--destructive)]"
        >
          <WarningCircle className="h-4 w-4 shrink-0" weight="fill" aria-hidden="true" />
          <span>Amount exceeds available {fromCurrency} balance.</span>
        </div>
      )}

      {confirmedText && (
        <div
          role="status"
          className="nb-pill-spring mt-3 flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--nb-emerald-border)] bg-[var(--nb-emerald-wash)] px-3 py-2 text-[12px] text-[var(--highlight)]"
        >
          <CheckCircle className="h-4 w-4 shrink-0" weight="fill" aria-hidden="true" />
          <span className="nb-mono">{confirmedText}</span>
        </div>
      )}

      <button
        type="button"
        disabled={validAmount <= 0 || exceedsBalance}
        onClick={handleCommit}
        className="nb-btn-primary mt-4 h-11 w-full px-5 text-[14px] disabled:opacity-45"
      >
        Convert {fromCurrency} to {toCurrency}
      </button>
    </section>
  );
}
