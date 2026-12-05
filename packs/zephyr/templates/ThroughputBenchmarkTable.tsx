"use client";

import { useMemo, useState } from "react";
import {
  ArrowCounterClockwise,
  CaretDown,
  CaretUp,
  CaretUpDown,
  Check,
  Copy,
  MagnifyingGlass,
  TerminalWindow,
} from "@phosphor-icons/react";
import { StatusBadge, type InferenceStatus } from "./StatusBadge";

export type PrecisionTier = "ALL" | "FP8" | "BF16" | "FP4";
export type BenchmarkSortKey = "outputTokPerSec" | "ttftMs" | "itlMs" | "pricePerMillion";

export interface BenchmarkEndpoint {
  id: string;
  modelSlug: string;
  family: string;
  precision: Exclude<PrecisionTier, "ALL">;
  contextWindow: string;
  outputTokPerSec: number;
  ttftMs: number;
  itlMs: number;
  pricePerMillion: number;
  status: InferenceStatus;
}

export interface ThroughputBenchmarkTableProps {
  endpoints?: BenchmarkEndpoint[];
  defaultPrecision?: PrecisionTier;
  density?: "standard" | "compact";
  onSelectEndpoint?: (endpoint: BenchmarkEndpoint) => void;
  className?: string;
}

const DEFAULT_ENDPOINTS: BenchmarkEndpoint[] = [
  {
    id: "ep-northstar-72b-fp8",
    modelSlug: "northstar-72b-instruct",
    family: "Northstar Labs · 72B Dense",
    precision: "FP8",
    contextWindow: "128K",
    outputTokPerSec: 412.8,
    ttftMs: 64,
    itlMs: 2.4,
    pricePerMillion: 0.32,
    status: "active",
  },
  {
    id: "ep-vesper-8b-fp8",
    modelSlug: "vesper-8b-fast",
    family: "Vesper Research · 8B Turbo",
    precision: "FP8",
    contextWindow: "64K",
    outputTokPerSec: 712.5,
    ttftMs: 31,
    itlMs: 1.4,
    pricePerMillion: 0.08,
    status: "active",
  },
  {
    id: "ep-kestrel-14b-fp8",
    modelSlug: "kestrel-14b-code",
    family: "Kestrel Compute · 14B Code",
    precision: "FP8",
    contextWindow: "128K",
    outputTokPerSec: 534.2,
    ttftMs: 42,
    itlMs: 1.9,
    pricePerMillion: 0.14,
    status: "active",
  },
  {
    id: "ep-arbor-405b-fp4",
    modelSlug: "arbor-405b-reason",
    family: "Arbor Systems · 405B MoE",
    precision: "FP4",
    contextWindow: "256K",
    outputTokPerSec: 284.1,
    ttftMs: 92,
    itlMs: 3.5,
    pricePerMillion: 0.88,
    status: "scaling",
  },
  {
    id: "ep-helios-32b-bf16",
    modelSlug: "helios-32b-vision",
    family: "Helios AI · 32B Multimodal",
    precision: "BF16",
    contextWindow: "128K",
    outputTokPerSec: 348.6,
    ttftMs: 74,
    itlMs: 2.9,
    pricePerMillion: 0.44,
    status: "active",
  },
  {
    id: "ep-cinder-embed-bf16",
    modelSlug: "cinder-embed-v4",
    family: "Cinder Foundry · Vector",
    precision: "BF16",
    contextWindow: "32K",
    outputTokPerSec: 940.2,
    ttftMs: 19,
    itlMs: 1.1,
    pricePerMillion: 0.04,
    status: "active",
  },
];

const PRECISION_TABS: PrecisionTier[] = ["ALL", "FP8", "BF16", "FP4"];

/**
 * Zero-fluff Zephyr API benchmark table featuring precision tabs with
 * tab-underline-draw animation, multi-column numeric sorting (aria-sort),
 * violet-amber throughput calibration meters, slug clipboard copy, and empty recovery.
 */
export function ThroughputBenchmarkTable({
  endpoints = DEFAULT_ENDPOINTS,
  defaultPrecision = "ALL",
  density = "standard",
  onSelectEndpoint,
  className = "",
}: ThroughputBenchmarkTableProps) {
  const [precision, setPrecision] = useState<PrecisionTier>(defaultPrecision);
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<BenchmarkSortKey>("outputTokPerSec");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [liveNotice, setLiveNotice] = useState("");

  const maxTokPerSec = useMemo(
    () => Math.max(1, ...endpoints.map((ep) => ep.outputTokPerSec)),
    [endpoints],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = endpoints.filter((ep) => {
      if (precision !== "ALL" && ep.precision !== precision) return false;
      if (!q) return true;
      return `${ep.modelSlug} ${ep.family} ${ep.precision}`.toLowerCase().includes(q);
    });

    return [...list].sort((a, b) => {
      const delta = a[sortKey] - b[sortKey];
      return sortDir === "asc" ? delta : -delta;
    });
  }, [endpoints, precision, query, sortKey, sortDir]);

  const handleSort = (key: BenchmarkSortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "desc" ? "asc" : "desc"));
    } else {
      setSortKey(key);
      setSortDir(key === "outputTokPerSec" ? "desc" : "asc");
    }
  };

  const handleCopySlug = (ep: BenchmarkEndpoint) => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(ep.modelSlug).catch(() => {});
    }
    setCopiedId(ep.id);
    setLiveNotice(`Copied endpoint slug ${ep.modelSlug}`);
    window.setTimeout(() => {
      setCopiedId((current) => (current === ep.id ? null : current));
    }, 1800);
  };

  const handleReset = () => {
    setPrecision("ALL");
    setQuery("");
    setSortKey("outputTokPerSec");
    setSortDir("desc");
  };

  const renderSortIcon = (key: BenchmarkSortKey) => {
    if (sortKey !== key) {
      return <CaretUpDown className="h-3 w-3 text-[var(--muted-foreground)]" aria-hidden="true" />;
    }
    return sortDir === "desc" ? (
      <CaretDown className="h-3 w-3 text-[var(--primary)]" aria-hidden="true" />
    ) : (
      <CaretUp className="h-3 w-3 text-[var(--primary)]" aria-hidden="true" />
    );
  };

  const ariaSortFor = (key: BenchmarkSortKey): "ascending" | "descending" | "none" => {
    if (sortKey !== key) return "none";
    return sortDir === "asc" ? "ascending" : "descending";
  };

  const rowPadding = density === "compact" ? "py-2" : "py-3";

  return (
    <section aria-label="API throughput benchmarks" className={`zp-panel overflow-hidden ${className}`}>
      <div className="sr-only" role="status" aria-live="polite">
        {liveNotice}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--app-bg)] px-4 pt-3">
        <div role="tablist" aria-label="Precision filter" className="flex items-center gap-1">
          {PRECISION_TABS.map((tier) => {
            const active = precision === tier;
            return (
              <button
                key={tier}
                type="button"
                role="tab"
                aria-selected={active}
                data-active={active}
                onClick={() => setPrecision(tier)}
                className={`zp-tab px-3 pb-2.5 pt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] ${
                  active
                    ? "text-[var(--foreground)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {tier}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 pb-2.5">
          <div className="flex items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5">
            <MagnifyingGlass className="h-3.5 w-3.5 text-[var(--muted-foreground)]" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Filter benchmark endpoints"
              placeholder="Filter model slug..."
              className="w-40 sm:w-52 bg-transparent font-mono text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-8 text-center">
          <TerminalWindow
            className="mx-auto mb-2.5 h-5 w-5 text-[var(--muted-foreground)]"
            aria-hidden="true"
          />
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[var(--foreground)]">
            No endpoints match the active filter set
          </p>
          <p className="mt-1 text-xs text-[var(--muted-foreground)]">
            Precision &ldquo;{precision}&rdquo; and query &ldquo;{query}&rdquo; returned 0 benchmark rows.
          </p>
          <button type="button" onClick={handleReset} className="zp-btn-primary mt-4">
            <ArrowCounterClockwise className="h-3.5 w-3.5" aria-hidden="true" />
            <span>RESET BENCHMARK FILTERS</span>
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface)] font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]">
                <th scope="col" className="px-4 py-2.5 font-medium">
                  MODEL / ENDPOINT
                </th>
                <th scope="col" className="px-3 py-2.5 font-medium">
                  PREC
                </th>
                <th
                  scope="col"
                  aria-sort={ariaSortFor("outputTokPerSec")}
                  className="px-3 py-2.5 font-medium text-right"
                >
                  <button
                    type="button"
                    onClick={() => handleSort("outputTokPerSec")}
                    className="inline-flex items-center gap-1 hover:text-[var(--foreground)]"
                  >
                    <span>OUTPUT TOK/S</span>
                    {renderSortIcon("outputTokPerSec")}
                  </button>
                </th>
                <th
                  scope="col"
                  aria-sort={ariaSortFor("ttftMs")}
                  className="px-3 py-2.5 font-medium text-right"
                >
                  <button
                    type="button"
                    onClick={() => handleSort("ttftMs")}
                    className="inline-flex items-center gap-1 hover:text-[var(--foreground)]"
                  >
                    <span>TTFT P50</span>
                    {renderSortIcon("ttftMs")}
                  </button>
                </th>
                <th
                  scope="col"
                  aria-sort={ariaSortFor("itlMs")}
                  className="px-3 py-2.5 font-medium text-right"
                >
                  <button
                    type="button"
                    onClick={() => handleSort("itlMs")}
                    className="inline-flex items-center gap-1 hover:text-[var(--foreground)]"
                  >
                    <span>ITL P99</span>
                    {renderSortIcon("itlMs")}
                  </button>
                </th>
                <th
                  scope="col"
                  aria-sort={ariaSortFor("pricePerMillion")}
                  className="px-3 py-2.5 font-medium text-right"
                >
                  <button
                    type="button"
                    onClick={() => handleSort("pricePerMillion")}
                    className="inline-flex items-center gap-1 hover:text-[var(--foreground)]"
                  >
                    <span>$/1M TOK</span>
                    {renderSortIcon("pricePerMillion")}
                  </button>
                </th>
                <th scope="col" className="px-4 py-2.5 font-medium text-right">
                  STATUS
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {filtered.map((ep) => {
                const meterPct = Math.round((ep.outputTokPerSec / maxTokPerSec) * 100);
                const isCopied = copiedId === ep.id;
                return (
                  <tr
                    key={ep.id}
                    onClick={() => onSelectEndpoint?.(ep)}
                    className="transition-colors hover:bg-[var(--zp-surface-hover)]"
                  >
                    <td className={`px-4 ${rowPadding}`}>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[var(--foreground)]">
                          {ep.modelSlug}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopySlug(ep);
                          }}
                          aria-label={`Copy ${ep.modelSlug}`}
                          className="inline-flex items-center gap-1 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--app-bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)] hover:border-[var(--zp-border-strong)] hover:text-[var(--foreground)]"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-2.5 w-2.5 text-[var(--success)]" aria-hidden="true" />
                              <span className="text-[var(--success)]">COPIED</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-2.5 w-2.5" aria-hidden="true" />
                              <span>COPY</span>
                            </>
                          )}
                        </button>
                      </div>
                      <div className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                        {ep.family} · {ep.contextWindow} CTX
                      </div>
                    </td>

                    <td className={`px-3 ${rowPadding}`}>
                      <span className="rounded-[var(--radius)] border border-[var(--zp-violet-border)] bg-[var(--zp-violet-wash)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--highlight)]">
                        {ep.precision}
                      </span>
                    </td>

                    <td className={`px-3 ${rowPadding} text-right`}>
                      <div className="ml-auto w-36">
                        <div className="font-mono text-xs font-semibold text-[var(--foreground)] tabular-nums">
                          {ep.outputTokPerSec.toFixed(1)} tok/s
                        </div>
                        <div className="zp-meter-track mt-1">
                          <div className="zp-meter-fill" style={{ width: `${meterPct}%` }} />
                        </div>
                      </div>
                    </td>

                    <td className={`px-3 ${rowPadding} text-right font-mono text-xs text-[var(--foreground)] tabular-nums`}>
                      {ep.ttftMs} ms
                    </td>

                    <td className={`px-3 ${rowPadding} text-right font-mono text-xs text-[var(--muted-foreground)] tabular-nums`}>
                      {ep.itlMs.toFixed(1)} ms
                    </td>

                    <td className={`px-3 ${rowPadding} text-right font-mono text-xs font-semibold text-[var(--primary)] tabular-nums`}>
                      ${ep.pricePerMillion.toFixed(2)}
                    </td>

                    <td className={`px-4 ${rowPadding} text-right`}>
                      <StatusBadge state={ep.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
