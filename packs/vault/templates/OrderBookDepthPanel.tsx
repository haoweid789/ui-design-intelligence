"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { ArrowsClockwise, TrendDown, TrendUp } from "@phosphor-icons/react";

export interface BookLevel {
  price: number;
  size: number;
}

export type BookViewMode = "both" | "bids" | "asks";
export type TickPrecision = 0.1 | 1 | 10;

const DEFAULT_ASKS: BookLevel[] = [
  { price: 94286.4, size: 1.842 },
  { price: 94285.1, size: 0.915 },
  { price: 94284.0, size: 2.310 },
  { price: 94283.2, size: 0.640 },
  { price: 94282.5, size: 1.195 },
  { price: 94281.4, size: 0.528 },
];

const DEFAULT_BIDS: BookLevel[] = [
  { price: 94280.5, size: 1.410 },
  { price: 94279.8, size: 0.875 },
  { price: 94278.6, size: 2.150 },
  { price: 94277.3, size: 0.960 },
  { price: 94276.0, size: 1.680 },
  { price: 94274.9, size: 2.490 },
];

export interface OrderBookDepthPanelProps {
  pair?: string;
  baseSymbol?: string;
  quoteSymbol?: string;
  asks?: BookLevel[];
  bids?: BookLevel[];
  onSelectPrice?: (price: number, side: "bid" | "ask") => void;
}

function groupLevels(
  levels: BookLevel[],
  step: TickPrecision,
  descending: boolean
): Array<BookLevel & { total: number }> {
  const buckets = new Map<number, number>();
  for (const row of levels) {
    const bucket = Math.round(row.price / step) * step;
    const key = Number(bucket.toFixed(step === 0.1 ? 1 : 0));
    buckets.set(key, (buckets.get(key) ?? 0) + row.size);
  }
  const sorted = Array.from(buckets.entries())
    .map(([price, size]) => ({ price, size }))
    .sort((a, b) => (descending ? b.price - a.price : a.price - b.price));

  let running = 0;
  if (descending) {
    // Accumulate asks from best ask (bottom) upward
    const reversed = [...sorted].reverse();
    const withTotals = reversed.map((item) => {
      running += item.size;
      return { ...item, total: running };
    });
    return withTotals.reverse();
  }
  return sorted.map((item) => {
    running += item.size;
    return { ...item, total: running };
  });
}

/**
 * Institutional orderbook depth module with compositor-only depth-bar-scale (scaleX),
 * book-row-snap stagger, price-tick-flash feedback, tick grouping, and click-to-fill ticket sync.
 */
export function OrderBookDepthPanel({
  pair = "BTC/USDT",
  baseSymbol = "BTC",
  quoteSymbol = "USDT",
  asks = DEFAULT_ASKS,
  bids = DEFAULT_BIDS,
  onSelectPrice,
}: OrderBookDepthPanelProps) {
  const [precision, setPrecision] = useState<TickPrecision>(0.1);
  const [viewMode, setViewMode] = useState<BookViewMode>("both");
  const [flashKey, setFlashKey] = useState(0);
  const [lastDirection, setLastDirection] = useState<"up" | "down">("up");
  const [selectedPrice, setSelectedPrice] = useState<number | null>(null);

  const groupedAsks = useMemo(
    () => groupLevels(asks, precision, true),
    [asks, precision]
  );
  const groupedBids = useMemo(
    () => groupLevels(bids, precision, false),
    [bids, precision]
  );

  const maxDepth = useMemo(() => {
    const askMax = groupedAsks.reduce((m, r) => Math.max(m, r.total), 0);
    const bidMax = groupedBids.reduce((m, r) => Math.max(m, r.total), 0);
    return Math.max(askMax, bidMax, 0.001);
  }, [groupedAsks, groupedBids]);

  const bestAsk = groupedAsks[groupedAsks.length - 1]?.price ?? 94281.4;
  const bestBid = groupedBids[0]?.price ?? 94280.5;
  const spread = Math.max(0, bestAsk - bestBid);
  const spreadBps = bestBid > 0 ? (spread / bestBid) * 10000 : 0;
  const decimals = precision === 0.1 ? 1 : 0;

  function handleRowClick(price: number, side: "bid" | "ask") {
    setSelectedPrice(price);
    setLastDirection(side === "bid" ? "up" : "down");
    setFlashKey((k) => k + 1);
    onSelectPrice?.(price, side);
  }

  return (
    <section
      aria-label={`${pair} order book depth`}
      className="vt-module flex flex-col overflow-hidden"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] px-3 py-2">
        <div className="flex items-center gap-2">
          <h2 className="text-[13px] font-semibold text-[var(--foreground)]">
            Order Book
          </h2>
          <span className="font-mono text-[10.5px] text-[var(--muted-foreground)]">
            {pair}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <div
            role="group"
            aria-label="Order book side filter"
            className="inline-flex rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--secondary)] p-0.5"
          >
            {(["both", "bids", "asks"] as BookViewMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={viewMode === mode}
                onClick={() => setViewMode(mode)}
                className={`rounded-[2px] px-1.5 py-0.5 font-mono text-[10px] uppercase cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                  viewMode === mode
                    ? "bg-[var(--muted)] text-[var(--foreground)] font-semibold"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <label className="sr-only" htmlFor="vt-tick-precision">
            Price tick grouping
          </label>
          <select
            id="vt-tick-precision"
            value={precision}
            onChange={(e) => setPrecision(Number(e.target.value) as TickPrecision)}
            className="vt-tabular rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--secondary)] px-1.5 py-0.5 text-[11px] text-[var(--foreground)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <option value={0.1}>0.1</option>
            <option value={1}>1.0</option>
            <option value={10}>10.0</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 border-b border-[var(--border)] px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]">
        <span>Price ({quoteSymbol})</span>
        <span className="text-right">Size ({baseSymbol})</span>
        <span className="text-right">Total ({baseSymbol})</span>
      </div>

      <div className="flex flex-col divide-y divide-[var(--border)]/30">
        {viewMode !== "bids" && (
          <div role="list" aria-label="Ask orders" className="py-1">
            {groupedAsks.map((row, idx) => {
              const ratio = Math.min(1, row.total / maxDepth);
              const isChosen = selectedPrice === row.price;
              return (
                <button
                  key={`ask-${precision}-${row.price}`}
                  type="button"
                  role="listitem"
                  onClick={() => handleRowClick(row.price, "ask")}
                  style={
                    {
                      animationDelay: `${Math.min(idx, 5) * 18}ms`,
                    } as CSSProperties
                  }
                  className={`vt-book-row relative grid w-full grid-cols-3 items-center px-3 py-1 text-left transition-colors cursor-pointer hover:bg-[var(--vt-surface-hover)] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--focus-ring)] ${
                    isChosen ? "bg-[var(--vt-ask-wash)]" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="vt-depth-bar pointer-events-none absolute inset-y-0.5 right-0 w-full rounded-[2px] bg-[var(--vt-ask-wash)]"
                    style={{ transform: `scaleX(${ratio.toFixed(4)})` }}
                  />
                  <span className="vt-tabular relative z-10 text-xs font-medium text-[var(--vt-ask)]">
                    {row.price.toLocaleString("en-US", {
                      minimumFractionDigits: decimals,
                      maximumFractionDigits: decimals,
                    })}
                  </span>
                  <span className="vt-tabular relative z-10 text-right text-xs text-[var(--foreground)]">
                    {row.size.toFixed(3)}
                  </span>
                  <span className="vt-tabular relative z-10 text-right text-xs text-[var(--muted-foreground)]">
                    {row.total.toFixed(3)}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div className="relative flex items-center justify-between border-y border-[var(--border)] bg-[var(--secondary)] px-3 py-2 overflow-hidden">
          {flashKey > 0 && (
            <span
              key={flashKey}
              aria-hidden="true"
              className={`vt-tick-flash absolute inset-0 ${
                lastDirection === "up"
                  ? "bg-[var(--vt-bid-wash)]"
                  : "bg-[var(--vt-ask-wash)]"
              }`}
            />
          )}
          <div className="relative z-10 flex items-center gap-1.5">
            {lastDirection === "up" ? (
              <TrendUp
                className="h-3.5 w-3.5 text-[var(--vt-bid)]"
                weight="bold"
                aria-hidden="true"
              />
            ) : (
              <TrendDown
                className="h-3.5 w-3.5 text-[var(--vt-ask)]"
                weight="bold"
                aria-hidden="true"
              />
            )}
            <span
              className={`vt-tabular text-sm font-semibold ${
                lastDirection === "up"
                  ? "text-[var(--vt-bid)]"
                  : "text-[var(--vt-ask)]"
              }`}
            >
              {bestBid.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>

          <div className="relative z-10 flex items-center gap-2 font-mono text-[10.5px] text-[var(--muted-foreground)]">
            <span className="vt-tabular">
              Spread {spread.toFixed(2)} ({spreadBps.toFixed(2)} bps)
            </span>
            <button
              type="button"
              onClick={() => {
                setLastDirection((d) => (d === "up" ? "down" : "up"));
                setFlashKey((k) => k + 1);
              }}
              aria-label="Simulate live price tick"
              className="rounded-[2px] p-1 text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <ArrowsClockwise className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>

        {viewMode !== "asks" && (
          <div role="list" aria-label="Bid orders" className="py-1">
            {groupedBids.map((row, idx) => {
              const ratio = Math.min(1, row.total / maxDepth);
              const isChosen = selectedPrice === row.price;
              return (
                <button
                  key={`bid-${precision}-${row.price}`}
                  type="button"
                  role="listitem"
                  onClick={() => handleRowClick(row.price, "bid")}
                  style={
                    {
                      animationDelay: `${Math.min(idx, 5) * 18}ms`,
                    } as CSSProperties
                  }
                  className={`vt-book-row relative grid w-full grid-cols-3 items-center px-3 py-1 text-left transition-colors cursor-pointer hover:bg-[var(--vt-surface-hover)] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--focus-ring)] ${
                    isChosen ? "bg-[var(--vt-bid-wash)]" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="vt-depth-bar pointer-events-none absolute inset-y-0.5 right-0 w-full rounded-[2px] bg-[var(--vt-bid-wash)]"
                    style={{ transform: `scaleX(${ratio.toFixed(4)})` }}
                  />
                  <span className="vt-tabular relative z-10 text-xs font-medium text-[var(--vt-bid)]">
                    {row.price.toLocaleString("en-US", {
                      minimumFractionDigits: decimals,
                      maximumFractionDigits: decimals,
                    })}
                  </span>
                  <span className="vt-tabular relative z-10 text-right text-xs text-[var(--foreground)]">
                    {row.size.toFixed(3)}
                  </span>
                  <span className="vt-tabular relative z-10 text-right text-xs text-[var(--muted-foreground)]">
                    {row.total.toFixed(3)}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
