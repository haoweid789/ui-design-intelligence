"use client";

import { ArrowRight, Desktop, DesktopTower, HardDrives, Laptop } from "@phosphor-icons/react";

export type RibbonTint = "salmon" | "peach" | "sage" | "sky";

export interface RibbonProductItem {
  id: string;
  sku: string;
  lineName: string;
  headline: string;
  summary: string;
  cpuSpec: string;
  ramSpec: string;
  startingPrice: number;
  tint: RibbonTint;
  isNew?: boolean;
}

export interface RibbonProductGridProps {
  items: readonly RibbonProductItem[];
  showNewSeals?: boolean;
  selectedId?: string;
  onSelectItem?: (item: RibbonProductItem) => void;
  onConfigureItem?: (item: RibbonProductItem) => void;
}

const TINT_STYLE_MAP: Record<RibbonTint, string> = {
  salmon: "var(--r9-ribbon-salmon)",
  peach: "var(--r9-ribbon-peach)",
  sage: "var(--r9-ribbon-sage)",
  sky: "var(--r9-ribbon-sky)",
};

const TINT_ICON_MAP: Record<RibbonTint, typeof Desktop> = {
  salmon: Desktop,
  peach: DesktopTower,
  sage: Laptop,
  sky: HardDrives,
};

/**
 * Period-accurate 1996 flat pastel color-block ribbon product directory.
 * Every product line pairs a white uppercase header bar with a dedicated flat pastel fill
 * and pure-contrast ink (>= 9.3:1 AAA in Light mode, >= 11.4:1 AAA in CRT Dark mode).
 */
export function RibbonProductGrid({
  items,
  showNewSeals = true,
  selectedId,
  onSelectItem,
  onConfigureItem,
}: RibbonProductGridProps) {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {items.map((item, idx) => {
        const Icon = TINT_ICON_MAP[item.tint];
        const isSelected = selectedId === item.id;

        return (
          <article
            key={item.id}
            style={{ animationDelay: `${idx * 40}ms` }}
            className={`r9-ribbon-snap relative flex flex-col rounded-none border border-[var(--border)] bg-[var(--card)] ${
              isSelected ? "outline-2 outline-[var(--r9-link)]" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--card)] px-3 py-2">
              <div className="flex items-center gap-2">
                <Icon size={15} weight="bold" aria-hidden="true" />
                <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.04em] text-[var(--foreground)]">
                  {item.lineName}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-semibold tabular-nums text-[var(--muted-foreground)]">
                  {item.sku}
                </span>
                {showNewSeals && item.isNew && (
                  <span className="r9-sticker-pop inline-flex items-center rounded-none border border-[var(--border)] bg-[var(--r9-sticker-yellow)] px-1.5 py-0.5 font-sans text-[10px] font-extrabold uppercase tracking-[0.05em] text-[var(--r9-sticker-ink)]">
                    NEW!
                  </span>
                )}
              </div>
            </div>

            <div
              className="flex flex-1 flex-col justify-between gap-3 p-3.5 text-[var(--foreground)]"
              style={{ backgroundColor: TINT_STYLE_MAP[item.tint] }}
            >
              <div>
                <p className="font-display text-base font-extrabold leading-tight text-[var(--foreground)]">
                  {item.headline}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground)]">
                  {item.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold tabular-nums text-[var(--foreground)]">
                  <span className="border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5">
                    {item.cpuSpec}
                  </span>
                  <span className="border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5">
                    {item.ramSpec}
                  </span>
                  <span className="border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5">
                    ${item.startingPrice.toLocaleString("en-US")}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {onSelectItem && (
                    <button
                      type="button"
                      onClick={() => onSelectItem(item)}
                      className="r9-hyperlink font-sans text-xs font-bold"
                    >
                      Quick Spec
                    </button>
                  )}
                  {onConfigureItem && (
                    <button
                      type="button"
                      onClick={() => onConfigureItem(item)}
                      className="r9-bevel-box inline-flex items-center gap-1 bg-[var(--card)] px-2.5 py-1 font-sans text-xs font-bold uppercase text-[var(--foreground)]"
                    >
                      <span>Configure</span>
                      <ArrowRight size={12} weight="bold" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
