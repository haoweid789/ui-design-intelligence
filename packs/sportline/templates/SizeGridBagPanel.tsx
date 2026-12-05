"use client";

import { Bag, Minus, Plus, Trash } from "@phosphor-icons/react";

export type SizeSystem = "US" | "EU";

export interface SizeOption {
  us: string;
  eu: string;
  available: boolean;
}

export interface BagLineItem {
  key: string;
  title: string;
  sizeLabel: string;
  priceUsd: number;
  qty: number;
}

export interface SizeGridBagPanelProps {
  productTitle: string;
  priceUsd: number;
  sizeSystem: SizeSystem;
  sizes: readonly SizeOption[];
  selectedUsSize: string | null;
  onSelectSize: (usSize: string) => void;
  onAddToBag: () => void;
  bagItems: readonly BagLineItem[];
  onChangeQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
}

/**
 * Interactive US/EU footwear size selector tile grid paired with a live
 * monochrome bag summary and formatted subtotal calculator.
 */
export function SizeGridBagPanel({
  productTitle,
  priceUsd,
  sizeSystem,
  sizes,
  selectedUsSize,
  onSelectSize,
  onAddToBag,
  bagItems,
  onChangeQty,
  onRemoveItem,
}: SizeGridBagPanelProps) {
  const subtotal = bagItems.reduce((sum, item) => sum + item.priceUsd * item.qty, 0);

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <section
        aria-label="Size selector"
        className="border p-5"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
          borderRadius: "var(--radius)",
        }}
      >
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold">{productTitle}</h3>
          <span className="sp2-mono text-xs font-bold" style={{ color: "var(--muted-foreground)" }}>
            Scale: {sizeSystem}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {sizes.map((sz) => {
            const label = sizeSystem === "US" ? `US ${sz.us}` : `EU ${sz.eu}`;
            const selected = selectedUsSize === sz.us;
            return (
              <button
                key={sz.us}
                type="button"
                disabled={!sz.available}
                aria-pressed={selected}
                aria-label={sz.available ? `Size ${label}` : `Size ${label} — Sold out`}
                onClick={() => onSelectSize(sz.us)}
                className={`sp2-mono border py-2.5 text-xs font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                  selected ? "sp2-size-snap" : ""
                }`}
                style={{
                  borderRadius: "var(--radius)",
                  borderColor: selected ? "var(--primary)" : "var(--border-strong)",
                  backgroundColor: selected ? "var(--primary)" : "var(--surface)",
                  color: selected ? "var(--primary-foreground)" : "var(--foreground)",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={!selectedUsSize}
          onClick={onAddToBag}
          className="sp2-pill-press mt-4 inline-flex h-11 w-full items-center justify-center gap-2 text-sm font-bold disabled:opacity-45"
          style={{
            borderRadius: "var(--radius-pill)",
            backgroundColor: "var(--primary)",
            color: "var(--primary-foreground)",
          }}
        >
          <Bag size={16} weight="bold" aria-hidden="true" />
          <span>
            Add to Bag · ${priceUsd.toLocaleString("en-US")}
          </span>
        </button>
      </section>

      <section
        aria-label="Shopping bag summary"
        className="sp2-bag-glide border p-5"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
          borderRadius: "var(--radius)",
        }}
      >
        <div
          className="mb-3 flex items-center justify-between border-b pb-3"
          style={{ borderColor: "var(--border)" }}
        >
          <h3 className="text-sm font-bold">Live Bag</h3>
          <span className="sp2-mono text-sm font-extrabold">
            ${subtotal.toLocaleString("en-US")}
          </span>
        </div>

        {bagItems.length === 0 ? (
          <p className="py-6 text-center text-xs" style={{ color: "var(--muted-foreground)" }}>
            Select a size tile and click Add to Bag to reserve pairs.
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {bagItems.map((item) => (
              <li
                key={item.key}
                className="flex items-center justify-between gap-3 border p-3"
                style={{
                  backgroundColor: "var(--card)",
                  borderColor: "var(--border)",
                  borderRadius: "var(--radius)",
                }}
              >
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold">{item.title}</div>
                  <div className="sp2-mono text-[11px]" style={{ color: "var(--muted-foreground)" }}>
                    {item.sizeLabel} · ${(item.priceUsd * item.qty).toLocaleString("en-US")}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={`Decrease quantity for ${item.title}`}
                    onClick={() => onChangeQty(item.key, -1)}
                    className="inline-flex h-7 w-7 items-center justify-center border"
                    style={{ borderColor: "var(--border-strong)", borderRadius: "var(--radius)" }}
                  >
                    <Minus size={12} />
                  </button>
                  <span className="sp2-mono w-5 text-center text-xs font-bold">{item.qty}</span>
                  <button
                    type="button"
                    aria-label={`Increase quantity for ${item.title}`}
                    onClick={() => onChangeQty(item.key, 1)}
                    className="inline-flex h-7 w-7 items-center justify-center border"
                    style={{ borderColor: "var(--border-strong)", borderRadius: "var(--radius)" }}
                  >
                    <Plus size={12} />
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${item.title}`}
                    onClick={() => onRemoveItem(item.key)}
                    className="inline-flex h-7 w-7 items-center justify-center border"
                    style={{ borderColor: "var(--border)", borderRadius: "var(--radius)" }}
                  >
                    <Trash size={12} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
