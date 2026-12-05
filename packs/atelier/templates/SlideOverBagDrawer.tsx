"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Bag,
  LockSimple,
  Minus,
  Plus,
  ShieldCheck,
  X,
} from "@phosphor-icons/react";

export interface BagLineItem {
  id: string;
  sku: string;
  title: string;
  finish: string;
  size?: string;
  price: number;
  quantity: number;
}

export const DEFAULT_BAG_ITEMS: BagLineItem[] = [
  {
    id: "mv-coat-01-obsidian",
    sku: "MV-26-001",
    title: "Double-Faced Wool Overcoat",
    finish: "Obsidian Wool",
    size: "48",
    price: 3450,
    quantity: 1,
  },
  {
    id: "mv-folio-02-bronze",
    sku: "MV-26-014",
    title: "Sculpted Calfskin Folio",
    finish: "Warm Bronze",
    size: "One Size",
    price: 1890,
    quantity: 1,
  },
];

export interface SlideOverBagDrawerProps {
  open: boolean;
  items?: BagLineItem[];
  currencySymbol?: string;
  onClose: () => void;
  onUpdateQuantity?: (id: string, nextQuantity: number) => void;
  onRemoveItem?: (id: string) => void;
  onCheckout?: (subtotal: number) => void;
}

/**
 * Right-edge architectural slide-over bag drawer (drawer-silk-slide, 0px corners),
 * supporting nested Esc dismissal, live tabular subtotals, quantity steppers,
 * and a minimalist empty allocation plinth.
 */
export function SlideOverBagDrawer({
  open,
  items,
  currencySymbol = "$",
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: SlideOverBagDrawerProps) {
  const [internalItems, setInternalItems] = useState<BagLineItem[]>(DEFAULT_BAG_ITEMS);
  const [checkoutNotice, setCheckoutNotice] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const lineItems = items ?? internalItems;
  const totalCount = lineItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = lineItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  function handleStep(item: BagLineItem, delta: number) {
    const nextQty = item.quantity + delta;
    if (nextQty <= 0) {
      handleRemove(item.id);
      return;
    }
    if (onUpdateQuantity) {
      onUpdateQuantity(item.id, nextQty);
    } else {
      setInternalItems((prev) =>
        prev.map((row) => (row.id === item.id ? { ...row, quantity: nextQty } : row)),
      );
    }
  }

  function handleRemove(id: string) {
    if (onRemoveItem) {
      onRemoveItem(id);
    } else {
      setInternalItems((prev) => prev.filter((row) => row.id !== id));
    }
  }

  function handleCheckoutClick() {
    if (onCheckout) {
      onCheckout(subtotal);
    }
    setCheckoutNotice(
      `ALLOCATION RESERVED — ${currencySymbol}${subtotal.toLocaleString("en-US")}.00`,
    );
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      className="fixed inset-0 z-50 flex justify-end bg-[var(--backdrop)]"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="at-drawer-enter flex h-full w-full max-w-md flex-col rounded-none border-l border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--at-shadow-drawer)]"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-5">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
              Private Selection
            </p>
            <h2 className="at-editorial-title mt-0.5 text-2xl text-[var(--foreground)]">
              Shopping Bag ({totalCount})
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close shopping bag"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-none text-[var(--foreground)] hover:bg-[var(--at-packshot)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <X className="h-4 w-4" weight="light" aria-hidden="true" />
          </button>
        </div>

        {/* Bag Body */}
        <div className="flex-1 overflow-y-auto px-6">
          {lineItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center bg-[var(--at-packshot)] text-[var(--muted-foreground)]">
                <Bag className="h-6 w-6" weight="light" aria-hidden="true" />
              </div>
              <h3 className="at-editorial-title mt-6 text-2xl text-[var(--foreground)]">
                Your bag is empty.
              </h3>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[var(--muted-foreground)]">
                Explore the current season archive or numbered architectural object editions.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="at-btn-primary mt-8 inline-flex min-h-[44px] items-center justify-center px-6 text-[11px] font-medium uppercase tracking-[0.12em]"
              >
                View Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--border)]">
              {lineItems.map((item) => (
                <li key={item.id} className="flex gap-4 py-6">
                  {/* 4:5 Miniature Packshot Plinth */}
                  <div className="flex aspect-[4/5] w-20 shrink-0 items-center justify-center bg-[var(--at-packshot)]">
                    <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                      {item.sku}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]">
                          {item.title}
                        </h3>
                        <span className="shrink-0 font-mono text-xs text-[var(--foreground)] at-tabular">
                          {currencySymbol}
                          {(item.price * item.quantity).toLocaleString("en-US")}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                        {item.finish}
                        {item.size ? ` · Size ${item.size}` : ""}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[var(--border)]">
                        <button
                          type="button"
                          aria-label={`Decrease quantity for ${item.title}`}
                          onClick={() => handleStep(item, -1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-none text-[var(--foreground)] hover:bg-[var(--at-packshot)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
                        >
                          <Minus className="h-3 w-3" weight="light" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center font-mono text-[11px] text-[var(--foreground)] at-tabular">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity for ${item.title}`}
                          onClick={() => handleStep(item, 1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-none text-[var(--foreground)] hover:bg-[var(--at-packshot)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
                        >
                          <Plus className="h-3 w-3" weight="light" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemove(item.id)}
                        className="at-hairline-link text-[10px] uppercase tracking-[0.12em] text-[var(--muted-foreground)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Summary & Primary Checkout Footer */}
        {lineItems.length > 0 && (
          <div className="border-t border-[var(--border)] bg-[var(--background)] px-6 py-6">
            <div className="space-y-2 text-[11px] uppercase tracking-[0.10em]">
              <div className="flex items-center justify-between text-[var(--muted-foreground)]">
                <span>Archival Delivery</span>
                <span className="font-mono">Complimentary</span>
              </div>
              <div className="flex items-center justify-between pt-1 text-[var(--foreground)] font-semibold">
                <span>Estimated Total</span>
                <span className="font-mono text-sm at-tabular">
                  {currencySymbol}
                  {subtotal.toLocaleString("en-US")}.00
                </span>
              </div>
            </div>

            {checkoutNotice && (
              <p
                role="status"
                aria-live="polite"
                className="mt-4 border border-[var(--success-border)] bg-[var(--success-wash)] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--success)]"
              >
                {checkoutNotice}
              </p>
            )}

            <button
              type="button"
              onClick={handleCheckoutClick}
              className="at-btn-primary mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 px-6 text-[11px] font-medium uppercase tracking-[0.14em]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-3.5 w-3.5" weight="light" aria-hidden="true" />
            </button>

            <div className="mt-4 flex items-center justify-center gap-4 text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" weight="light" aria-hidden="true" />
                <span>Insured Courier</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LockSimple className="h-3.5 w-3.5" weight="light" aria-hidden="true" />
                <span>Encrypted</span>
              </span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
