"use client";

import { useMemo, useState } from "react";
import { CaretDown, CaretUp, MagnifyingGlass } from "@phosphor-icons/react";

export interface AcceleratorSpecRow {
  sku: string;
  architecture: string;
  fp4Tflops: number;
  hbmCapacityGb: number;
  bandwidthTbps: number;
  interconnectTbps: number;
  tdpWatts: number;
  status: "Shipping" | "Sampling" | "Legacy";
}

type SortKey = "fp4Tflops" | "hbmCapacityGb" | "bandwidthTbps" | "tdpWatts";

export interface ArchitectureSpecTableProps {
  rows: AcceleratorSpecRow[];
  showTdpWatts?: boolean;
  onSelectSku?: (row: AcceleratorSpecRow) => void;
}

/**
 * Searchable, sortable datacenter GPU specification matrix with tabular numerals
 * and strict 2px sharp hardware borders.
 */
export function ArchitectureSpecTable({
  rows,
  showTdpWatts = true,
  onSelectSku,
}: ArchitectureSpecTableProps) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("fp4Tflops");
  const [sortDir, setSortDir] = useState<"desc" | "asc">("desc");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = q
      ? rows.filter(
          (r) =>
            r.sku.toLowerCase().includes(q) ||
            r.architecture.toLowerCase().includes(q) ||
            r.status.toLowerCase().includes(q),
        )
      : rows;

    return [...matched].sort((a, b) => {
      const diff = a[sortKey] - b[sortKey];
      return sortDir === "desc" ? -diff : diff;
    });
  }, [query, rows, sortDir, sortKey]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "desc" ? "asc" : "desc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const renderSortIcon = (key: SortKey) => {
    if (sortKey !== key) return null;
    return sortDir === "desc" ? (
      <CaretDown size={11} weight="bold" aria-hidden="true" />
    ) : (
      <CaretUp size={11} weight="bold" aria-hidden="true" />
    );
  };

  return (
    <div className="si-rack-panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="si-corner-square" aria-hidden="true" />
          <h3 className="font-display text-lg font-bold uppercase tracking-wide text-[var(--foreground)]">
            Silicon Architecture Matrix
          </h3>
        </div>

        <label className="relative flex items-center">
          <span className="sr-only">Filter accelerator SKUs</span>
          <MagnifyingGlass
            size={14}
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 text-[var(--muted-foreground)]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter SKU or architecture..."
            className="h-9 w-56 rounded-[var(--radius)] border border-[var(--input)] bg-[var(--background)] pl-8 pr-3 font-mono text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none"
          />
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--background)] font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
              <th className="px-4 py-3 font-semibold">Module SKU</th>
              <th className="px-4 py-3 font-semibold">Architecture</th>
              <th className="px-4 py-3 font-semibold">
                <button
                  type="button"
                  onClick={() => toggleSort("fp4Tflops")}
                  className="inline-flex items-center gap-1 hover:text-[var(--foreground)] cursor-pointer"
                >
                  <span>FP4 TFLOPS</span>
                  {renderSortIcon("fp4Tflops")}
                </button>
              </th>
              <th className="px-4 py-3 font-semibold">
                <button
                  type="button"
                  onClick={() => toggleSort("hbmCapacityGb")}
                  className="inline-flex items-center gap-1 hover:text-[var(--foreground)] cursor-pointer"
                >
                  <span>HBM3e</span>
                  {renderSortIcon("hbmCapacityGb")}
                </button>
              </th>
              <th className="px-4 py-3 font-semibold">
                <button
                  type="button"
                  onClick={() => toggleSort("bandwidthTbps")}
                  className="inline-flex items-center gap-1 hover:text-[var(--foreground)] cursor-pointer"
                >
                  <span>Memory BW</span>
                  {renderSortIcon("bandwidthTbps")}
                </button>
              </th>
              <th className="px-4 py-3 font-semibold">Fabric</th>
              {showTdpWatts && (
                <th className="px-4 py-3 font-semibold">
                  <button
                    type="button"
                    onClick={() => toggleSort("tdpWatts")}
                    className="inline-flex items-center gap-1 hover:text-[var(--foreground)] cursor-pointer"
                  >
                    <span>TDP</span>
                    {renderSortIcon("tdpWatts")}
                  </button>
                </th>
              )}
              <th className="px-4 py-3 font-semibold">Lifecycle</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)] text-sm">
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={showTdpWatts ? 8 : 7}
                  className="px-4 py-8 text-center font-mono text-xs text-[var(--muted-foreground)]"
                >
                  No compute modules match &ldquo;{query}&rdquo;.
                </td>
              </tr>
            ) : (
              filtered.map((row) => (
                <tr
                  key={row.sku}
                  onClick={() => onSelectSku?.(row)}
                  className={`transition-colors hover:bg-[var(--surface)] ${
                    onSelectSku ? "cursor-pointer" : ""
                  }`}
                >
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-[var(--foreground)]">
                    {row.sku}
                  </td>
                  <td className="px-4 py-3 text-xs text-[var(--muted-foreground)]">
                    {row.architecture}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs font-semibold tabular-nums text-[var(--accent)]">
                    {row.fp4Tflops.toLocaleString("en-US")}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs tabular-nums text-[var(--foreground)]">
                    {row.hbmCapacityGb} GB
                  </td>
                  <td className="px-4 py-3 font-mono text-xs tabular-nums text-[var(--foreground)]">
                    {row.bandwidthTbps.toFixed(1)} TB/s
                  </td>
                  <td className="px-4 py-3 font-mono text-xs tabular-nums text-[var(--muted-foreground)]">
                    {row.interconnectTbps.toFixed(1)} TB/s
                  </td>
                  {showTdpWatts && (
                    <td className="px-4 py-3 font-mono text-xs tabular-nums text-[var(--foreground)]">
                      {row.tdpWatts} W
                    </td>
                  )}
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-[var(--radius)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                        row.status === "Shipping"
                          ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                          : row.status === "Sampling"
                            ? "bg-[var(--warning-wash)] text-[var(--warning)]"
                            : "bg-[var(--surface)] text-[var(--muted-foreground)]"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
