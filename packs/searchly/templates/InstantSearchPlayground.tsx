"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Code,
  Copy,
  Funnel,
  Gauge,
  Lightning,
  MagnifyingGlass,
  SlidersHorizontal,
  Sparkle,
  WarningCircle,
  X,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export type RetrievalMode = "hybrid" | "keyword" | "vector";

export interface SearchHitRecord {
  id: string;
  title: string;
  category: string;
  tier: "Core" | "Enterprise" | "Edge";
  snippet: string;
  endpoint: string;
  inStock: boolean;
  keywordScore: number;
  vectorScore: number;
  latencyMs: number;
  tags: string[];
}

export interface InstantSearchPlaygroundProps {
  indexName?: string;
  records?: SearchHitRecord[];
  state?: "ready" | "loading" | "empty" | "error";
  errorMessage?: string;
  defaultMode?: RetrievalMode;
  onSelectHit?: (hit: SearchHitRecord) => void;
  onResetState?: () => void;
}

const DEFAULT_RECORDS: SearchHitRecord[] = [
  {
    id: "hit-01",
    title: "Northstar Adaptive Facet Engine",
    category: "Catalog API",
    tier: "Enterprise",
    snippet: "Sub-5ms dynamic facet pruning with disjunctive count caching across multi-region catalog shards.",
    endpoint: "/v1/indexes/northstar_catalog_prod/query",
    inStock: true,
    keywordScore: 0.96,
    vectorScore: 0.94,
    latencyMs: 3.4,
    tags: ["facets", "disjunctive", "edge-cache"],
  },
  {
    id: "hit-02",
    title: "Kestrel Neural Hybrid Reranker",
    category: "AI Discovery",
    tier: "Enterprise",
    snippet: "Blends BM25 lexical precision with 768-dim dense embeddings for intent-aware zero-result recovery.",
    endpoint: "/v1/indexes/kestrel_docs_v4/hybrid",
    inStock: true,
    keywordScore: 0.89,
    vectorScore: 0.99,
    latencyMs: 5.8,
    tags: ["vector", "semantic", "rerank"],
  },
  {
    id: "hit-03",
    title: "Vesper Typo-Tolerant Prefix Trie",
    category: "Core Search",
    tier: "Core",
    snippet: "Instant search-as-you-type autocomplete tolerating two edit-distance typos with phonetic fallback.",
    endpoint: "/v1/indexes/vesper_help_center/autocomplete",
    inStock: true,
    keywordScore: 0.95,
    vectorScore: 0.84,
    latencyMs: 2.7,
    tags: ["typo-tolerance", "prefix", "autocomplete"],
  },
  {
    id: "hit-04",
    title: "Arbor Geo-Radius Store Locator",
    category: "Geo Search",
    tier: "Edge",
    snippet: "Bounding-box and radial distance ranking synced with regional fulfillment inventory feeds.",
    endpoint: "/v1/indexes/arbor_stores_global/geo",
    inStock: true,
    keywordScore: 0.86,
    vectorScore: 0.81,
    latencyMs: 4.1,
    tags: ["geo", "bounding-box", "inventory"],
  },
  {
    id: "hit-05",
    title: "Helios Merchandizing Pin Rules",
    category: "Catalog API",
    tier: "Enterprise",
    snippet: "Contextual query triggers that promote seasonal SKU bundles while preserving facet integrity.",
    endpoint: "/v1/indexes/helios_retail_main/rules",
    inStock: false,
    keywordScore: 0.88,
    vectorScore: 0.87,
    latencyMs: 3.9,
    tags: ["rules", "pinning", "merchandizing"],
  },
  {
    id: "hit-06",
    title: "Cinder Real-Time Log Indexing Pipeline",
    category: "Core Search",
    tier: "Core",
    snippet: "Streaming JSON ingestion with atomic batch commits and sub-second write-to-search visibility.",
    endpoint: "/v1/indexes/cinder_events_live/batch",
    inStock: true,
    keywordScore: 0.91,
    vectorScore: 0.79,
    latencyMs: 3.2,
    tags: ["ingestion", "streaming", "atomic"],
  },
];

function highlightText(text: string, term: string) {
  const clean = term.trim();
  if (!clean) return text;
  const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return parts.map((part, idx) =>
    part.toLowerCase() === clean.toLowerCase() ? (
      <mark key={idx} className="sr-mark">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

/**
 * Searchly signature instant search & AI discovery playground.
 * Combines a full-pill search input, hybrid/keyword/vector retrieval toggle,
 * sub-10ms animated latency gauge (.sr-latency-snap), interactive removable
 * facet chips (.sr-facet-pop), cascaded hit rows (.sr-hit-cascade),
 * score meters (.sr-score-fill), JSON response tab, and full Loading/Empty/Error states.
 */
export function InstantSearchPlayground({
  indexName = "northstar_catalog_prod",
  records = DEFAULT_RECORDS,
  state = "ready",
  errorMessage = "ERR_CLUSTER_TIMEOUT · Edge node eu-central-2 exceeded 120ms budget while resolving vector shard.",
  defaultMode = "hybrid",
  onSelectHit,
  onResetState,
}: InstantSearchPlaygroundProps) {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<RetrievalMode>(defaultMode);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [viewTab, setViewTab] = useState<"hits" | "json">("hits");
  const [selectedHitId, setSelectedHitId] = useState<string>(records[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const el = stageRef.current;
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

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of records) {
      counts.set(r.category, (counts.get(r.category) ?? 0) + 1);
    }
    return Array.from(counts.entries());
  }, [records]);

  const scoredHits = useMemo(() => {
    const q = query.trim().toLowerCase();
    return records
      .filter((r) => {
        if (selectedCategories.length > 0 && !selectedCategories.includes(r.category)) {
          return false;
        }
        if (onlyAvailable && !r.inStock) return false;
        if (!q) return true;
        return (
          r.title.toLowerCase().includes(q) ||
          r.snippet.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q) ||
          r.tags.some((t) => t.toLowerCase().includes(q))
        );
      })
      .map((r) => {
        const composite =
          mode === "keyword"
            ? r.keywordScore
            : mode === "vector"
              ? r.vectorScore
              : Number((r.keywordScore * 0.45 + r.vectorScore * 0.55).toFixed(3));
        return { ...r, composite };
      })
      .sort((a, b) => b.composite - a.composite);
  }, [records, query, selectedCategories, onlyAvailable, mode]);

  const queryLatencyMs = useMemo(() => {
    const base = mode === "keyword" ? 2.4 : mode === "vector" ? 5.6 : 4.1;
    const facetCost = selectedCategories.length * 0.35 + (onlyAvailable ? 0.2 : 0);
    const termDelta = Math.min(1.6, query.trim().length * 0.09);
    return Number((base + facetCost + termDelta).toFixed(1));
  }, [mode, selectedCategories.length, onlyAvailable, query]);

  const activeHit = scoredHits.find((h) => h.id === selectedHitId) ?? scoredHits[0] ?? null;
  const latencyBudgetPct = Math.min(100, Math.round((queryLatencyMs / 10) * 100));

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const resetFilters = () => {
    setQuery("");
    setSelectedCategories([]);
    setOnlyAvailable(false);
    onResetState?.();
  };

  const jsonPayload = useMemo(
    () =>
      JSON.stringify(
        {
          index: indexName,
          query,
          mode,
          processingTimeMS: queryLatencyMs,
          nbHits: scoredHits.length,
          facets: { category: selectedCategories, availableOnly: onlyAvailable },
          hits: scoredHits.slice(0, 3).map((h) => ({
            objectId: h.id,
            title: h.title,
            category: h.category,
            score: h.composite,
            endpoint: h.endpoint,
          })),
        },
        null,
        2
      ),
    [indexName, query, mode, queryLatencyMs, scoredHits, selectedCategories, onlyAvailable]
  );

  const handleCopyJson = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(jsonPayload);
    }
    setCopied(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      ref={stageRef}
      aria-label="Instant search playground"
      className="sr-panel-featured sr-stage-fade overflow-hidden"
    >
      {/* Top Search Pill & Latency Telemetry Header */}
      <div className="border-b border-[var(--border)] bg-[var(--sr-panel-inset)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="sr-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[var(--highlight)]">
              {indexName}
            </span>
            <StatusBadge
              status={state === "error" ? "error" : mode === "hybrid" ? "hybrid" : "live"}
              latencyMs={queryLatencyMs}
              compact
            />
          </div>

          <div
            role="tablist"
            aria-label="Retrieval mode"
            className="inline-flex rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] p-0.5"
          >
            {(
              [
                { id: "hybrid", label: "Hybrid AI" },
                { id: "keyword", label: "Keyword" },
                { id: "vector", label: "Vector" },
              ] as const
            ).map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(tab.id)}
                  className={`rounded-[var(--radius-xs)] px-2.5 py-1 text-[12px] font-semibold transition-colors ${
                    active
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Pill Instant Search Input */}
        <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-center">
          <div className="sr-search-pill flex flex-1 items-center gap-2.5 px-4 py-2.5">
            <MagnifyingGlass
              className="h-4 w-4 shrink-0 text-[var(--highlight)]"
              weight="bold"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape" && query.length > 0) {
                  e.stopPropagation();
                  setQuery("");
                }
              }}
              placeholder="Query catalog records, vector endpoints, typo-tolerant terms..."
              aria-label="Instant search playground query"
              className="w-full bg-transparent text-[14px] text-[var(--foreground)] placeholder:text-[var(--sr-faint)] outline-none"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="rounded-full p-1 text-[var(--muted-foreground)] hover:bg-[var(--sr-surface-hover)] hover:text-[var(--foreground)]"
              >
                <X className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Sub-10ms Latency Bar Gauge */}
          <div className="w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 md:w-[220px]">
            <div className="flex items-center justify-between sr-mono text-[11px]">
              <span className="inline-flex items-center gap-1 text-[var(--muted-foreground)]">
                <Gauge className="h-3.5 w-3.5 text-[var(--highlight)]" weight="regular" aria-hidden="true" />
                Edge p95
              </span>
              <span className="font-semibold text-[var(--highlight)]">
                {queryLatencyMs.toFixed(1)} ms
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--sr-panel-inset)]">
              <div
                key={`${queryLatencyMs}-${mode}`}
                className="sr-latency-snap h-full rounded-full bg-[var(--highlight)]"
                style={{ width: `${latencyBudgetPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Active Removable Facet Chips */}
        {(selectedCategories.length > 0 || onlyAvailable) && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5" aria-label="Active facet filters">
            {selectedCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => toggleCategory(cat)}
                className="sr-facet-pop sr-mono inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--sr-cyan-border)] bg-[var(--sr-cyan-wash)] px-2 py-0.5 text-[11px] font-medium text-[var(--highlight)]"
              >
                <span>category:{cat}</span>
                <X className="h-3 w-3" weight="bold" aria-hidden="true" />
              </button>
            ))}
            {onlyAvailable && (
              <button
                type="button"
                onClick={() => setOnlyAvailable(false)}
                className="sr-facet-pop sr-mono inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--sr-emerald-border)] bg-[var(--sr-emerald-wash)] px-2 py-0.5 text-[11px] font-medium text-[var(--sr-emerald)]"
              >
                <span>status:ready</span>
                <X className="h-3 w-3" weight="bold" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={resetFilters}
              className="sr-mono ml-1 text-[11px] text-[var(--sr-blue-link)] underline underline-offset-4 hover:opacity-85"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Main Split: Facet Rail + Hit Cascade / JSON View */}
      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr]">
        {/* Facets Sidebar */}
        <div className="border-b border-[var(--border)] bg-[var(--sr-panel-inset)] p-4 lg:border-r lg:border-b-0">
          <div className="flex items-center justify-between">
            <span className="sr-mono inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
              <Funnel className="h-3.5 w-3.5 text-[var(--accent)]" weight="regular" aria-hidden="true" />
              Facets
            </span>
            <span className="sr-mono text-[10px] text-[var(--muted-foreground)]">
              {scoredHits.length} hits
            </span>
          </div>

          <div className="mt-3 space-y-1">
            {categories.map(([cat, count]) => {
              const active = selectedCategories.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleCategory(cat)}
                  className={`flex w-full items-center justify-between rounded-[var(--radius-sm)] border px-2.5 py-1.5 text-[12px] transition-colors ${
                    active
                      ? "border-[var(--sr-blue-border)] bg-[var(--sr-surface-active)] font-medium text-[var(--foreground)]"
                      : "border-transparent text-[var(--muted-foreground)] hover:bg-[var(--sr-surface-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span className="truncate">{cat}</span>
                  <span className="sr-mono text-[11px]">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 border-t border-[var(--border)] pt-3">
            <label className="flex items-center justify-between gap-2 text-[12px] text-[var(--foreground)]">
              <span>Ready shards only</span>
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
                className="h-4 w-4 rounded-[var(--radius-xs)] accent-[var(--primary)]"
              />
            </label>
          </div>
        </div>

        {/* Hits & JSON Response Column */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--sr-surface-raised)] px-4 py-2">
            <div role="tablist" aria-label="Search response view" className="flex items-center gap-1">
              {(
                [
                  { id: "hits", label: "Ranked Hits", Icon: Sparkle },
                  { id: "json", label: "JSON Payload", Icon: Code },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = viewTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setViewTab(id)}
                    className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1 text-[12px] font-medium transition-colors ${
                      active
                        ? "bg-[var(--sr-surface-active)] text-[var(--foreground)]"
                        : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2" aria-live="polite">
              <span className="sr-mono text-[11px] text-[var(--muted-foreground)]">
                {scoredHits.length} results in {queryLatencyMs.toFixed(1)} ms
              </span>
              {viewTab === "json" && (
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="sr-btn-outline px-2.5 py-1 text-[11px]"
                >
                  {copied ? (
                    <Check className="h-3 w-3 text-[var(--sr-emerald)]" weight="bold" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3 w-3" weight="regular" aria-hidden="true" />
                  )}
                  <span>{copied ? "Copied" : "Copy JSON"}</span>
                </button>
              )}
            </div>
          </div>

          {state === "loading" ? (
            <div className="space-y-3 p-4" aria-busy="true" aria-label="Loading search hits">
              <div className="sr-skeleton h-5 w-1/3" />
              <div className="sr-skeleton h-16 w-full" />
              <div className="sr-skeleton h-16 w-full" />
              <div className="sr-skeleton h-16 w-5/6" />
            </div>
          ) : state === "error" ? (
            <div
              role="alert"
              className="m-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius)] border p-4"
              style={{
                backgroundColor: "var(--sr-crimson-wash)",
                borderColor: "var(--sr-crimson-border)",
              }}
            >
              <div className="flex items-start gap-2.5">
                <WarningCircle
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: "var(--sr-crimson)" }}
                  weight="fill"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-[13px] font-semibold text-[var(--foreground)]">
                    Search query failed
                  </div>
                  <p className="sr-mono mt-0.5 text-[11px]" style={{ color: "var(--sr-crimson)" }}>
                    {errorMessage}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="sr-btn-outline px-3 py-1.5 text-[12px]"
              >
                Retry query
              </button>
            </div>
          ) : state === "empty" || scoredHits.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <MagnifyingGlass
                className="h-8 w-8 text-[var(--muted-foreground)] opacity-60"
                weight="regular"
                aria-hidden="true"
              />
              <p className="mt-3 text-[15px] font-semibold text-[var(--foreground)]">
                No matching hits in {indexName}
              </p>
              <p className="mt-1 max-w-sm text-[13px] text-[var(--muted-foreground)]">
                Try relaxing facet filters, switching to Hybrid AI mode, or clearing the active query string.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="sr-btn-primary mt-4 px-4 py-2 text-[12px]"
              >
                Reset query & facets
              </button>
            </div>
          ) : viewTab === "json" ? (
            <pre
              className="sr-mono max-h-[380px] overflow-auto p-4 text-[11.5px] leading-[1.6]"
              style={{
                backgroundColor: "var(--sr-code-bg)",
                color: "var(--sr-code-foreground)",
              }}
            >
              {jsonPayload}
            </pre>
          ) : (
            <div className="divide-y divide-[var(--sr-border-subtle)]">
              {scoredHits.map((hit, idx) => {
                const selected = hit.id === activeHit?.id;
                const scorePct = Math.round(hit.composite * 100);
                return (
                  <button
                    key={`${hit.id}-${mode}`}
                    type="button"
                    onClick={() => {
                      setSelectedHitId(hit.id);
                      onSelectHit?.(hit);
                    }}
                    style={{ "--sr-stagger": `${Math.min(idx * 35, 175)}ms` } as React.CSSProperties}
                    className={`sr-hit-cascade flex w-full flex-col gap-2 px-4 py-3.5 text-left transition-colors ${
                      selected
                        ? "bg-[var(--sr-surface-active)]"
                        : "hover:bg-[var(--sr-surface-hover)]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className="truncate text-[14px] font-semibold text-[var(--foreground)]"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {highlightText(hit.title, query)}
                        </span>
                        <span className="sr-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--sr-panel-inset)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
                          {hit.category}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-3 sr-mono text-[11px]">
                        <span className="inline-flex items-center gap-1 text-[var(--highlight)]">
                          <Lightning className="h-3 w-3" weight="fill" aria-hidden="true" />
                          {hit.latencyMs.toFixed(1)} ms
                        </span>
                        <span className="font-semibold text-[var(--foreground)]">
                          {hit.composite.toFixed(3)}
                        </span>
                      </div>
                    </div>

                    <p className="text-[12.5px] leading-[1.5] text-[var(--sr-ink-secondary)]">
                      {highlightText(hit.snippet, query)}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
                      <span className="sr-mono truncate text-[11px] text-[var(--muted-foreground)]">
                        {hit.endpoint}
                      </span>
                      <div className="flex items-center gap-2">
                        <SlidersHorizontal
                          className="h-3 w-3 text-[var(--accent)]"
                          weight="regular"
                          aria-hidden="true"
                        />
                        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-[var(--sr-panel-inset)]">
                          <div
                            className="sr-score-fill h-full rounded-full bg-[var(--accent)]"
                            style={{ width: `${scorePct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
