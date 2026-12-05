"use client";

import { useMemo, useState } from "react";
import { ArrowCounterClockwise, MagnifyingGlass } from "@phosphor-icons/react";
import { StatusBadge, type CatalogBadgeTone } from "./StatusBadge";

export type ProductLineCategory = "Workstations" | "Towers" | "Portables" | "Servers";

export interface CatalogSkuRow {
  sku: string;
  model: string;
  line: ProductLineCategory;
  processor: string;
  ramMb: number;
  storageGb: string;
  priceUsd: number;
  availability: "In Stock" | "48h Build" | "Low Stock";
  isNew?: boolean;
}

export interface SpecOrderTableProps {
  rows: readonly CatalogSkuRow[];
  initialLine?: ProductLineCategory | "All";
  showNewSeals?: boolean;
  onInspectRow?: (row: CatalogSkuRow) => void;
}

const AVAILABILITY_TONE: Record<CatalogSkuRow["availability"], CatalogBadgeTone> = {
  "In Stock": "stock",
  "48h Build": "build",
  "Low Stock": "alert",
};

const LINE_SWATCH_VAR: Record<ProductLineCategory, string> = {
  Workstations: "var(--r9-ribbon-salmon)",
  Towers: "var(--r9-ribbon-peach)",
  Portables: "var(--r9-ribbon-sage)",
  Servers: "var(--r9-ribbon-sky)",
};

/**
 * Searchable, filterable 1996 enterprise hardware SKU order table with crisp 1px cell rules
 * and tabular numeric alignment.
 */
export function SpecOrderTable({
  rows,
  initialLine = "All",
  showNewSeals = true,
  onInspectRow,
}: SpecOrderTableProps) {
  const [query, setQuery] = useState("");
  const [lineFilter, setLineFilter] = useState<ProductLineCategory | "All">(initialLine);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (lineFilter !== "All" && row.line !== lineFilter) return false;
      if (!q) return true;
      return (
        row.sku.toLowerCase().includes(q) ||
        row.model.toLowerCase().includes(q) ||
        row.processor.toLowerCase().includes(q) ||
        row.line.toLowerCase().includes(q)
      );
    });
  }, [rows, query, lineFilter]);

  function resetFilters() {
    setQuery("");
    setLineFilter("All");
  }

  return (
    <section className="rounded-none border border-[var(--border)] bg-[var(--card)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] p-3">
        <div className="flex flex-wrap items-center gap-2">
          <label className="relative flex items-center">
            <span className="sr-only">Search catalog SKUs</span>
            <MagnifyingGlass
              size={14}
              weight="bold"
              className="pointer-events-none absolute left-2.5 text-[var(--muted-foreground)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search SKU, model, or MHz..."
              className="w-56 rounded-none border border-[var(--border)] bg-[var(--background)] py-1.5 pl-8 pr-2.5 font-sans text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]"
            />
          </label>

          <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filter by product line">
            {(["All", "Workstations", "Towers", "Portables", "Servers"] as const).map((line) => {
              const active = lineFilter === line;
              return (
                <button
                  key={line}
                  type="button"
                  onClick={() => setLineFilter(line)}
                  aria-pressed={active}
                  className={`rounded-none border px-2.5 py-1.5 font-sans text-xs font-bold uppercase ${
                    active
                      ? "border-[var(--border)] bg-[var(--r9-frame)] text-[var(--r9-canvas)]"
                      : "border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]"
                  }`}
                >
                  {line}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold tabular-nums text-[var(--muted-foreground)]" role="status">
            Showing {filteredRows.length} of {rows.length} SKUs
          </span>
          {(query || lineFilter !== "All") && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-none border border-[var(--border)] bg-[var(--background)] px-2 py-1 font-sans text-xs font-bold text-[var(--foreground)]"
            >
              <ArrowCounterClockwise size={12} weight="bold" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {filteredRows.length === 0 ? (
        <div className="flex flex-col items-start gap-2 bg-[var(--muted)] p-6">
          <p className="font-display text-sm font-extrabold uppercase text-[var(--foreground)]">
            No matching systems found
          </p>
          <p className="text-xs text-[var(--muted-foreground)]">
            Clear your search query or select All lines to restore the full 1996 factory catalog.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="r9-bevel-box mt-1 bg-[var(--r9-sticker-yellow)] px-3 py-1.5 font-sans text-xs font-extrabold uppercase text-[var(--r9-sticker-ink)]"
          >
            Reset Catalog Filters
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--muted)] font-mono text-[11px] font-bold uppercase text-[var(--muted-foreground)]">
                <th className="border-r border-[var(--border)] px-3 py-2">SKU</th>
                <th className="border-r border-[var(--border)] px-3 py-2">System</th>
                <th className="border-r border-[var(--border)] px-3 py-2">Processor</th>
                <th className="border-r border-[var(--border)] px-3 py-2">EDO RAM</th>
                <th className="border-r border-[var(--border)] px-3 py-2">Status</th>
                <th className="border-r border-[var(--border)] px-3 py-2 text-right">Direct Price</th>
                <th className="px-3 py-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr
                  key={row.sku}
                  className="border-b border-[var(--border)] bg-[var(--card)] text-xs hover:bg-[var(--muted)]"
                >
                  <td className="border-r border-[var(--border)] px-3 py-2.5 font-mono font-bold tabular-nums text-[var(--foreground)]">
                    {row.sku}
                  </td>
                  <td className="border-r border-[var(--border)] px-3 py-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="inline-block h-3 w-3 shrink-0 border border-[var(--border)]"
                        style={{ backgroundColor: LINE_SWATCH_VAR[row.line] }}
                        aria-hidden="true"
                      />
                      <span className="font-display font-bold text-[var(--foreground)]">
                        {row.model}
                      </span>
                      {showNewSeals && row.isNew && (
                        <StatusBadge tone="new" label="NEW!" />
                      )}
                    </div>
                  </td>
                  <td className="border-r border-[var(--border)] px-3 py-2.5 font-mono tabular-nums text-[var(--foreground)]">
                    {row.processor}
                  </td>
                  <td className="border-r border-[var(--border)] px-3 py-2.5 font-mono tabular-nums text-[var(--foreground)]">
                    {row.ramMb}MB · {row.storageGb}
                  </td>
                  <td className="border-r border-[var(--border)] px-3 py-2.5">
                    <StatusBadge tone={AVAILABILITY_TONE[row.availability]} label={row.availability} />
                  </td>
                  <td className="border-r border-[var(--border)] px-3 py-2.5 text-right font-mono font-bold tabular-nums text-[var(--foreground)]">
                    ${row.priceUsd.toLocaleString("en-US")}
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    {onInspectRow ? (
                      <button
                        type="button"
                        onClick={() => onInspectRow(row)}
                        className="r9-hyperlink font-sans text-xs font-bold"
                      >
                        Spec Sheet
                      </button>
                    ) : (
                      <span className="font-mono text-[11px] text-[var(--muted-foreground)]">Direct</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
