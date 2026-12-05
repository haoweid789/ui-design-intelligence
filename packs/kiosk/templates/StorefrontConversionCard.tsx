"use client";

import { useId, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle,
  CreditCard,
  Minus,
  Plus,
  ShieldCheck,
  Tag,
} from "@phosphor-icons/react";

/**
 * Interactive Kiosk commerce checkout & obsidian-teal conversion metric pair
 * bound strictly to semantic CSS variables for Dark Editorial & Light Checkout parity.
 */
export function StorefrontConversionCard() {
  const [qty, setQty] = useState(2);
  const [promoInput, setPromoInput] = useState("KIOSK20");
  const [promoApplied, setPromoApplied] = useState(true);
  const [checkedOut, setCheckedOut] = useState(false);
  const promoFieldId = useId();

  const unitPrice = 48;
  const subtotal = qty * unitPrice;
  const discount = promoApplied ? Math.round(subtotal * 0.2) : 0;
  const total = subtotal - discount;

  function applyPromo(e: FormEvent) {
    e.preventDefault();
    setPromoApplied(promoInput.trim().toUpperCase() === "KIOSK20");
  }

  return (
    <section
      aria-label="Express Checkout and Conversion Summary"
      className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-4 rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] p-4 sm:p-5"
    >
      {/* Express Checkout Panel */}
      <div className="rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] p-4 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
              Fast Checkout
            </span>
            <h3 className="text-base font-semibold tracking-tight text-[var(--foreground)]">
              Modular Leather Tote
            </h3>
          </div>
          <span className="rounded-full bg-[var(--accent-wash)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
            In Stock
          </span>
        </div>

        <div className="flex items-center justify-between rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
          <div>
            <div className="text-xs font-medium text-[var(--foreground)]">
              Quantity · Espresso Finish
            </div>
            <div className="font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
              ${unitPrice}.00 each
            </div>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] p-1 text-[var(--foreground)] hover:border-[var(--primary)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
            >
              <Minus className="h-3 w-3" aria-hidden="true" />
            </button>
            <span className="w-6 text-center font-semibold text-[var(--foreground)]">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(10, q + 1))}
              aria-label="Increase quantity"
              className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] p-1 text-[var(--foreground)] hover:border-[var(--primary)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
            >
              <Plus className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>

        <form onSubmit={applyPromo} className="flex gap-2">
          <div className="relative flex-1">
            <label htmlFor={promoFieldId} className="sr-only">
              Discount code
            </label>
            <Tag
              className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[var(--muted-foreground)]"
              aria-hidden="true"
            />
            <input
              id={promoFieldId}
              type="text"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder="Discount code (try KIOSK20)"
              className="w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--surface)] pl-8 pr-3 py-1.5 font-mono text-xs uppercase text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--ring)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
            />
          </div>
          <button
            type="submit"
            className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] hover:border-[var(--primary)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
          >
            Apply
          </button>
        </form>

        <div className="space-y-1.5 border-t border-[var(--border)] pt-3 text-xs tabular-nums">
          <div className="flex justify-between text-[var(--muted-foreground)]">
            <span>Subtotal</span>
            <span className="font-mono">${subtotal}.00</span>
          </div>
          {promoApplied && (
            <div className="flex justify-between text-[var(--accent)]">
              <span>Promo (KIOSK20 -20%)</span>
              <span className="font-mono">-${discount}.00</span>
            </div>
          )}
          <div className="flex justify-between text-sm font-semibold text-[var(--foreground)] pt-1">
            <span>Total</span>
            <span className="font-mono">${total}.00</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setCheckedOut(true)}
          aria-live="polite"
          className="flex w-full items-center justify-center gap-2 rounded-[var(--radius)] bg-[var(--primary)] px-4 py-2.5 text-xs font-semibold text-[var(--primary-foreground)] hover:opacity-95 active:scale-[0.985] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
        >
          {checkedOut ? (
            <>
              <CheckCircle className="h-4 w-4" weight="fill" aria-hidden="true" />
              <span>Order #KSK-4092 Confirmed</span>
            </>
          ) : (
            <>
              <CreditCard className="h-4 w-4" aria-hidden="true" />
              <span>Express Pay · ${total}.00</span>
            </>
          )}
        </button>
      </div>

      {/* Obsidian-Teal Merchant Analytics Surface */}
      <div className="kk-teal-card p-5 flex flex-col justify-between space-y-5">
        <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-wider text-[var(--kk-panel-muted)]">
          <span>Checkout Conversion</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--kk-panel-accent-wash)] px-2 py-0.5 text-[var(--kk-panel-accent)] tabular-nums">
            +15.4% <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </span>
        </div>

        <div>
          <div className="text-4xl font-light tracking-[-0.03em] tabular-nums text-[var(--kk-panel-ink)]">
            98.7%
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--kk-panel-muted)]">
            One-tap wallet completion across 140+ currencies with zero third-party redirect lag.
          </p>
        </div>

        <div className="space-y-2 border-t border-[var(--kk-panel-border)] pt-3 font-mono text-[11px] text-[var(--kk-panel-muted)]">
          <div className="flex justify-between tabular-nums">
            <span>Median Pay Latency</span>
            <span className="text-[var(--kk-panel-accent)]">310 ms</span>
          </div>
          <div className="flex items-center gap-1.5 text-[10.5px] text-[var(--kk-panel-subtle)]">
            <ShieldCheck
              className="h-3.5 w-3.5 text-[var(--kk-panel-accent)]"
              weight="fill"
              aria-hidden="true"
            />
            <span>Tokenized PCI Level 1 Vault</span>
          </div>
        </div>
      </div>
    </section>
  );
}
