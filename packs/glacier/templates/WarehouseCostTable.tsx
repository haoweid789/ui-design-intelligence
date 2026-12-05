"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowsClockwise,
  Cpu,
  HardDrives,
  Lightning,
  MagnifyingGlass,
  Pause,
  Play,
  WarningCircle,
} from "@phosphor-icons/react";
import { StatusBadge, type WarehouseStatus } from "./StatusBadge";

export type WarehouseSize = "X-SMALL" | "SMALL" | "MEDIUM" | "LARGE" | "X-LARGE";

export interface WarehouseRow {
  id: string;
  name: string;
  size: WarehouseSize;
  owner: string;
  region: string;
  status: WarehouseStatus;
  creditsPerHour: number;
  mtdCredits: number;
  budgetCredits: number;
  storageTb: number;
  autoSuspendSec: number;
  queuedQueries: number;
  cacheHitPct: number;
}

export interface WarehouseCostTableProps {
  warehouses?: WarehouseRow[];
  state?: "ready" | "loading" | "empty" | "error";
  errorMessage?: string;
  warningThresholdPct?: number;
  storageRateUsdPerTb?: number;
  onCreateWarehouse?: () => void;
  onResetState?: () => void;
}

const SIZE_LADDER: WarehouseSize[] = ["X-SMALL", "SMALL", "MEDIUM", "LARGE", "X-LARGE"];
const SIZE_CREDITS: Record<WarehouseSize, number> = {
  "X-SMALL": 1,
  SMALL: 2,
  MEDIUM: 4,
  LARGE: 8,
  "X-LARGE": 16,
};

const DEFAULT_WAREHOUSES: WarehouseRow[] = [
  {
    id: "wh-analytics",
    name: "ANALYTICS_WH",
    size: "MEDIUM",
    owner: "kestrel-bi",
    region: "us-east-1",
    status: "running",
    creditsPerHour: 4.0,
    mtdCredits: 1482.5,
    budgetCredits: 2000,
    storageTb: 18.4,
    autoSuspendSec: 60,
    queuedQueries: 0,
    cacheHitPct: 92.4,
  },
  {
    id: "wh-transform",
    name: "TRANSFORM_ELT_WH",
    size: "LARGE",
    owner: "vesper-dbt",
    region: "us-east-1",
    status: "warning",
    creditsPerHour: 8.0,
    mtdCredits: 2140.0,
    budgetCredits: 2400,
    storageTb: 42.6,
    autoSuspendSec: 120,
    queuedQueries: 3,
    cacheHitPct: 68.1,
  },
  {
    id: "wh-ingest",
    name: "INGEST_STREAM_WH",
    size: "SMALL",
    owner: "arbor-ingest",
    region: "eu-west-1",
    status: "scaling",
    creditsPerHour: 2.0,
    mtdCredits: 612.8,
    budgetCredits: 1200,
    storageTb: 9.2,
    autoSuspendSec: 60,
    queuedQueries: 1,
    cacheHitPct: 79.5,
  },
  {
    id: "wh-ml-feature",
    name: "FEATURE_SCORING_WH",
    size: "X-LARGE",
    owner: "helios-ml",
    region: "us-east-1",
    status: "suspended",
    creditsPerHour: 16.0,
    mtdCredits: 584.2,
    budgetCredits: 1600,
    storageTb: 31.0,
    autoSuspendSec: 45,
    queuedQueries: 0,
    cacheHitPct: 88.0,
  },
];

/**
 * Glacier virtual warehouse compute & credit governance table.
 * Features animated gl-meter-fill credit utilization progress bars, status filters,
 * live Resume/Suspend & Scale Up controls, tabular-nums credit/TB telemetry,
 * schema-row-fade detail drawer, offscreen animation pausing, and Loading/Empty/Error states.
 */
export function WarehouseCostTable({
  warehouses = DEFAULT_WAREHOUSES,
  state = "ready",
  errorMessage = "ERR_CREDIT_MONITOR_SYNC · Unable to retrieve warehouse billing rollup (HTTP 503)",
  warningThresholdPct = 80,
  storageRateUsdPerTb = 23.0,
  onCreateWarehouse,
  onResetState,
}: WarehouseCostTableProps) {
  const [rows, setRows] = useState<WarehouseRow[]>(warehouses);
  const [statusFilter, setStatusFilter] = useState<"all" | WarehouseStatus>("all");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string>(warehouses[0]?.id ?? "");

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        el.setAttribute("data-offscreen", entry.isIntersecting ? "false" : "true");
      },
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const normalized = search.trim().toLowerCase();
  const filtered = rows.filter((wh) => {
    const matchesStatus = statusFilter === "all" || wh.status === statusFilter;
    const matchesSearch =
      !normalized ||
      wh.name.toLowerCase().includes(normalized) ||
      wh.size.toLowerCase().includes(normalized) ||
      wh.owner.toLowerCase().includes(normalized) ||
      wh.region.toLowerCase().includes(normalized);
    return matchesStatus && matchesSearch;
  });

  const selectedWarehouse =
    filtered.find((w) => w.id === selectedId) ?? filtered[0] ?? null;

  const totalMtdCredits = rows.reduce((sum, w) => sum + w.mtdCredits, 0);
  const totalStorageTb = rows.reduce((sum, w) => sum + w.storageTb, 0);
  const activeCount = rows.filter((w) => w.status === "running" || w.status === "scaling").length;

  const toggleWarehousePower = (id: string) => {
    setRows((prev) =>
      prev.map((wh) => {
        if (wh.id !== id) return wh;
        const nextStatus: WarehouseStatus =
          wh.status === "suspended" ? "running" : "suspended";
        return { ...wh, status: nextStatus };
      })
    );
  };

  const scaleUpWarehouse = (id: string) => {
    setRows((prev) =>
      prev.map((wh) => {
        if (wh.id !== id) return wh;
        const idx = SIZE_LADDER.indexOf(wh.size);
        const nextSize = SIZE_LADDER[Math.min(SIZE_LADDER.length - 1, idx + 1)];
        return {
          ...wh,
          size: nextSize,
          creditsPerHour: SIZE_CREDITS[nextSize],
          status: "scaling",
        };
      })
    );
  };

  return (
    <section
      ref={containerRef}
      aria-label="Virtual warehouse compute and cost monitor"
      className="gl-card gl-band-rise overflow-hidden"
    >
      {/* Fleet Summary Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--gl-surface-raised)] px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <Cpu className="h-4 w-4 text-[var(--gl-sky-ink)]" weight="regular" aria-hidden="true" />
            <h2 className="gl-display text-[15px] font-bold text-[var(--foreground)]">
              Virtual Warehouses &amp; Credit Meters
            </h2>
          </div>
          <span className="gl-mono rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--card)] px-2 py-0.5 text-[11px] text-[var(--muted-foreground)]">
            {activeCount} active · {totalMtdCredits.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} cr MTD · {totalStorageTb.toFixed(1)} TB (${(totalStorageTb * storageRateUsdPerTb).toFixed(0)}/mo)
          </span>
        </div>

        <button
          type="button"
          onClick={onCreateWarehouse}
          className="gl-btn-primary gl-pill-lift px-3.5 py-1.5 text-[11px] uppercase"
        >
          <Lightning className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
          <span>Provision Cluster</span>
        </button>
      </div>

      {/* Filter Pills & Search Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border)] bg-[var(--card)] px-4 py-2.5">
        <div
          role="group"
          aria-label="Filter warehouses by status"
          className="flex flex-wrap items-center gap-1.5"
        >
          {(
            [
              { id: "all", label: "All" },
              { id: "running", label: "Running" },
              { id: "scaling", label: "Scaling" },
              { id: "warning", label: "Budget Alert" },
              { id: "suspended", label: "Suspended" },
            ] as const
          ).map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setStatusFilter(tab.id)}
                className={`gl-mono rounded-full border px-3 py-1 text-[11px] transition-colors ${
                  active
                    ? "border-[var(--primary)] bg-[var(--primary)] font-semibold text-[var(--primary-foreground)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 rounded-full border border-[var(--input)] bg-[var(--surface)] px-3 py-1">
          <MagnifyingGlass className="h-3.5 w-3.5 text-[var(--muted-foreground)]" weight="regular" aria-hidden="true" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter warehouse, size, or owner..."
            aria-label="Filter virtual warehouses"
            className="w-48 bg-transparent text-[12px] text-[var(--foreground)] placeholder:text-[var(--gl-faint)] outline-none sm:w-56"
          />
        </div>
      </div>

      {/* State-Aware Table Viewport */}
      {state === "loading" ? (
        <div className="space-y-2.5 p-4" aria-busy="true" aria-label="Loading virtual warehouse fleet">
          <div className="gl-skeleton h-5 w-1/3" />
          <div className="gl-skeleton h-10 w-full" />
          <div className="gl-skeleton h-10 w-full" />
          <div className="gl-skeleton h-10 w-5/6" />
        </div>
      ) : state === "error" ? (
        <div
          role="alert"
          className="m-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius)] border p-4"
          style={{
            backgroundColor: "var(--gl-crimson-wash)",
            borderColor: "var(--gl-crimson-border)",
          }}
        >
          <div className="flex items-start gap-2.5">
            <WarningCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: "var(--gl-crimson-ink)" }}
              weight="fill"
              aria-hidden="true"
            />
            <div>
              <div className="text-[13px] font-semibold text-[var(--foreground)]">
                Unable to load warehouse compute metrics
              </div>
              <p
                className="gl-mono mt-0.5 text-[11px]"
                style={{ color: "var(--gl-crimson-ink)" }}
              >
                {errorMessage}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onResetState}
            className="gl-btn-outline px-3 py-1.5 text-[11px] uppercase"
          >
            <ArrowsClockwise className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            <span>Retry Sync</span>
          </button>
        </div>
      ) : state === "empty" || filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
          <HardDrives className="h-8 w-8 text-[var(--muted-foreground)] opacity-60" weight="regular" aria-hidden="true" />
          <p className="gl-display mt-3 text-[15px] font-bold text-[var(--foreground)]">
            No virtual warehouses match this filter
          </p>
          <p className="mt-1 max-w-sm text-[13px] text-[var(--muted-foreground)]">
            Clear active status filters or provision a new elastic compute cluster in this region.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter("all");
              setSearch("");
              onResetState?.();
            }}
            className="gl-btn-primary gl-pill-lift mt-4 px-4 py-2 text-[11px] uppercase"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--gl-gutter)]">
                  <th scope="col" className="gl-mono px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                    Warehouse
                  </th>
                  <th scope="col" className="gl-mono px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                    Status
                  </th>
                  <th scope="col" className="gl-mono px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                    Credit Budget Meter
                  </th>
                  <th scope="col" className="gl-mono px-3 py-2.5 text-right text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                    Rate
                  </th>
                  <th scope="col" className="gl-mono px-3 py-2.5 text-right text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                    Storage
                  </th>
                  <th scope="col" className="gl-mono px-4 py-2.5 text-right text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((wh, idx) => {
                  const pct = Math.min(100, Math.round((wh.mtdCredits / wh.budgetCredits) * 100));
                  const barColor =
                    pct >= 95
                      ? "var(--destructive)"
                      : pct >= warningThresholdPct
                        ? "var(--warning)"
                        : "var(--primary)";
                  const selected = selectedWarehouse?.id === wh.id;
                  const effectiveStatus: WarehouseStatus =
                    pct >= warningThresholdPct && wh.status !== "suspended"
                      ? "warning"
                      : wh.status;

                  return (
                    <tr
                      key={wh.id}
                      aria-selected={selected}
                      className={`gl-row-interactive border-b border-[var(--gl-border-subtle)] last:border-b-0 ${
                        selected ? "bg-[var(--gl-surface-active)]" : ""
                      }`}
                    >
                      <td className="relative px-4 py-3">
                        {selected && (
                          <span
                            className="gl-tab-snap absolute inset-y-1.5 left-0 w-0.5 rounded-[var(--radius-xs)] bg-[var(--primary)]"
                            aria-hidden="true"
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => setSelectedId(wh.id)}
                          className="flex flex-col text-left"
                        >
                          <span className="gl-mono text-[12px] font-semibold text-[var(--gl-sky-ink)]">
                            {wh.name}
                          </span>
                          <span className="gl-mono mt-0.5 text-[10px] text-[var(--muted-foreground)]">
                            {wh.size} · {wh.owner} · {wh.region}
                          </span>
                        </button>
                      </td>

                      <td className="px-3 py-3">
                        <StatusBadge status={effectiveStatus} compact />
                      </td>

                      <td className="min-w-[190px] px-3 py-3">
                        <div className="flex items-center justify-between gap-2 gl-mono text-[11px]">
                          <span className="font-medium text-[var(--foreground)]">
                            {wh.mtdCredits.toLocaleString()} / {wh.budgetCredits.toLocaleString()} cr
                          </span>
                          <span className="text-[var(--muted-foreground)]">{pct}%</span>
                        </div>
                        <div
                          role="progressbar"
                          aria-label={`${wh.name} credit budget usage`}
                          aria-valuenow={pct}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          className="gl-meter-track mt-1.5 h-2 w-full"
                        >
                          <div
                            className="gl-meter-fill h-full rounded-full"
                            style={
                              {
                                width: `${pct}%`,
                                backgroundColor: barColor,
                                "--gl-delay": `${Math.min(idx * 45, 220)}ms`,
                              } as CSSProperties
                            }
                          />
                        </div>
                      </td>

                      <td className="gl-mono px-3 py-3 text-right text-[12px] font-medium text-[var(--foreground)]">
                        {wh.creditsPerHour.toFixed(1)} cr/hr
                      </td>

                      <td className="gl-mono px-3 py-3 text-right text-[12px] text-[var(--foreground)]">
                        {wh.storageTb.toFixed(1)} TB
                      </td>

                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleWarehousePower(wh.id)}
                            className="gl-btn-outline px-2.5 py-1 text-[10px] uppercase"
                          >
                            {wh.status === "suspended" ? (
                              <Play className="h-3 w-3" weight="fill" aria-hidden="true" />
                            ) : (
                              <Pause className="h-3 w-3" weight="fill" aria-hidden="true" />
                            )}
                            <span>{wh.status === "suspended" ? "Resume" : "Suspend"}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => scaleUpWarehouse(wh.id)}
                            disabled={wh.size === "X-LARGE"}
                            className="gl-btn-outline px-2.5 py-1 text-[10px] uppercase disabled:opacity-[var(--disabled-opacity)]"
                          >
                            <span>Scale Up</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Selected Warehouse Telemetry Strip */}
          {selectedWarehouse && (
            <div
              key={selectedWarehouse.id}
              className="gl-row-fade flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--gl-surface-raised)] px-4 py-2.5 gl-mono text-[11px]"
            >
              <div className="flex flex-wrap items-center gap-4 text-[var(--muted-foreground)]">
                <span>
                  Selected:{" "}
                  <strong className="font-semibold text-[var(--foreground)]">
                    {selectedWarehouse.name}
                  </strong>
                </span>
                <span>
                  Auto-Suspend: <strong className="text-[var(--foreground)]">{selectedWarehouse.autoSuspendSec}s</strong>
                </span>
                <span>
                  Queued: <strong className="text-[var(--foreground)]">{selectedWarehouse.queuedQueries}</strong>
                </span>
                <span>
                  Result Cache: <strong className="text-[var(--gl-emerald-ink)]">{selectedWarehouse.cacheHitPct.toFixed(1)}%</strong>
                </span>
              </div>
              <span className="text-[var(--muted-foreground)]">
                Est. storage: ${(selectedWarehouse.storageTb * storageRateUsdPerTb).toFixed(2)}/mo
              </span>
            </div>
          )}
        </>
      )}
    </section>
  );
}
