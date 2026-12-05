"use client";

import { Flame, TrendDown } from "@phosphor-icons/react";

export interface TickerItem {
  id: string;
  label: string;
  merchant: string;
  priceUsd: number;
  deltaPct: number;
  temperature: number;
}

export interface LiveTickerRailProps {
  items: readonly TickerItem[];
  onSelect?: (id: string) => void;
}

/**
 * High-density live price-drop ticker rail paired beside community deal feeds.
 */
export function LiveTickerRail({ items, onSelect }: LiveTickerRailProps) {
  return (
    <section
      aria-label="Live promo ticker rail"
      className="border p-4"
      style={{
        backgroundColor: "var(--card)",
        borderColor: "var(--border)",
        borderRadius: "var(--radius)",
        boxShadow: "var(--dp-shadow-card)",
      }}
    >
      <div
        className="mb-3 flex items-center justify-between border-b pb-2.5"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider">
          <TrendDown size={15} style={{ color: "var(--primary)" }} aria-hidden="true" />
          <span>Live Flash Drops</span>
        </div>
        <span
          className="dp-mono text-[11px] font-semibold"
          style={{ color: "var(--muted-foreground)" }}
        >
          {items.length} active
        </span>
      </div>

      <ul className="flex flex-col divide-y" style={{ borderColor: "var(--border)" }}>
        {items.map((item) => (
          <li key={item.id} className="py-2.5 first:pt-0 last:pb-0">
            <button
              type="button"
              onClick={() => onSelect?.(item.id)}
              className="flex w-full items-start justify-between gap-2 text-left"
            >
              <div className="min-w-0">
                <div className="truncate text-xs font-bold">{item.label}</div>
                <div
                  className="mt-0.5 text-[11px]"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {item.merchant}
                </div>
              </div>
              <div className="shrink-0 text-right">
                <div
                  className="dp-mono text-xs font-extrabold"
                  style={{ color: "var(--primary)" }}
                >
                  ${item.priceUsd.toLocaleString("en-US")} (-{item.deltaPct}%)
                </div>
                <div
                  className="dp-mono mt-0.5 inline-flex items-center gap-0.5 text-[11px] font-bold"
                  style={{ color: "var(--dp-hot)" }}
                >
                  <Flame size={11} weight="fill" aria-hidden="true" />
                  <span>+{item.temperature}°</span>
                </div>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
