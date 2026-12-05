"use client";

import { useRef, useState } from "react";
import {
  ArrowCounterClockwise,
  Backspace,
  CheckCircle,
  ContactlessPayment,
  Minus,
  Plus,
  Receipt,
  Trash,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface PosCatalogItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  priceCents: number;
}

export interface PosCartLine {
  item: PosCatalogItem;
  qty: number;
}

export interface PosIssuedReceipt {
  receiptNumber: string;
  subtotalCents: number;
  taxCents: number;
  tipCents: number;
  totalCents: number;
  tipPercent: number;
  itemCount: number;
  timestamp: string;
}

export interface RegisterKeypadPanelProps {
  catalog?: PosCatalogItem[];
  taxRatePercent?: number;
  showSkuCodes?: boolean;
  onIssueReceipt?: (receipt: PosIssuedReceipt) => void;
}

const DEFAULT_CATALOG: PosCatalogItem[] = [
  { id: "it-cortado", sku: "NR-101", name: "Oat Cortado", category: "Espresso", priceCents: 525 },
  { id: "it-matcha", sku: "NR-104", name: "Ceremonial Matcha", category: "Tea", priceCents: 650 },
  { id: "it-croissant", sku: "NR-202", name: "Cardamom Croissant", category: "Bakery", priceCents: 575 },
  { id: "it-roast", sku: "NR-308", name: "Single Origin Bag (340g)", category: "Beans", priceCents: 1950 },
  { id: "it-coldbrew", sku: "NR-109", name: "Draft Cold Brew", category: "Espresso", priceCents: 550 },
  { id: "it-mug", sku: "NR-412", name: "Ceramic Pour-Over Cup", category: "Goods", priceCents: 2800 },
];

const TIP_PRESETS = [0, 15, 18, 20] as const;

function formatCurrency(cents: number): string {
  return (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });
}

/**
 * Register live POS item grid + numeric keypad register with tip presets,
 * tax computation, tactile keypad detent animation, and simulated digital receipt slip.
 */
export function RegisterKeypadPanel({
  catalog = DEFAULT_CATALOG,
  taxRatePercent = 8.5,
  showSkuCodes = true,
  onIssueReceipt,
}: RegisterKeypadPanelProps) {
  const [mode, setMode] = useState<"catalog" | "keypad">("catalog");
  const [cart, setCart] = useState<PosCartLine[]>([
    { item: catalog[0], qty: 2 },
    { item: catalog[2], qty: 1 },
  ]);
  const [keypadDigits, setKeypadDigits] = useState<string>("0");
  const [tipPercent, setTipPercent] = useState<number>(18);
  const [lastTapKey, setLastTapKey] = useState<string>("");
  const [lastReceipt, setLastReceipt] = useState<PosIssuedReceipt | null>(null);
  const seqRef = useRef(1);

  function addCatalogItem(item: PosCatalogItem) {
    setLastReceipt(null);
    setCart((prev) => {
      const existing = prev.find((line) => line.item.id === item.id);
      if (existing) {
        return prev.map((line) =>
          line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line,
        );
      }
      return [...prev, { item, qty: 1 }];
    });
  }

  function updateQty(itemId: string, delta: number) {
    setCart((prev) =>
      prev
        .map((line) =>
          line.item.id === itemId ? { ...line, qty: line.qty + delta } : line,
        )
        .filter((line) => line.qty > 0),
    );
  }

  function pressKeypad(key: string) {
    seqRef.current += 1;
    setLastTapKey(`${key}-${seqRef.current}`);
    if (key === "C") {
      setKeypadDigits("0");
      return;
    }
    if (key === "DEL") {
      setKeypadDigits((prev) => (prev.length <= 1 ? "0" : prev.slice(0, -1)));
      return;
    }
    setKeypadDigits((prev) => {
      const next = prev === "0" ? key : prev + key;
      return next.length > 7 ? prev : next;
    });
  }

  function addCustomKeypadAmount() {
    const cents = parseInt(keypadDigits, 10);
    if (!Number.isFinite(cents) || cents <= 0) return;
    seqRef.current += 1;
    const customItem: PosCatalogItem = {
      id: `custom-${seqRef.current}`,
      sku: "CUS-001",
      name: "Custom Counter Charge",
      category: "Custom",
      priceCents: cents,
    };
    addCatalogItem(customItem);
    setKeypadDigits("0");
  }

  const subtotalCents = cart.reduce(
    (sum, line) => sum + line.item.priceCents * line.qty,
    0,
  );
  const taxCents = Math.round(subtotalCents * (taxRatePercent / 100));
  const tipCents = Math.round(subtotalCents * (tipPercent / 100));
  const totalCents = subtotalCents + taxCents + tipCents;
  const totalItems = cart.reduce((sum, line) => sum + line.qty, 0);

  function handleCharge() {
    if (totalCents <= 0) return;
    seqRef.current += 1;
    const receipt: PosIssuedReceipt = {
      receiptNumber: `RG-${String(48220 + seqRef.current)}`,
      subtotalCents,
      taxCents,
      tipCents,
      totalCents,
      tipPercent,
      itemCount: totalItems,
      timestamp: "Just now · Tap to Pay",
    };
    setLastReceipt(receipt);
    onIssueReceipt?.(receipt);
    setCart([]);
  }

  return (
    <section
      aria-label="Point of sale register workspace"
      className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(310px,0.85fr)]"
    >
      <div className="rg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <div>
            <p className="rg-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
              Counter Input
            </p>
            <h2 className="mt-0.5 text-[20px] font-semibold tracking-[-0.02em] text-[var(--foreground)]">
              Quick-Tap Register
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Register entry mode"
            className="inline-flex rounded-[var(--radius-pill)] border border-[var(--border)] bg-[var(--surface)] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "catalog"}
              onClick={() => setMode("catalog")}
              className={`rounded-[var(--radius-pill)] px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                mode === "catalog"
                  ? "bg-[var(--card)] text-[var(--foreground)]"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              Item Library
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "keypad"}
              onClick={() => setMode("keypad")}
              className={`rounded-[var(--radius-pill)] px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                mode === "keypad"
                  ? "bg-[var(--card)] text-[var(--foreground)]"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              Numeric Keypad
            </button>
          </div>
        </div>

        {mode === "catalog" ? (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {catalog.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => addCatalogItem(item)}
                className="group flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-4 text-left transition-colors hover:border-[var(--accent)] hover:bg-[var(--card)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rg-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                      {item.category}
                    </span>
                    {showSkuCodes && (
                      <span className="rg-mono text-[10.5px] text-[var(--muted-foreground)]">
                        {item.sku}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-[14.5px] font-semibold text-[var(--foreground)]">
                    {item.name}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="rg-mono text-[15px] font-semibold text-[var(--foreground)]">
                    {formatCurrency(item.priceCents)}
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-pill)] bg-[var(--card)] text-[var(--primary)] transition-colors group-hover:bg-[var(--primary)] group-hover:text-[var(--primary-foreground)]">
                    <Plus className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            <div className="flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--rg-panel-inset)] px-4 py-3.5">
              <span className="rg-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                Custom Amount
              </span>
              <span
                key={lastTapKey}
                className="rg-mono rg-keypad-pop text-[28px] font-semibold tracking-[-0.03em] text-[var(--foreground)]"
              >
                {formatCurrency(parseInt(keypadDigits, 10) || 0)}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "DEL"].map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => pressKeypad(key)}
                  aria-label={key === "DEL" ? "Delete digit" : key === "C" ? "Clear amount" : `Digit ${key}`}
                  className="rg-mono flex h-12 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] text-[17px] font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--card)] active:scale-[0.98]"
                >
                  {key === "DEL" ? (
                    <Backspace className="h-5 w-5" weight="regular" aria-hidden="true" />
                  ) : (
                    key
                  )}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={addCustomKeypadAmount}
              disabled={(parseInt(keypadDigits, 10) || 0) <= 0}
              className="rg-btn-outline h-11 w-full px-4 text-[14px] disabled:opacity-45"
            >
              <Plus className="h-4 w-4" weight="bold" aria-hidden="true" />
              <span>Add Amount to Current Sale</span>
            </button>
          </div>
        )}
      </div>

      <div className="rg-card flex flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
            <div>
              <h3 className="text-[17px] font-semibold text-[var(--foreground)]">
                Current Sale
              </h3>
              <p className="rg-mono text-[11.5px] text-[var(--muted-foreground)]">
                {totalItems} {totalItems === 1 ? "item" : "items"} · Tax {taxRatePercent}%
              </p>
            </div>
            {cart.length > 0 && (
              <button
                type="button"
                onClick={() => setCart([])}
                className="inline-flex items-center gap-1 rounded-[var(--radius-xs)] px-2 py-1 text-[12px] font-medium text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--destructive)]"
              >
                <Trash className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>

          {lastReceipt ? (
            <div className="rg-receipt-rise mt-4 rounded-[var(--radius-md)] border border-[var(--rg-success-border)] bg-[var(--rg-success-wash)] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--success)]">
                  <CheckCircle className="h-4 w-4" weight="fill" aria-hidden="true" />
                  <span>Payment Approved</span>
                </span>
                <StatusBadge status="approved" compact />
              </div>
              <p className="rg-mono mt-2 text-[22px] font-semibold text-[var(--foreground)]">
                {formatCurrency(lastReceipt.totalCents)}
              </p>
              <p className="rg-mono mt-1 text-[11.5px] text-[var(--muted-foreground)]">
                Receipt #{lastReceipt.receiptNumber} · {lastReceipt.itemCount} items · Tip {lastReceipt.tipPercent}%
              </p>
              <button
                type="button"
                onClick={() => setLastReceipt(null)}
                className="rg-btn-outline mt-3 h-9 w-full px-3 text-[12.5px]"
              >
                <ArrowCounterClockwise className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
                <span>Start Next Order</span>
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-10 text-center">
              <Receipt className="mx-auto h-7 w-7 text-[var(--muted-foreground)]" weight="regular" aria-hidden="true" />
              <p className="mt-2 text-[14px] font-medium text-[var(--foreground)]">
                Register ticket is empty
              </p>
              <p className="mt-1 text-[12.5px] text-[var(--muted-foreground)]">
                Tap an item tile or enter a custom amount to begin checkout.
              </p>
            </div>
          ) : (
            <ul className="mt-3 divide-y divide-[var(--border)]">
              {cart.map((line) => (
                <li
                  key={line.item.id}
                  className="rg-receipt-rise flex items-center justify-between gap-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-medium text-[var(--foreground)]">
                      {line.item.name}
                    </p>
                    <p className="rg-mono text-[11px] text-[var(--muted-foreground)]">
                      {showSkuCodes ? `${line.item.sku} · ` : ""}
                      {formatCurrency(line.item.priceCents)} each
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQty(line.item.id, -1)}
                      aria-label={`Decrease quantity of ${line.item.name}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--accent)]"
                    >
                      <Minus className="h-3 w-3" weight="bold" aria-hidden="true" />
                    </button>
                    <span className="rg-mono w-5 text-center text-[13px] font-semibold text-[var(--foreground)]">
                      {line.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(line.item.id, 1)}
                      aria-label={`Increase quantity of ${line.item.name}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--accent)]"
                    >
                      <Plus className="h-3 w-3" weight="bold" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-5 border-t border-[var(--border)] pt-4">
          <div className="flex items-center justify-between gap-2">
            <span className="rg-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
              Customer Tip
            </span>
            <div className="flex items-center gap-1.5">
              {TIP_PRESETS.map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setTipPercent(pct)}
                  aria-pressed={tipPercent === pct}
                  className={`rg-mono rounded-[var(--radius-pill)] border px-2.5 py-1 text-[11.5px] font-semibold transition-colors ${
                    tipPercent === pct
                      ? "border-[var(--accent)] bg-[var(--rg-surface-active)] text-[var(--primary)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {pct === 0 ? "No Tip" : `${pct}%`}
                </button>
              ))}
            </div>
          </div>

          <dl className="mt-4 space-y-1.5 text-[13px]">
            <div className="flex justify-between text-[var(--muted-foreground)]">
              <dt>Subtotal</dt>
              <dd className="rg-mono">{formatCurrency(subtotalCents)}</dd>
            </div>
            <div className="flex justify-between text-[var(--muted-foreground)]">
              <dt>Sales Tax ({taxRatePercent}%)</dt>
              <dd className="rg-mono">{formatCurrency(taxCents)}</dd>
            </div>
            <div className="flex justify-between text-[var(--muted-foreground)]">
              <dt>Gratuity ({tipPercent}%)</dt>
              <dd className="rg-mono">{formatCurrency(tipCents)}</dd>
            </div>
            <div className="flex justify-between border-t border-[var(--border)] pt-2.5 text-[16px] font-semibold text-[var(--foreground)]">
              <dt>Total Due</dt>
              <dd className="rg-mono">{formatCurrency(totalCents)}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={handleCharge}
            disabled={totalCents <= 0}
            className="rg-btn-primary rg-pill-lift mt-4 h-12 w-full px-5 text-[15px] disabled:opacity-45"
          >
            <ContactlessPayment className="h-5 w-5" weight="bold" aria-hidden="true" />
            <span>Charge {formatCurrency(totalCents)}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
