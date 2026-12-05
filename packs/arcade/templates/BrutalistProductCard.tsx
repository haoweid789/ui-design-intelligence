"use client";

import { useState } from "react";
import { Check, MagnifyingGlass, ShoppingBag, Star } from "@phosphor-icons/react";

export interface CreatorProduct {
  id: string;
  title: string;
  creator: string;
  category: "Icons" | "Templates" | "Audio";
  price: string;
  rating: string;
  sales: string;
  swatchHex: string;
}

const DEFAULT_PRODUCTS: CreatorProduct[] = [
  {
    id: "prd-1",
    title: "3D Geometry Pack · 140 Assets",
    creator: "studio_north",
    category: "Icons",
    price: "$29",
    rating: "4.9",
    sales: "1,420",
    swatchHex: "var(--accent)",
  },
  {
    id: "prd-2",
    title: "CLI Starter Boilerplate v4",
    creator: "dev_atelier",
    category: "Templates",
    price: "$49",
    rating: "5.0",
    sales: "890",
    swatchHex: "var(--highlight)",
  },
  {
    id: "prd-3",
    title: "Tape Synth One-Shot Kit",
    creator: "grid_lab",
    category: "Audio",
    price: "$19",
    rating: "4.8",
    sales: "2,110",
    swatchHex: "var(--ar-acid)",
  },
];

/**
 * Interactive neo-brutalist creator commerce storefront card grid
 * bound to Arcade v2.2.0 semantic CSS variables for seamless Light/Dark parity.
 */
export function BrutalistProductCard({
  products = DEFAULT_PRODUCTS,
}: {
  products?: CreatorProduct[];
}) {
  const [category, setCategory] = useState<"All" | CreatorProduct["category"]>("All");
  const [query, setQuery] = useState("");
  const [bag, setBag] = useState<Record<string, boolean>>({});

  const visible = products.filter((p) => {
    if (category !== "All" && p.category !== category) return false;
    if (query.trim() && !`${p.title} ${p.creator}`.toLowerCase().includes(query.toLowerCase())) {
      return false;
    }
    return true;
  });

  const bagCount = Object.values(bag).filter(Boolean).length;

  return (
    <section
      aria-label="Creator Storefront Catalog"
      className="rounded-[var(--radius-card)] border-2 border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] p-4 sm:p-5 space-y-4 shadow-[var(--ar-shadow-card)]"
    >
      {/* Search + Category Pills + Cart Tally */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--border)] pb-3.5">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by product category">
          {(["All", "Icons", "Templates", "Audio"] as const).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={`rounded-full border-2 border-[var(--border)] px-3 py-1 text-xs font-semibold transition-transform cursor-pointer ${
                  active
                    ? "bg-[var(--accent)] text-[var(--accent-foreground)] shadow-[var(--ar-shadow-pill)] -translate-y-0.5"
                    : "bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--highlight)] hover:text-[var(--highlight-foreground)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-52">
            <MagnifyingGlass
              aria-hidden="true"
              className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[var(--muted-foreground)]"
            />
            <input
              type="text"
              aria-label="Search digital drops"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search digital drops..."
              className="w-full rounded-[var(--radius)] border-2 border-[var(--input)] bg-[var(--surface)] pl-8 pr-3 py-1.5 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
            />
          </div>
          <div
            aria-live="polite"
            aria-label={`${bagCount} items in shopping bag`}
            className="inline-flex items-center gap-1.5 rounded-[var(--radius)] border-2 border-[var(--border)] bg-[var(--highlight)] text-[var(--highlight-foreground)] px-2.5 py-1.5 font-mono text-xs font-bold tabular-nums shadow-[var(--ar-shadow-pill)]"
          >
            <ShoppingBag aria-hidden="true" className="h-3.5 w-3.5" weight="fill" />
            <span>{bagCount}</span>
          </div>
        </div>
      </div>

      {/* Product Cards */}
      {visible.length === 0 ? (
        <div className="rounded-[var(--radius-card)] border-2 border-dashed border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-2.5">
          <p className="text-sm font-semibold text-[var(--foreground)]">
            No creator products match &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="ar-btn-primary inline-flex items-center px-3.5 py-1.5 text-xs font-bold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {visible.map((item) => {
            const added = !!bag[item.id];
            return (
              <article
                key={item.id}
                className="ar-card ar-card-interactive flex flex-col justify-between overflow-hidden"
              >
                <div
                  className="h-24 border-b-2 border-[var(--border)] p-3 flex items-start justify-between"
                  style={{ backgroundColor: item.swatchHex }}
                >
                  <span className="rounded-full border border-[var(--accent-foreground)] bg-[var(--ar-pop-surface)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--accent-foreground)]">
                    {item.category}
                  </span>
                  <span className="rounded-[var(--radius)] border border-[var(--accent-foreground)] bg-[var(--ar-pop-chip-bg)] px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-[var(--ar-pop-chip-fg)]">
                    {item.price}
                  </span>
                </div>

                <div className="p-3.5 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold leading-snug text-[var(--card-foreground)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-[var(--muted-foreground)]">
                      @{item.creator}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] tabular-nums text-[var(--card-foreground)]">
                      <Star aria-hidden="true" className="h-3.5 w-3.5 text-[var(--highlight)]" weight="fill" />
                      <strong>{item.rating}</strong>
                      <span className="text-[var(--muted-foreground)]">({item.sales})</span>
                    </span>
                    <button
                      type="button"
                      aria-pressed={added}
                      onClick={() => setBag((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                      className={`inline-flex items-center gap-1 rounded-[var(--radius)] border-2 border-[var(--border)] px-2.5 py-1 text-xs font-bold shadow-[var(--ar-shadow-pill)] transition-transform active:translate-x-[1px] active:translate-y-[1px] cursor-pointer ${
                        added
                          ? "bg-[var(--success)] text-[var(--success-foreground)]"
                          : "bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--highlight)] hover:text-[var(--highlight-foreground)]"
                      }`}
                    >
                      {added ? <Check aria-hidden="true" className="h-3.5 w-3.5" weight="bold" /> : null}
                      <span>{added ? "In Bag" : "Buy Now"}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
