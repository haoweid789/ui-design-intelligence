"use client";

import { useState } from "react";
import {
  CaretDown,
  Check,
  CheckCircle,
  Copy,
  Funnel,
  MagnifyingGlass,
  Warning,
} from "@phosphor-icons/react";
import { StatusBadge, type OperationalSeverity } from "./StatusBadge";

export type IncidentWorkflowState = "open" | "acknowledged" | "resolved";

export interface TelemetryIncident {
  id: string;
  title: string;
  severity: OperationalSeverity;
  service: string;
  region: string;
  latencyMs: number;
  owner: string;
  timestamp: string;
  traceHash: string;
  sqlSnippet: string;
  state: IncidentWorkflowState;
}

export interface TelemetryIncidentTableProps {
  indexCode?: string;
  title?: string;
  incidents?: TelemetryIncident[];
  dense?: boolean;
  onUpdateState?: (id: string, nextState: IncidentWorkflowState) => void;
}

const DEFAULT_INCIDENTS: TelemetryIncident[] = [
  {
    id: "INC-4821",
    title: "Partition replication lag exceeding 400 ms threshold",
    severity: "sev1",
    service: "arbor-relay",
    region: "eu-central-02",
    latencyMs: 412.4,
    owner: "M. Reyes",
    timestamp: "14:22:08Z",
    traceHash: "trc-9f21a8e4",
    sqlSnippet: "SELECT node_id, quantile(0.99)(lag_ms) FROM kestrel_stream WHERE region = 'eu-central-02' GROUP BY node_id;",
    state: "open",
  },
  {
    id: "INC-4819",
    title: "OLAP merge queue saturation on shard 09",
    severity: "sev2",
    service: "vesper-olap",
    region: "us-east-01",
    latencyMs: 184.6,
    owner: "D. Okafor",
    timestamp: "14:16:41Z",
    traceHash: "trc-7c40b21d",
    sqlSnippet: "SELECT shard, active_merges FROM vesper_parts WHERE queue_depth > 64 ORDER BY active_merges DESC;",
    state: "acknowledged",
  },
  {
    id: "INC-4814",
    title: "Carrier telemetry webhook retry elevation",
    severity: "sev3",
    service: "helios-fleet",
    region: "ap-south-01",
    latencyMs: 92.1,
    owner: "S. Patel",
    timestamp: "13:58:12Z",
    traceHash: "trc-4e11f09a",
    sqlSnippet: "SELECT endpoint, countIf(status >= 500) FROM helios_hooks WHERE ts > now() - INTERVAL 15 MINUTE GROUP BY endpoint;",
    state: "open",
  },
  {
    id: "INC-4808",
    title: "Northstar Hub automated failover verification complete",
    severity: "nominal",
    service: "northstar-hub",
    region: "us-east-01",
    latencyMs: 14.2,
    owner: "K. Lindholm",
    timestamp: "13:34:05Z",
    traceHash: "trc-1b88c53f",
    sqlSnippet: "SELECT cluster, sla_pct FROM northstar_health WHERE window = '1h' ORDER BY sla_pct ASC;",
    state: "resolved",
  },
];

const SEVERITY_RANK: Record<OperationalSeverity, number> = {
  sev1: 0,
  sev2: 1,
  degraded: 2,
  sev3: 3,
  offline: 4,
  nominal: 5,
};

const FILTER_OPTIONS: Array<{ value: "all" | OperationalSeverity; label: string }> = [
  { value: "all", label: "ALL" },
  { value: "sev1", label: "SEV-1" },
  { value: "sev2", label: "SEV-2" },
  { value: "sev3", label: "SEV-3" },
  { value: "nominal", label: "NOMINAL" },
];

/**
 * Interactive Meridian incident triage & OLAP telemetry table with live search,
 * severity filter toggles, latency/severity sorting, expandable SQL trace rows,
 * clipboard confirmation, and empty-state reset.
 */
export function TelemetryIncidentTable({
  indexCode = "/0.3",
  title = "Incident & Telemetry Queue",
  incidents = DEFAULT_INCIDENTS,
  dense = false,
  onUpdateState,
}: TelemetryIncidentTableProps) {
  const [rows, setRows] = useState<TelemetryIncident[]>(incidents);
  const [query, setQuery] = useState("");
  const [severityFilter, setSeverityFilter] = useState<"all" | OperationalSeverity>("all");
  const [sortBy, setSortBy] = useState<"severity" | "latency">("severity");
  const [expandedId, setExpandedId] = useState<string | null>(incidents[0]?.id ?? null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleRows = rows
    .filter((row) => {
      if (severityFilter !== "all" && row.severity !== severityFilter) return false;
      if (!query.trim()) return true;
      const needle = query.toLowerCase();
      return `${row.id} ${row.title} ${row.service} ${row.region} ${row.owner}`
        .toLowerCase()
        .includes(needle);
    })
    .sort((a, b) =>
      sortBy === "latency"
        ? b.latencyMs - a.latencyMs
        : SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity],
    );

  const handleStateChange = (id: string, nextState: IncidentWorkflowState) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, state: nextState } : row)),
    );
    onUpdateState?.(id, nextState);
  };

  const handleCopyTrace = async (id: string, traceHash: string) => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(traceHash);
      }
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 1800);
  };

  const cellPadY = dense ? "py-2" : "py-3";

  return (
    <section
      aria-label={title}
      className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] p-4">
        <div>
          <div className="mr-eyebrow">
            {indexCode} {title}
          </div>
          <p className="mt-0.5 font-mono text-xs text-[var(--muted-foreground)] tabular-nums">
            Showing {visibleRows.length} of {rows.length} operational events
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <MagnifyingGlass
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted-foreground)]"
              aria-hidden="true"
            />
            <input
              type="text"
              aria-label="Filter incidents by ID, service, or region"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter INC-ID or node..."
              className="h-8 w-48 rounded-[var(--radius-btn)] border border-[var(--input)] bg-[var(--app-bg)] pl-8 pr-2.5 font-mono text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--focus-ring)] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1" role="group" aria-label="Severity filter">
            {FILTER_OPTIONS.map((opt) => {
              const active = severityFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSeverityFilter(opt.value)}
                  className={`h-8 rounded-[var(--radius-btn)] border px-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                    active
                      ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "border-[var(--border)] bg-[var(--app-bg)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setSortBy((s) => (s === "severity" ? "latency" : "severity"))}
            className="h-8 rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--app-bg)] px-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--foreground)] hover:border-[var(--mr-border-strong)]"
          >
            Sort: {sortBy === "severity" ? "Severity" : "p99 ms"}
          </button>
        </div>
      </div>

      {visibleRows.length === 0 ? (
        <div className="mr-telemetry-grid p-8 text-center">
          <Funnel
            className="mx-auto mb-2 h-5 w-5 text-[var(--muted-foreground)]"
            aria-hidden="true"
          />
          <p className="font-mono text-xs text-[var(--muted-foreground)]">
            No incidents match active filter criteria.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSeverityFilter("all");
            }}
            className="mr-btn-primary mt-3 inline-flex h-8 items-center px-3 font-mono text-xs uppercase tracking-[0.06em]"
          >
            Reset Incident Filters
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--app-bg)] font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                <th className="px-4 py-2.5">Incident</th>
                <th className="px-3 py-2.5">Severity</th>
                <th className="px-3 py-2.5">Node / Region</th>
                <th className="px-3 py-2.5 text-right">p99 Latency</th>
                <th className="px-3 py-2.5">State</th>
                <th className="px-4 py-2.5 text-right">Trace</th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => {
                const isExpanded = expandedId === row.id;
                const traceRegionId = `trace-${row.id}`;
                return (
                  <tr
                    key={row.id}
                    className="border-b border-[var(--border)] align-top transition-colors hover:bg-[var(--secondary)]"
                  >
                    <td colSpan={6} className="p-0">
                      <div className={`grid grid-cols-12 items-center gap-2 px-4 ${cellPadY}`}>
                        <div className="col-span-12 sm:col-span-4 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-[var(--highlight)] tabular-nums">
                              {row.id}
                            </span>
                            <span className="font-mono text-[10px] text-[var(--muted-foreground)] tabular-nums">
                              {row.timestamp}
                            </span>
                          </div>
                          <div className="mt-0.5 truncate text-[13px] font-medium text-[var(--foreground)]">
                            {row.title}
                          </div>
                        </div>

                        <div className="col-span-4 sm:col-span-2">
                          <StatusBadge severity={row.severity} />
                        </div>

                        <div className="col-span-4 sm:col-span-2 font-mono text-xs text-[var(--foreground)]">
                          <div className="truncate">{row.service}</div>
                          <div className="text-[10px] text-[var(--muted-foreground)]">
                            {row.region}
                          </div>
                        </div>

                        <div className="col-span-4 sm:col-span-1 text-right font-mono text-xs font-semibold text-[var(--foreground)] tabular-nums">
                          {row.latencyMs.toFixed(1)} ms
                        </div>

                        <div className="col-span-6 sm:col-span-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                          {row.state === "resolved" ? (
                            <span className="inline-flex items-center gap-1 text-[var(--success)]">
                              <CheckCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              RESOLVED
                            </span>
                          ) : row.state === "acknowledged" ? (
                            <span className="inline-flex items-center gap-1 text-[var(--primary)]">
                              <Warning className="h-3.5 w-3.5" aria-hidden="true" />
                              ACK · {row.owner}
                            </span>
                          ) : (
                            <span className="text-[var(--destructive)]">OPEN · {row.owner}</span>
                          )}
                        </div>

                        <div className="col-span-6 sm:col-span-1 flex justify-end">
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            aria-controls={traceRegionId}
                            aria-label={`Toggle SQL trace for ${row.id}`}
                            onClick={() => setExpandedId(isExpanded ? null : row.id)}
                            className="inline-flex h-7 items-center gap-1 rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--app-bg)] px-2 font-mono text-[10px] uppercase text-[var(--foreground)] hover:border-[var(--mr-border-strong)]"
                          >
                            <span>Inspect</span>
                            <CaretDown
                              className={`h-3 w-3 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>

                      <div
                        id={traceRegionId}
                        data-open={isExpanded ? "true" : "false"}
                        className="mr-accordion-body"
                      >
                        <div>
                          <div className="border-t border-[var(--border)] bg-[var(--app-bg)] px-4 py-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]">
                                OLAP TRACE · {row.traceHash}
                              </span>
                              <div className="flex flex-wrap items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleCopyTrace(row.id, row.traceHash)}
                                  className="inline-flex h-7 items-center gap-1.5 rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] px-2.5 font-mono text-[10px] uppercase text-[var(--foreground)] hover:border-[var(--mr-border-strong)]"
                                >
                                  {copiedId === row.id ? (
                                    <>
                                      <Check className="h-3 w-3 text-[var(--success)]" aria-hidden="true" />
                                      <span>Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="h-3 w-3" aria-hidden="true" />
                                      <span>Copy Hash</span>
                                    </>
                                  )}
                                </button>

                                {row.state === "open" && (
                                  <button
                                    type="button"
                                    onClick={() => handleStateChange(row.id, "acknowledged")}
                                    className="mr-btn-primary inline-flex h-7 items-center px-2.5 font-mono text-[10px] uppercase tracking-[0.06em]"
                                  >
                                    Acknowledge
                                  </button>
                                )}

                                {row.state !== "resolved" && (
                                  <button
                                    type="button"
                                    onClick={() => handleStateChange(row.id, "resolved")}
                                    className="mr-btn-secondary inline-flex h-7 items-center px-2.5 font-mono text-[10px] uppercase tracking-[0.06em]"
                                  >
                                    Mark Resolved
                                  </button>
                                )}
                              </div>
                            </div>

                            <pre className="mt-2 overflow-x-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-2.5 font-mono text-[11px] leading-relaxed text-[var(--foreground)]">
                              <code>{row.sqlSnippet}</code>
                            </pre>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {copiedId && (
        <span className="sr-only" role="status" aria-live="polite">
          Trace hash copied to clipboard.
        </span>
      )}
    </section>
  );
}
