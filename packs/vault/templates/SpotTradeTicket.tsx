"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle, Lightning, Warning, X } from "@phosphor-icons/react";

export type OrderSide = "buy" | "sell";
export type OrderType = "limit" | "market" | "stop-limit";

export interface ExecutedOrderReceipt {
  id: string;
  side: OrderSide;
  type: OrderType;
  pair: string;
  price: number;
  amount: number;
  notional: number;
  fee: number;
}

export interface SpotTradeTicketProps {
  pair?: string;
  baseSymbol?: string;
  quoteSymbol?: string;
  markPrice?: number;
  selectedPrice?: number | null;
  availableQuote?: number;
  availableBase?: number;
  makerFeeRate?: number;
  takerFeeRate?: number;
  onSubmitOrder?: (receipt: ExecutedOrderReceipt) => void;
}

const ALLOCATION_PRESETS = [25, 50, 75, 100] as const;

/**
 * Zero-latency Vault institutional spot trade ticket with Buy/Sell polarity lock,
 * ticket-tab-shift order type tabs, quick balance allocation presets, live fee/notional
 * math in tabular-nums, and an accessible order-fill-toast receipt banner.
 */
export function SpotTradeTicket({
  pair = "BTC/USDT",
  baseSymbol = "BTC",
  quoteSymbol = "USDT",
  markPrice = 94280.5,
  selectedPrice = null,
  availableQuote = 48250.0,
  availableBase = 0.85,
  makerFeeRate = 0.0002,
  takerFeeRate = 0.0005,
  onSubmitOrder,
}: SpotTradeTicketProps) {
  const [side, setSide] = useState<OrderSide>("buy");
  const [orderType, setOrderType] = useState<OrderType>("limit");
  const [priceInput, setPriceInput] = useState(markPrice.toFixed(2));
  const [stopInput, setStopInput] = useState((markPrice * 0.995).toFixed(2));
  const [amountInput, setAmountInput] = useState("0.1500");
  const [activePct, setActivePct] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ExecutedOrderReceipt | null>(null);

  useEffect(() => {
    if (selectedPrice != null && Number.isFinite(selectedPrice)) {
      setPriceInput(selectedPrice.toFixed(2));
      setOrderType("limit");
      setErrorMsg(null);
    }
  }, [selectedPrice]);

  const effectivePrice =
    orderType === "market" ? markPrice : Number.parseFloat(priceInput) || 0;
  const parsedAmount = Number.parseFloat(amountInput) || 0;
  const notional = effectivePrice * parsedAmount;
  const feeRate = orderType === "market" ? takerFeeRate : makerFeeRate;
  const estimatedFee = notional * feeRate;

  function applyPreset(pct: number) {
    setActivePct(pct);
    setErrorMsg(null);
    const ratio = pct / 100;
    if (side === "buy") {
      if (effectivePrice <= 0) return;
      const qty = (availableQuote * ratio) / effectivePrice;
      setAmountInput(qty.toFixed(4));
    } else {
      const qty = availableBase * ratio;
      setAmountInput(qty.toFixed(4));
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (orderType !== "market" && effectivePrice <= 0) {
      setErrorMsg(`Enter a valid limit price in ${quoteSymbol}.`);
      return;
    }
    if (parsedAmount <= 0) {
      setErrorMsg(
        `Enter an order quantity in ${baseSymbol} or select an allocation preset.`
      );
      return;
    }
    if (side === "buy" && notional > availableQuote) {
      setErrorMsg(
        `Order notional (${notional.toFixed(2)} ${quoteSymbol}) exceeds available balance (${availableQuote.toFixed(2)} ${quoteSymbol}).`
      );
      return;
    }
    if (side === "sell" && parsedAmount > availableBase) {
      setErrorMsg(
        `Sell quantity (${parsedAmount.toFixed(4)} ${baseSymbol}) exceeds available balance (${availableBase.toFixed(4)} ${baseSymbol}).`
      );
      return;
    }

    const nextReceipt: ExecutedOrderReceipt = {
      id: `ORD-${String(Math.floor(10000 + Math.random() * 89999))}-${baseSymbol}`,
      side,
      type: orderType,
      pair,
      price: effectivePrice,
      amount: parsedAmount,
      notional,
      fee: estimatedFee,
    };
    setReceipt(nextReceipt);
    onSubmitOrder?.(nextReceipt);
  }

  return (
    <section
      aria-label={`${pair} spot order ticket`}
      className="vt-module flex flex-col p-3.5"
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--border)]">
        <div className="flex items-center gap-1.5">
          <Lightning
            className="h-3.5 w-3.5 text-[var(--vt-gold-ink)]"
            weight="fill"
            aria-hidden="true"
          />
          <h2 className="text-[13px] font-semibold text-[var(--foreground)]">
            Spot Ticket
          </h2>
        </div>
        <span className="vt-tabular text-[11px] text-[var(--muted-foreground)]">
          Avail:{" "}
          <strong className="font-medium text-[var(--foreground)]">
            {side === "buy"
              ? `${availableQuote.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })} ${quoteSymbol}`
              : `${availableBase.toFixed(4)} ${baseSymbol}`}
          </strong>
        </span>
      </div>

      <div
        role="group"
        aria-label="Order side"
        className="mt-3 grid grid-cols-2 gap-1 rounded-[var(--radius-btn)] bg-[var(--secondary)] p-1 border border-[var(--border)]"
      >
        <button
          type="button"
          aria-pressed={side === "buy"}
          onClick={() => {
            setSide("buy");
            setActivePct(null);
            setErrorMsg(null);
          }}
          className={`rounded-[2px] py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
            side === "buy"
              ? "bg-[var(--vt-bid)] text-[var(--vt-on-bid)]"
              : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          }`}
        >
          Buy {baseSymbol}
        </button>
        <button
          type="button"
          aria-pressed={side === "sell"}
          onClick={() => {
            setSide("sell");
            setActivePct(null);
            setErrorMsg(null);
          }}
          className={`rounded-[2px] py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
            side === "sell"
              ? "bg-[var(--vt-ask)] text-[var(--vt-on-ask)]"
              : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          }`}
        >
          Sell {baseSymbol}
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Order execution type"
        className="mt-3 flex items-center gap-3 border-b border-[var(--border)]"
      >
        {(
          [
            { id: "limit", label: "Limit" },
            { id: "market", label: "Market" },
            { id: "stop-limit", label: "Stop-Limit" },
          ] as const
        ).map((tab) => {
          const selected = orderType === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setOrderType(tab.id);
                setErrorMsg(null);
              }}
              className={`relative pb-2 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                selected
                  ? "text-[var(--vt-gold-ink)]"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              {tab.label}
              {selected && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--primary)]"
                />
              )}
            </button>
          );
        })}
      </div>

      <form
        key={`${orderType}-${side}`}
        onSubmit={handleSubmit}
        className="vt-tab-shift mt-3 space-y-2.5"
        noValidate
      >
        {orderType === "stop-limit" && (
          <div className="space-y-1">
            <label
              htmlFor="vt-stop-price"
              className="block text-[11px] font-medium text-[var(--muted-foreground)]"
            >
              Stop Trigger
            </label>
            <div className="flex items-center rounded-[var(--radius-btn)] border border-[var(--input)] bg-[var(--secondary)] px-2.5 py-1.5 focus-within:border-[var(--focus-ring)]">
              <input
                id="vt-stop-price"
                type="number"
                step="0.1"
                value={stopInput}
                onChange={(e) => setStopInput(e.target.value)}
                className="vt-tabular w-full bg-transparent text-xs text-[var(--foreground)] outline-none"
              />
              <span className="ml-2 font-mono text-[10.5px] text-[var(--muted-foreground)]">
                {quoteSymbol}
              </span>
            </div>
          </div>
        )}

        <div className="space-y-1">
          <label
            htmlFor="vt-order-price"
            className="block text-[11px] font-medium text-[var(--muted-foreground)]"
          >
            {orderType === "market" ? "Execution Price" : "Limit Price"}
          </label>
          <div className="flex items-center rounded-[var(--radius-btn)] border border-[var(--input)] bg-[var(--secondary)] px-2.5 py-1.5 focus-within:border-[var(--focus-ring)]">
            {orderType === "market" ? (
              <span className="vt-tabular w-full text-xs text-[var(--muted-foreground)]">
                Best Market (~{markPrice.toFixed(2)})
              </span>
            ) : (
              <input
                id="vt-order-price"
                type="number"
                step="0.1"
                value={priceInput}
                onChange={(e) => {
                  setPriceInput(e.target.value);
                  setErrorMsg(null);
                }}
                className="vt-tabular w-full bg-transparent text-xs text-[var(--foreground)] outline-none"
              />
            )}
            <span className="ml-2 font-mono text-[10.5px] text-[var(--muted-foreground)]">
              {quoteSymbol}
            </span>
          </div>
        </div>

        <div className="space-y-1">
          <label
            htmlFor="vt-order-amount"
            className="block text-[11px] font-medium text-[var(--muted-foreground)]"
          >
            Amount
          </label>
          <div className="flex items-center rounded-[var(--radius-btn)] border border-[var(--input)] bg-[var(--secondary)] px-2.5 py-1.5 focus-within:border-[var(--focus-ring)]">
            <input
              id="vt-order-amount"
              type="number"
              step="0.0001"
              value={amountInput}
              onChange={(e) => {
                setAmountInput(e.target.value);
                setActivePct(null);
                setErrorMsg(null);
              }}
              aria-invalid={Boolean(errorMsg)}
              className="vt-tabular w-full bg-transparent text-xs text-[var(--foreground)] outline-none"
            />
            <span className="ml-2 font-mono text-[10.5px] text-[var(--muted-foreground)]">
              {baseSymbol}
            </span>
          </div>
        </div>

        <div
          role="group"
          aria-label="Balance allocation presets"
          className="grid grid-cols-4 gap-1.5"
        >
          {ALLOCATION_PRESETS.map((pct) => (
            <button
              key={pct}
              type="button"
              onClick={() => applyPreset(pct)}
              className={`vt-tabular rounded-[var(--radius-btn)] border py-1 text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                activePct === pct
                  ? "border-[var(--primary)] bg-[var(--accent-wash)] text-[var(--foreground)]"
                  : "border-[var(--border)] bg-[var(--secondary)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              {pct}%
            </button>
          ))}
        </div>

        <div className="space-y-1 rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--secondary)] px-2.5 py-2 text-[11px]">
          <div className="flex items-center justify-between">
            <span className="text-[var(--muted-foreground)]">Est. Total</span>
            <span className="vt-tabular font-medium text-[var(--foreground)]">
              {notional.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{" "}
              {quoteSymbol}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[var(--muted-foreground)]">
              Est. Fee ({(feeRate * 100).toFixed(2)}%)
            </span>
            <span className="vt-tabular text-[var(--muted-foreground)]">
              {estimatedFee.toFixed(2)} {quoteSymbol}
            </span>
          </div>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-[var(--radius-btn)] border border-[var(--destructive-border)] bg-[var(--destructive-wash)] px-2.5 py-2 text-[11px] text-[var(--destructive)]"
          >
            <Warning className="h-3.5 w-3.5 shrink-0 mt-0.5" weight="fill" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        <button
          type="submit"
          className={`w-full py-2.5 text-xs font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
            side === "buy" ? "vt-btn-bid" : "vt-btn-ask"
          }`}
        >
          {side === "buy" ? `Place Buy ${baseSymbol}` : `Place Sell ${baseSymbol}`}
        </button>
      </form>

      <div aria-live="polite" className="mt-2.5">
        {receipt && (
          <div className="vt-fill-toast flex items-start justify-between gap-2 rounded-[var(--radius-btn)] border border-[var(--success-border)] bg-[var(--success-wash)] px-2.5 py-2 text-[11px]">
            <div className="flex items-start gap-1.5 min-w-0">
              <CheckCircle
                className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[var(--success)]"
                weight="fill"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="font-semibold text-[var(--foreground)]">
                  Filled · {receipt.side.toUpperCase()} {receipt.amount.toFixed(4)}{" "}
                  {baseSymbol}
                </p>
                <p className="vt-tabular text-[10.5px] text-[var(--muted-foreground)] truncate">
                  {receipt.id} @ {receipt.price.toFixed(2)} {quoteSymbol}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setReceipt(null)}
              aria-label="Dismiss order receipt"
              className="rounded-[2px] p-0.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
