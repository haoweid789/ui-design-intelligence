"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  Code,
  Copy,
  Database,
  FileSql,
  Play,
  SlidersHorizontal,
  Table,
  WarningCircle,
} from "@phosphor-icons/react";
import { StatusBadge, type WarehouseStatus } from "./StatusBadge";

export interface SqlWorksheetPreset {
  id: string;
  filename: string;
  warehouse: string;
  schema: string;
  cached: boolean;
  durationMs: number;
  bytesScanned: string;
  sql: string;
  rows: Record<string, string | number>[];
  profileSteps: string[];
}

export interface SqlQueryWorkbenchProps {
  worksheets?: SqlWorksheetPreset[];
  state?: "ready" | "loading" | "empty" | "error";
  errorMessage?: string;
  onRunSql?: (worksheet: SqlWorksheetPreset, sql: string) => void;
  onResetState?: () => void;
}

const DEFAULT_WORKSHEETS: SqlWorksheetPreset[] = [
  {
    id: "daily-credit-burn",
    filename: "daily_credit_burn.sql",
    warehouse: "ANALYTICS_WH · MEDIUM",
    schema: "ANALYTICS_DB.FINOPS",
    cached: false,
    durationMs: 184,
    bytesScanned: "420.6 MB",
    sql: `SELECT warehouse_name,
       DATE_TRUNC('day', start_time) AS usage_day,
       ROUND(SUM(credits_used), 2) AS total_credits,
       ROUND(AVG(cache_hit_pct), 1) AS cache_hit_pct
FROM analytics_db.finops.warehouse_metering
WHERE start_time >= CURRENT_DATE - 7
GROUP BY 1, 2
ORDER BY total_credits DESC
LIMIT 5;`,
    rows: [
      { warehouse_name: "TRANSFORM_ELT_WH", usage_day: "2026-12-04", total_credits: 312.4, cache_hit_pct: 68.1 },
      { warehouse_name: "ANALYTICS_WH", usage_day: "2026-12-04", total_credits: 214.8, cache_hit_pct: 92.4 },
      { warehouse_name: "INGEST_STREAM_WH", usage_day: "2026-12-04", total_credits: 96.2, cache_hit_pct: 79.5 },
      { warehouse_name: "FEATURE_SCORING_WH", usage_day: "2026-12-03", total_credits: 84.0, cache_hit_pct: 88.0 },
    ],
    profileSteps: [
      "Stage 1 · TableScan (warehouse_metering) — 48 / 920 micro-partitions scanned (94.8% pruned)",
      "Stage 2 · Aggregate (GROUP BY warehouse_name, usage_day) — Local hash memory 18.4 MB",
      "Stage 3 · TopK Sort (total_credits DESC, LIMIT 5) — 11 ms · Spill to disk: 0 B",
      "Total Execution: 184 ms · Bytes Scanned: 420.6 MB · Warehouse: ANALYTICS_WH (MEDIUM)",
    ],
  },
  {
    id: "partition-pruning",
    filename: "partition_pruning_audit.sql",
    warehouse: "TRANSFORM_ELT_WH · LARGE",
    schema: "ANALYTICS_DB.MARTS",
    cached: true,
    durationMs: 42,
    bytesScanned: "0 B (Cache)",
    sql: `SELECT table_name,
       cluster_key,
       active_tb,
       pruning_ratio_pct
FROM analytics_db.marts.storage_clustering_health
WHERE active_tb > 2.0
ORDER BY active_tb DESC;`,
    rows: [
      { table_name: "FACT_TELEMETRY_EVENTS", cluster_key: "EVENT_DAY", active_tb: 28.4, pruning_ratio_pct: 96.2 },
      { table_name: "FACT_BILLING_USAGE", cluster_key: "ACCOUNT_ID", active_tb: 14.1, pruning_ratio_pct: 94.5 },
      { table_name: "DIM_CUSTOMER_SNAPSHOTS", cluster_key: "UPDATED_AT", active_tb: 6.8, pruning_ratio_pct: 91.0 },
    ],
    profileSteps: [
      "Stage 1 · ResultCacheHit — Reused materialized result set (< 24h TTL)",
      "Bytes Scanned: 0 B · Credits Consumed: 0.0000 cr · Duration: 42 ms",
    ],
  },
  {
    id: "table-storage-health",
    filename: "table_storage_health.sql",
    warehouse: "INGEST_STREAM_WH · SMALL",
    schema: "RAW_DB.STORAGE",
    cached: false,
    durationMs: 112,
    bytesScanned: "118.2 MB",
    sql: `SELECT database_name,
       active_tb,
       time_travel_tb,
       ROUND((active_tb + time_travel_tb) * 23.00, 2) AS est_monthly_usd
FROM raw_db.storage.account_storage_summary
ORDER BY est_monthly_usd DESC;`,
    rows: [
      { database_name: "ANALYTICS_DB", active_tb: 48.2, time_travel_tb: 4.1, est_monthly_usd: 1202.9 },
      { database_name: "RAW_INGEST_DB", active_tb: 36.5, time_travel_tb: 6.4, est_monthly_usd: 986.7 },
      { database_name: "ML_FEATURES_DB", active_tb: 16.5, time_travel_tb: 1.8, est_monthly_usd: 420.9 },
    ],
    profileSteps: [
      "Stage 1 · MetadataScan (account_storage_summary) — 12 partitions read (91.4% pruned)",
      "Stage 2 · Projection & Sort (est_monthly_usd DESC) — 6 ms",
      "Total Execution: 112 ms · Bytes Scanned: 118.2 MB · Spill: 0 B",
    ],
  },
];

/**
 * Glacier multi-tab SQL analytics worksheet workbench.
 * Pairs gl-tab-snap worksheet selectors with an arctic navy SQL deck,
 * Cmd/Ctrl+Enter execution, tabbed Results/Query Profile/JSON output,
 * tabular-nums precision, offscreen pause, and Loading/Empty/Error states.
 */
export function SqlQueryWorkbench({
  worksheets = DEFAULT_WORKSHEETS,
  state = "ready",
  errorMessage = "ERR_SQL_COMPILATION · Object 'ANALYTICS_DB.MARTS.FACT_CREDITS_V1' does not exist (Line 5)",
  onRunSql,
  onResetState,
}: SqlQueryWorkbenchProps) {
  const [activeId, setActiveId] = useState(worksheets[0]?.id ?? "");
  const activeSheet = worksheets.find((w) => w.id === activeId) ?? worksheets[0];

  const [drafts, setDrafts] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    for (const sheet of worksheets) map[sheet.id] = sheet.sql;
    return map;
  });
  const [outputTab, setOutputTab] = useState<"results" | "profile" | "json">("results");
  const [selectedRowIdx, setSelectedRowIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [lastMs, setLastMs] = useState(activeSheet?.durationMs ?? 184);
  const [runCount, setRunCount] = useState(1);
  const [copied, setCopied] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const runTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const el = panelRef.current;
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
      if (runTimerRef.current !== null) window.clearTimeout(runTimerRef.current);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  if (!activeSheet) return null;

  const currentSql = drafts[activeSheet.id] ?? activeSheet.sql;
  const lineNumbers = currentSql.split("\n").map((_, idx) => idx + 1);
  const columns = activeSheet.rows[0] ? Object.keys(activeSheet.rows[0]) : [];

  const handleSelectSheet = (sheet: SqlWorksheetPreset) => {
    setActiveId(sheet.id);
    setSelectedRowIdx(0);
    setLastMs(sheet.durationMs);
  };

  const handleRun = () => {
    if (running) return;
    setRunning(true);
    onRunSql?.(activeSheet, currentSql);
    const delta = ((runCount * 11) % 19) - 7;
    const nextMs = Math.max(18, activeSheet.durationMs + delta);
    runTimerRef.current = window.setTimeout(() => {
      setRunning(false);
      setLastMs(nextMs);
      setRunCount((c) => c + 1);
    }, 420);
  };

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(currentSql);
    }
    setCopied(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  const runBadgeStatus: WarehouseStatus = running
    ? "scaling"
    : state === "error"
      ? "failed"
      : activeSheet.cached
        ? "cached"
        : "running";

  return (
    <section
      ref={panelRef}
      aria-label="SQL analytics worksheet workbench"
      className="gl-card gl-band-rise overflow-hidden"
    >
      {/* Worksheet Tab Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--gl-surface-raised)] px-3.5 py-2.5">
        <div
          role="tablist"
          aria-label="SQL worksheets"
          className="flex flex-wrap items-center gap-1.5"
        >
          {worksheets.map((sheet) => {
            const active = sheet.id === activeSheet.id;
            return (
              <button
                key={sheet.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectSheet(sheet)}
                className={`relative gl-mono inline-flex items-center gap-1.5 rounded-[var(--radius)] border px-3 py-1.5 text-[11px] transition-colors ${
                  active
                    ? "border-[var(--border)] bg-[var(--card)] font-semibold text-[var(--foreground)]"
                    : "border-transparent text-[var(--muted-foreground)] hover:bg-[var(--gl-surface-hover)] hover:text-[var(--foreground)]"
                }`}
              >
                <FileSql className="h-3.5 w-3.5 text-[var(--gl-sky-ink)]" weight="regular" aria-hidden="true" />
                <span>{sheet.filename}</span>
                {active && (
                  <span
                    className="gl-tab-snap absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-[var(--primary)]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="gl-mono hidden items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-[11px] text-[var(--muted-foreground)] md:inline-flex">
            <Database className="h-3.5 w-3.5 text-[var(--gl-sky-ink)]" weight="regular" aria-hidden="true" />
            <span>{activeSheet.schema}</span>
          </span>

          <button
            type="button"
            onClick={handleCopy}
            className="gl-btn-outline px-3 py-1.5 text-[11px] uppercase"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[var(--success)]" weight="bold" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            )}
            <span>{copied ? "Copied" : "Copy SQL"}</span>
          </button>

          <button
            type="button"
            onClick={handleRun}
            disabled={running}
            className="gl-btn-primary gl-pill-lift px-4 py-1.5 text-[11px] uppercase disabled:opacity-[var(--disabled-opacity)]"
          >
            <Play className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
            <span>{running ? "Running..." : "Run SQL"}</span>
            <kbd className="gl-mono ml-0.5 hidden rounded-[var(--radius-xs)] border border-[var(--gl-navy-border)] px-1 text-[10px] sm:inline">
              ⌘↵
            </kbd>
          </button>
        </div>
      </div>

      {/* Arctic Navy SQL Editor Deck */}
      <div
        className="flex border-b border-[var(--gl-code-border)]"
        style={{
          backgroundColor: "var(--gl-code-bg)",
          color: "var(--gl-code-foreground)",
        }}
      >
        <div
          aria-hidden="true"
          className="gl-mono select-none border-r border-[var(--gl-code-border)] px-3.5 py-3 text-right text-[11px] leading-[1.6]"
          style={{ color: "var(--gl-code-muted)" }}
        >
          {lineNumbers.map((num) => (
            <div key={num}>{num}</div>
          ))}
        </div>
        <textarea
          value={currentSql}
          onChange={(e) =>
            setDrafts((prev) => ({
              ...prev,
              [activeSheet.id]: e.target.value,
            }))
          }
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
              e.preventDefault();
              handleRun();
            }
          }}
          spellCheck={false}
          rows={Math.max(5, lineNumbers.length)}
          aria-label={`SQL worksheet body for ${activeSheet.filename}`}
          className="gl-mono w-full resize-none bg-transparent px-4 py-3 text-[12px] leading-[1.6] outline-none"
          style={{ color: "var(--gl-code-foreground)" }}
        />
      </div>

      {/* Output Tabs & Execution Telemetry */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--gl-surface-raised)] px-3.5 py-2">
        <div role="tablist" aria-label="SQL output view" className="flex items-center gap-1">
          {(
            [
              { id: "results", label: "Results", Icon: Table },
              { id: "profile", label: "Query Profile", Icon: SlidersHorizontal },
              { id: "json", label: "JSON", Icon: Code },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = outputTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setOutputTab(id)}
                className={`relative inline-flex items-center gap-1.5 rounded-[var(--radius)] px-3 py-1 text-[12px] transition-colors ${
                  active
                    ? "bg-[var(--gl-surface-active)] font-semibold text-[var(--foreground)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5" aria-live="polite">
          <StatusBadge
            status={runBadgeStatus}
            label={
              running
                ? "Executing"
                : state === "error"
                  ? "Compilation Error"
                  : activeSheet.cached
                    ? `${lastMs} ms · Cache`
                    : `${lastMs} ms`
            }
            compact
          />
          <span className="gl-mono text-[11px] text-[var(--muted-foreground)]">
            {activeSheet.warehouse} · {activeSheet.bytesScanned} · run #{runCount}
          </span>
        </div>
      </div>

      {/* State-Aware Result Viewport */}
      {state === "loading" ? (
        <div className="space-y-2.5 p-4" aria-busy="true" aria-label="Executing SQL query">
          <div className="gl-skeleton h-4 w-1/4" />
          <div className="gl-skeleton h-8 w-full" />
          <div className="gl-skeleton h-8 w-full" />
          <div className="gl-skeleton h-8 w-5/6" />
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
                SQL execution failed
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
            onClick={onResetState ?? handleRun}
            className="gl-btn-outline px-3 py-1.5 text-[11px] uppercase"
          >
            Retry Worksheet
          </button>
        </div>
      ) : state === "empty" ? (
        <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
          <FileSql className="h-8 w-8 text-[var(--muted-foreground)] opacity-60" weight="regular" aria-hidden="true" />
          <p className="gl-display mt-2.5 text-[15px] font-bold text-[var(--foreground)]">
            Query returned 0 rows
          </p>
          <p className="mt-1 max-w-sm text-[13px] text-[var(--muted-foreground)]">
            Adjust your predicate window or run a verified sample analytics query against ANALYTICS_DB.
          </p>
          <button
            type="button"
            onClick={onResetState ?? handleRun}
            className="gl-btn-primary gl-pill-lift mt-4 px-4 py-2 text-[11px] uppercase"
          >
            Load Sample SQL
          </button>
        </div>
      ) : outputTab === "results" ? (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--gl-gutter)]">
                {columns.map((col) => {
                  const isNumeric = typeof activeSheet.rows[0]?.[col] === "number";
                  return (
                    <th
                      key={col}
                      scope="col"
                      className={`gl-mono px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)] ${
                        isNumeric ? "text-right" : "text-left"
                      }`}
                    >
                      {col}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {activeSheet.rows.map((row, idx) => {
                const selected = idx === selectedRowIdx;
                return (
                  <tr
                    key={idx}
                    aria-selected={selected}
                    className={`gl-row-interactive border-b border-[var(--gl-border-subtle)] last:border-b-0 ${
                      selected ? "bg-[var(--gl-surface-active)]" : ""
                    }`}
                  >
                    {columns.map((col, colIdx) => {
                      const val = row[col];
                      const isNumeric = typeof val === "number";
                      return (
                        <td
                          key={col}
                          className={`relative gl-mono px-4 py-2.5 text-[12px] ${
                            isNumeric
                              ? "text-right font-medium text-[var(--foreground)]"
                              : colIdx === 0
                                ? "font-semibold text-[var(--gl-sky-ink)]"
                                : "text-[var(--foreground)]"
                          }`}
                        >
                          {selected && colIdx === 0 && (
                            <span
                              className="gl-tab-snap absolute inset-y-1 left-0 w-0.5 bg-[var(--primary)]"
                              aria-hidden="true"
                            />
                          )}
                          {colIdx === 0 ? (
                            <button
                              type="button"
                              onClick={() => setSelectedRowIdx(idx)}
                              className="text-left font-semibold text-[var(--gl-sky-ink)] hover:underline"
                            >
                              {String(val)}
                            </button>
                          ) : (
                            String(val)
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : outputTab === "profile" ? (
        <div className="gl-row-fade gl-mono space-y-1.5 bg-[var(--gl-gutter)] p-4 text-[11px] leading-[1.6] text-[var(--foreground)]">
          {activeSheet.profileSteps.map((step, i) => (
            <div key={i} className="whitespace-pre-wrap">
              {step}
            </div>
          ))}
        </div>
      ) : (
        <pre className="gl-row-fade gl-mono max-h-[260px] overflow-auto bg-[var(--gl-gutter)] p-4 text-[11px] leading-[1.55] text-[var(--foreground)]">
          {JSON.stringify(activeSheet.rows[selectedRowIdx] ?? activeSheet.rows, null, 2)}
        </pre>
      )}
    </section>
  );
}
