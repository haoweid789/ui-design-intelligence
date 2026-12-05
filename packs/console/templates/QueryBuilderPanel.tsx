"use client";

import { useEffect, useRef, useState } from "react";
import {
  CaretDown,
  Check,
  Code,
  Copy,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Play,
  Rows,
  ShieldCheck,
  SlidersHorizontal,
  Table,
  WarningCircle,
} from "@phosphor-icons/react";
import { StatusBadge, type OpsStatus } from "./StatusBadge";

export type BusTargetSurface = "table" | "inspector" | "ledger";

export interface QueryPreset {
  id: string;
  name: string;
  kind: "SQL" | "API";
  datasource: string;
  sourceLabel?: string;
  boundComponent?: string;
  readOnly: boolean;
  body: string;
  latencyMs: number;
  rows: Record<string, string | number>[];
  explainPlan: string[];
}

export interface QueryBuilderPanelProps {
  presets?: QueryPreset[];
  state?: "ready" | "loading" | "empty" | "error";
  errorMessage?: string;
  slowThresholdMs?: number;
  showDataBus?: boolean;
  onExecute?: (query: QueryPreset, body: string) => void;
  onInspectTarget?: (target: BusTargetSurface, query: QueryPreset) => void;
  onResetState?: () => void;
}

const DEFAULT_PRESETS: QueryPreset[] = [
  {
    id: "get_active_deployments",
    name: "get_active_deployments",
    kind: "SQL",
    datasource: "postgres-prod-ro",
    sourceLabel: "postgres-prod-ro",
    boundComponent: "table_deployments",
    readOnly: true,
    latencyMs: 24,
    body: `SELECT service, region, release_tag, healthy_pods, p95_ms
FROM ops.active_deployments
WHERE environment = 'production'
ORDER BY p95_ms DESC
LIMIT 6;`,
    rows: [
      { service: "kestrel-billing-api", region: "us-east-1", release_tag: "v4.18.2", healthy_pods: "12/12", p95_ms: 41 },
      { service: "vesper-ledger-sync", region: "eu-west-1", release_tag: "v2.9.4", healthy_pods: "8/8", p95_ms: 36 },
      { service: "arbor-webhook-edge", region: "us-west-2", release_tag: "v3.14.0", healthy_pods: "16/16", p95_ms: 28 },
      { service: "helios-report-worker", region: "us-east-1", release_tag: "v1.22.7", healthy_pods: "6/6", p95_ms: 22 },
      { service: "cinder-audit-ingest", region: "ap-south-1", release_tag: "v2.4.1", healthy_pods: "4/4", p95_ms: 19 },
    ],
    explainPlan: [
      "Limit  (cost=1.48..1.50 rows=5 width=68) (actual time=0.41..0.44 rows=5)",
      "  -> Sort  (cost=1.48..1.52 rows=18 width=68)",
      "       Sort Key: p95_ms DESC",
      "       -> Index Scan using idx_deploy_env on active_deployments (actual time=0.14..0.28)",
      "Planning Time: 0.31 ms · Execution Time: 23.82 ms",
    ],
  },
  {
    id: "sync_runner_quotas",
    name: "sync_runner_quotas",
    kind: "API",
    datasource: "rest-api-v2 · northstar.example.com",
    sourceLabel: "rest-api-v2",
    boundComponent: "table_runner_fleet",
    readOnly: false,
    latencyMs: 68,
    body: `GET /v2/runners/pools?region=all&status=active
Authorization: Bearer \${OPS_SCOPED_TOKEN}
X-Console-Env: production
Accept: application/json`,
    rows: [
      { pool_id: "linux-arm64-8c", region: "us-east-1", busy: 14, capacity: 16, queue_ms: 310 },
      { pool_id: "linux-x64-16c", region: "eu-west-1", busy: 9, capacity: 12, queue_ms: 180 },
      { pool_id: "gpu-eval-a10", region: "us-west-2", busy: 3, capacity: 4, queue_ms: 540 },
    ],
    explainPlan: [
      "HTTP/2 200 OK · tls1.3 · edge-cache: BYPASS",
      "Upstream: runner-coordinator.internal.example.com (48 ms)",
      "Rate-Limit-Remaining: 4912 / 5000 · Payload: 1.4 KB",
    ],
  },
  {
    id: "audit_role_grants",
    name: "audit_role_grants",
    kind: "SQL",
    datasource: "postgres-prod-ro",
    sourceLabel: "iam.operator_grants",
    boundComponent: "table_rbac_audit",
    readOnly: true,
    latencyMs: 31,
    body: `SELECT principal_email, role_name, scope, granted_at
FROM iam.operator_grants
WHERE revoked_at IS NULL
ORDER BY granted_at DESC
LIMIT 4;`,
    rows: [
      { principal_email: "m.chen@example.com", role_name: "release_admin", scope: "prod:*", granted_at: "2026-12-03" },
      { principal_email: "d.okonkwo@example.com", role_name: "query_analyst", scope: "prod:ro", granted_at: "2026-12-01" },
      { principal_email: "s.patel@example.com", role_name: "pipeline_maintainer", scope: "ci:runners", granted_at: "2026-11-28" },
      { principal_email: "r.alvarez@example.com", role_name: "audit_viewer", scope: "iam:read", granted_at: "2026-11-22" },
    ],
    explainPlan: [
      "Limit  (cost=0.84..0.86 rows=4 width=92) (actual time=0.38..0.41 rows=4)",
      "  -> Index Only Scan Backward using idx_grants_active on operator_grants",
      "Planning Time: 0.22 ms · Execution Time: 30.65 ms",
    ],
  },
];

/**
 * Console interactive SQL & REST/API query workbench panel.
 * Features a DOM-first 3-Column Data Bus & Query Binding Canvas (clickable HTML/DOM
 * datasource cards -> dark-charcoal SQL Planner / Query Engine hub -> clickable bound
 * surface cards with gutter-isolated orthogonal lanes), warm charcoal editor well,
 * Cmd/Ctrl+Enter execution, query-run-pulse progress rail, tabbed Results/JSON/Explain
 * views, row-select-snap inspection, offscreen animation pausing, and complete
 * Loading/Empty/Error states.
 */
export function QueryBuilderPanel({
  presets = DEFAULT_PRESETS,
  state = "ready",
  errorMessage = 'ERR_SQL_SYNTAX · relation "billing_ledgers_v1" does not exist (Line 4)',
  slowThresholdMs = 150,
  showDataBus = true,
  onExecute,
  onInspectTarget,
  onResetState,
}: QueryBuilderPanelProps) {
  const [activeId, setActiveId] = useState(presets[0]?.id ?? "");
  const activePreset = presets.find((p) => p.id === activeId) ?? presets[0];

  const [drafts, setDrafts] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const p of presets) initial[p.id] = p.body;
    return initial;
  });
  const [resultTab, setResultTab] = useState<"results" | "json" | "explain">("results");
  const [selectedTarget, setSelectedTarget] = useState<BusTargetSurface>("table");
  const [selectedRowIdx, setSelectedRowIdx] = useState<number>(0);
  const [running, setRunning] = useState(false);
  const [lastRunMs, setLastRunMs] = useState<number>(activePreset?.latencyMs ?? 24);
  const [runCount, setRunCount] = useState(1);
  const [copied, setCopied] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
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
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  if (!activePreset) return null;

  const currentBody = drafts[activePreset.id] ?? activePreset.body;
  const lineNumbers = currentBody.split("\n").map((_, idx) => idx + 1);
  const columns = activePreset.rows[0] ? Object.keys(activePreset.rows[0]) : [];

  const handleSelectPreset = (preset: QueryPreset) => {
    setActiveId(preset.id);
    setSelectedRowIdx(0);
    setLastRunMs(preset.latencyMs);
  };

  const handleRun = () => {
    if (running) return;
    setRunning(true);
    onExecute?.(activePreset, currentBody);
    const jitter = ((runCount * 7) % 11) - 3;
    const nextMs = Math.max(8, activePreset.latencyMs + jitter);
    timerRef.current = window.setTimeout(() => {
      setRunning(false);
      setLastRunMs(nextMs);
      setRunCount((c) => c + 1);
    }, 460);
  };

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(currentBody);
    }
    setCopied(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  const runStatus: OpsStatus = running
    ? "running"
    : state === "error"
      ? "failed"
      : lastRunMs > slowThresholdMs
        ? "warning"
        : "passed";

  const busPresets = presets.slice(0, 3);
  const activeBusIdx = Math.max(
    0,
    busPresets.findIndex((p) => p.id === activePreset.id)
  );
  const boundTableLabel = activePreset.boundComponent ?? "table_deployments";
  const engineTitle = activePreset.kind === "SQL" ? "SQL Planner" : "REST Gateway";

  const sourceNodes = busPresets.map((preset, idx) => {
    const fallbackLabel =
      idx === 0
        ? "postgres-prod-ro"
        : idx === 1
          ? "rest-api-v2"
          : "iam.operator_grants";
    const tag =
      preset.kind === "API"
        ? "API"
        : idx === 2 || preset.id === "audit_role_grants"
          ? "RO"
          : "SQL";
    const throughput =
      idx === 0 ? "1.4k q/s" : idx === 1 ? "412 req/m" : "ro-guard";
    const Icon = idx === 1 || preset.kind === "API" ? Globe : idx === 2 ? ShieldCheck : Database;

    return {
      index: idx,
      preset,
      label: preset.sourceLabel ?? fallbackLabel,
      tag,
      throughput,
      barPct: Math.min(100, Math.round((preset.latencyMs / 80) * 100)),
      active: idx === activeBusIdx,
      Icon,
    };
  });

  const targetNodes = [
    {
      id: "table" as const,
      label: boundTableLabel,
      tag: "TABLE",
      telemetry: `${activePreset.rows.length} rows · bound`,
      barPct: Math.min(100, Math.max(24, activePreset.rows.length * 18)),
      selected: selectedTarget === "table",
      linked: selectedTarget !== "table",
      tab: "results" as const,
      Icon: Table,
    },
    {
      id: "inspector" as const,
      label: "row_inspector",
      tag: "CRUD",
      telemetry: `${columns.length} fields · schema`,
      barPct: Math.min(100, Math.max(28, columns.length * 16)),
      selected: selectedTarget === "inspector",
      linked: selectedTarget === "table",
      tab: "json" as const,
      Icon: Rows,
    },
    {
      id: "ledger" as const,
      label: "ci_job_ledger",
      tag: "TRACE",
      telemetry: `${activePreset.explainPlan.length} steps · plan`,
      barPct: 62,
      selected: selectedTarget === "ledger",
      linked: false,
      tab: "explain" as const,
      Icon: GitBranch,
    },
  ] as const;

  const leftPaths = [
    { index: 0, d: "M 0 31 H 20 V 100 H 40" },
    { index: 1, d: "M 0 100 H 40" },
    { index: 2, d: "M 0 169 H 20 V 100 H 40" },
  ] as const;

  const rightPaths = [
    { id: "table" as const, d: "M 0 100 H 20 V 31 H 40" },
    { id: "inspector" as const, d: "M 0 100 H 40" },
    { id: "ledger" as const, d: "M 0 100 H 20 V 169 H 40" },
  ] as const;

  const activeSourceLabel =
    sourceNodes[activeBusIdx]?.label ?? activePreset.datasource;
  const activeTargetLabel =
    targetNodes.find((t) => t.id === selectedTarget)?.label ?? boundTableLabel;

  const handleSelectTarget = (
    targetId: BusTargetSurface,
    tab: "results" | "json" | "explain"
  ) => {
    setSelectedTarget(targetId);
    setResultTab(tab);
    onInspectTarget?.(targetId, activePreset);
  };

  return (
    <section
      ref={panelRef}
      aria-label="SQL and API query builder"
      className="cn-pane cn-panel-settle overflow-hidden"
    >
      {/* DOM-First 3-Column Data Bus & Query Binding Canvas */}
      {showDataBus && sourceNodes.length > 0 && (
        <div
          className="border-b border-[var(--border)] bg-[var(--cn-surface-raised)] px-3.5 py-3"
          role="region"
          aria-label={`Live data bus routing ${activeSourceLabel} through ${engineTitle} to ${activeTargetLabel}`}
        >
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2">
              <span
                className="cn-status-dot h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--success)" }}
                aria-hidden="true"
              />
              <span className="cn-mono text-[11px] font-medium uppercase tracking-[0.07em] text-[var(--muted-foreground)]">
                DATA BUS · NORTHSTAR-OPS
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="cn-mono rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] text-[var(--foreground)]">
                {activePreset.datasource}
              </span>
              <span className="cn-mono rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] text-[var(--foreground)]">
                p95 {lastRunMs} ms
              </span>
            </div>
          </div>

          <div
            className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--cn-gutter)] p-2.5 sm:p-3"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--cn-border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--cn-border-subtle) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          >
            {/* Desktop Column Header Row */}
            <div
              className="mb-2 hidden items-center lg:grid lg:grid-cols-[minmax(0,1.08fr)_34px_minmax(196px,0.94fr)_34px_minmax(0,1.08fr)]"
              aria-hidden="true"
            >
              <div className="cn-mono flex items-center justify-between px-0.5 text-[11px] tracking-[0.06em] text-[var(--muted-foreground)]">
                <span>01 · DATASOURCES</span>
                <span>{sourceNodes.length} endpoints</span>
              </div>
              <div />
              <div className="cn-mono flex items-center justify-between px-0.5 text-[11px] tracking-[0.06em] text-[var(--muted-foreground)]">
                <span>02 · QUERY ENGINE</span>
                <span>{running ? "live pulse" : "ready"}</span>
              </div>
              <div />
              <div className="cn-mono flex items-center justify-between px-0.5 text-[11px] tracking-[0.06em] text-[var(--muted-foreground)]">
                <span>03 · BOUND SURFACES</span>
                <span>live sync</span>
              </div>
            </div>

            {/* 3-Column + 2-Gutter DOM Grid */}
            <div className="grid grid-cols-1 items-stretch gap-1 lg:grid-cols-[minmax(0,1.08fr)_34px_minmax(196px,0.94fr)_34px_minmax(0,1.08fr)] lg:gap-0">
              {/* Left Column: Clickable HTML/DOM Data-Source Cards */}
              <div
                className="grid min-w-0 gap-2 lg:grid-rows-3"
                role="group"
                aria-label="Operational datasources"
              >
                <div className="cn-mono flex items-center justify-between text-[11px] tracking-[0.06em] text-[var(--muted-foreground)] lg:hidden">
                  <span>01 · DATASOURCES</span>
                  <span>select source</span>
                </div>
                {sourceNodes.map((node) => {
                  const Icon = node.Icon;
                  return (
                    <button
                      key={node.preset.id}
                      type="button"
                      aria-pressed={node.active}
                      onClick={() => handleSelectPreset(node.preset)}
                      className="flex min-w-0 flex-col justify-between gap-1.5 rounded-[var(--radius)] border px-2.5 py-2 text-left transition-colors"
                      style={{
                        backgroundColor: "var(--surface)",
                        borderColor: node.active
                          ? "var(--accent)"
                          : "var(--cn-border-strong)",
                        boxShadow: node.active
                          ? "inset 2px 0 0 var(--accent), 0 0 0 1px var(--cn-blue-border)"
                          : "var(--cn-shadow-panel)",
                      }}
                    >
                      <span className="flex min-w-0 items-center justify-between gap-2">
                        <span className="inline-flex min-w-0 items-center gap-1.5">
                          <span
                            className={`h-[7px] w-[7px] shrink-0 rounded-full ${
                              node.active ? "cn-status-dot" : ""
                            }`}
                            style={{
                              backgroundColor: node.active
                                ? "var(--accent)"
                                : "var(--cn-border-strong)",
                            }}
                            aria-hidden="true"
                          />
                          <Icon
                            className="h-3.5 w-3.5 shrink-0"
                            style={{
                              color: node.active
                                ? "var(--accent)"
                                : "var(--muted-foreground)",
                            }}
                            weight="regular"
                            aria-hidden="true"
                          />
                          <span className="cn-mono truncate text-[12.5px] font-semibold leading-tight text-[var(--foreground)]">
                            {node.label}
                          </span>
                        </span>
                        <span
                          className="cn-mono shrink-0 rounded-[var(--radius-xs)] border px-1.5 py-0.5 text-[11px] font-medium leading-none"
                          style={
                            node.active
                              ? {
                                  borderColor: "var(--cn-blue-border)",
                                  backgroundColor: "var(--cn-blue-wash)",
                                  color: "var(--accent)",
                                }
                              : {
                                  borderColor: "var(--border)",
                                  backgroundColor: "var(--cn-gutter)",
                                  color: "var(--muted-foreground)",
                                }
                          }
                        >
                          {node.tag}
                        </span>
                      </span>
                      <span className="flex min-w-0 items-center justify-between gap-2">
                        <span className="cn-mono truncate text-[11px] text-[var(--muted-foreground)]">
                          {node.preset.latencyMs} ms · {node.throughput}
                        </span>
                        <span
                          className="h-1 w-10 shrink-0 overflow-hidden rounded-full"
                          style={{ backgroundColor: "var(--border)" }}
                          aria-hidden="true"
                        >
                          <span
                            className="block h-full rounded-full transition-all"
                            style={{
                              width: `${node.barPct}%`,
                              backgroundColor: node.active
                                ? "var(--accent)"
                                : "var(--cn-border-strong)",
                            }}
                          />
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Left Dedicated Gutter Connector (Zero SVG Text / Zero Node Boxes) */}
              <div className="pointer-events-none hidden items-stretch lg:flex" aria-hidden="true">
                <svg
                  viewBox="0 0 40 200"
                  preserveAspectRatio="none"
                  className="block h-full w-full overflow-visible"
                >
                  {leftPaths
                    .filter((p) => p.index !== activeBusIdx && p.index < sourceNodes.length)
                    .map((p) => (
                      <path
                        key={p.index}
                        d={p.d}
                        fill="none"
                        stroke="var(--cn-border-strong)"
                        strokeWidth={1.15}
                        vectorEffect="non-scaling-stroke"
                      />
                    ))}
                  {leftPaths
                    .filter((p) => p.index === activeBusIdx)
                    .map((p) => (
                      <g key={p.index}>
                        <path
                          d={p.d}
                          fill="none"
                          stroke="var(--cn-blue-border)"
                          strokeWidth={2.2}
                          vectorEffect="non-scaling-stroke"
                        />
                        <path
                          d={p.d}
                          fill="none"
                          stroke="var(--accent)"
                          strokeWidth={1.75}
                          vectorEffect="non-scaling-stroke"
                          className="cn-bus-flow"
                        />
                      </g>
                    ))}
                </svg>
              </div>

              {/* Mobile/Tablet Vertical Flow Indicator: Sources -> Engine */}
              <div
                className="cn-mono flex items-center justify-center gap-1.5 py-1 text-[11px] lg:hidden"
                style={{ color: "var(--accent)" }}
                aria-hidden="true"
              >
                <span
                  className="inline-block h-3 w-px"
                  style={{ backgroundColor: "var(--cn-blue-border)" }}
                />
                <CaretDown className="h-3 w-3" weight="bold" />
                <span>{activeSourceLabel} → engine</span>
              </div>

              {/* Center Column: Dark-Charcoal SQL Planner / Query Engine Hub */}
              <div className="flex min-w-0 flex-col justify-center">
                <div className="cn-mono mb-1 flex items-center justify-between text-[11px] tracking-[0.06em] text-[var(--muted-foreground)] lg:hidden">
                  <span>02 · QUERY ENGINE</span>
                  <span>click to run</span>
                </div>
                <button
                  type="button"
                  onClick={handleRun}
                  disabled={running}
                  aria-label={`Execute ${activePreset.name} in ${engineTitle}`}
                  className="flex w-full min-w-0 flex-col gap-2 overflow-hidden rounded-[var(--radius)] border px-3 pt-3 text-left transition-colors"
                  style={{
                    backgroundColor: "var(--cn-chrome)",
                    color: "var(--cn-chrome-ink)",
                    borderColor: running
                      ? "var(--cn-chrome-blue)"
                      : "var(--cn-code-border)",
                    boxShadow: running
                      ? "inset 0 1px 0 var(--cn-chrome-border), 0 0 0 1px var(--cn-chrome-blue)"
                      : "inset 0 1px 0 var(--cn-chrome-border), var(--cn-shadow-panel)",
                  }}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span
                      className="cn-mono inline-flex items-center gap-1.5 text-[11px] tracking-[0.06em]"
                      style={{ color: "var(--cn-chrome-muted)" }}
                    >
                      <span
                        className="cn-status-dot h-[7px] w-[7px] shrink-0 rounded-full"
                        style={{
                          backgroundColor: running
                            ? "var(--cn-chrome-blue)"
                            : "var(--cn-chrome-emerald)",
                        }}
                        aria-hidden="true"
                      />
                      <span>QUERY ENGINE</span>
                    </span>
                    <span
                      className="cn-mono rounded-[var(--radius-xs)] border px-1.5 py-0.5 text-[11px] leading-none"
                      style={{
                        borderColor: "var(--cn-chrome-border)",
                        color: "var(--cn-chrome-ink)",
                      }}
                    >
                      {running
                        ? "EXECUTING"
                        : activePreset.readOnly
                          ? "READ-ONLY"
                          : "SCOPED"}
                    </span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold leading-tight tracking-[-0.015em]">
                    <Cpu className="h-3.5 w-3.5 shrink-0" weight="regular" aria-hidden="true" />
                    <span>{engineTitle}</span>
                  </span>

                  <span
                    className="cn-mono block truncate border-l-2 pl-2 text-[11.5px] leading-snug"
                    style={{
                      borderColor: "var(--cn-chrome-blue)",
                      color: "var(--cn-chrome-blue)",
                    }}
                  >
                    {activePreset.name}
                  </span>

                  <span
                    className="-mx-3 mt-0.5 grid grid-cols-2 border-t"
                    style={{ borderColor: "var(--cn-chrome-border)" }}
                  >
                    <span className="flex min-w-0 flex-col gap-0.5 px-3 py-2">
                      <span
                        className="cn-mono text-[11px] tracking-[0.05em]"
                        style={{ color: "var(--cn-chrome-muted)" }}
                      >
                        BOUND
                      </span>
                      <span className="cn-mono text-[12px] font-semibold">
                        {running
                          ? "syncing..."
                          : `${activePreset.rows.length} rows`}
                      </span>
                    </span>
                    <span
                      className="flex min-w-0 flex-col gap-0.5 border-l px-3 py-2"
                      style={{ borderColor: "var(--cn-chrome-border)" }}
                    >
                      <span
                        className="cn-mono text-[11px] tracking-[0.05em]"
                        style={{ color: "var(--cn-chrome-muted)" }}
                      >
                        EXEC TIME
                      </span>
                      <span
                        className="cn-mono text-[12px] font-semibold"
                        style={{ color: "var(--cn-chrome-emerald)" }}
                      >
                        {lastRunMs} ms
                      </span>
                    </span>
                  </span>

                  <span
                    className="-mx-3 block h-0.5 overflow-hidden"
                    style={{ backgroundColor: "var(--cn-chrome-border)" }}
                    aria-hidden="true"
                  >
                    <span
                      className={`block h-full ${
                        running ? "cn-query-pulse w-full" : "w-1/3 opacity-75"
                      }`}
                      style={{ backgroundColor: "var(--cn-chrome-blue)" }}
                    />
                  </span>
                </button>
              </div>

              {/* Mobile/Tablet Vertical Flow Indicator: Engine -> Bound Surfaces */}
              <div
                className="cn-mono flex items-center justify-center gap-1.5 py-1 text-[11px] lg:hidden"
                style={{ color: "var(--accent)" }}
                aria-hidden="true"
              >
                <span
                  className="inline-block h-3 w-px"
                  style={{ backgroundColor: "var(--cn-blue-border)" }}
                />
                <CaretDown className="h-3 w-3" weight="bold" />
                <span>binds → {activeTargetLabel}</span>
              </div>

              {/* Right Dedicated Gutter Connector */}
              <div className="pointer-events-none hidden items-stretch lg:flex" aria-hidden="true">
                <svg
                  viewBox="0 0 40 200"
                  preserveAspectRatio="none"
                  className="block h-full w-full overflow-visible"
                >
                  {rightPaths
                    .filter((p) => {
                      const target = targetNodes.find((t) => t.id === p.id);
                      return !target?.selected && !target?.linked;
                    })
                    .map((p) => (
                      <path
                        key={p.id}
                        d={p.d}
                        fill="none"
                        stroke="var(--cn-border-strong)"
                        strokeWidth={1.15}
                        vectorEffect="non-scaling-stroke"
                      />
                    ))}
                  {rightPaths
                    .filter((p) => {
                      const target = targetNodes.find((t) => t.id === p.id);
                      return Boolean(target?.linked && !target?.selected);
                    })
                    .map((p) => (
                      <path
                        key={p.id}
                        d={p.d}
                        fill="none"
                        stroke="var(--success)"
                        strokeWidth={1.45}
                        vectorEffect="non-scaling-stroke"
                        className="cn-bus-flow-secondary"
                      />
                    ))}
                  {rightPaths
                    .filter((p) => p.id === selectedTarget)
                    .map((p) => (
                      <g key={p.id}>
                        <path
                          d={p.d}
                          fill="none"
                          stroke="var(--cn-blue-border)"
                          strokeWidth={2.2}
                          vectorEffect="non-scaling-stroke"
                        />
                        <path
                          d={p.d}
                          fill="none"
                          stroke="var(--accent)"
                          strokeWidth={1.75}
                          vectorEffect="non-scaling-stroke"
                          className="cn-bus-flow"
                        />
                      </g>
                    ))}
                </svg>
              </div>

              {/* Right Column: Clickable HTML/DOM Bound Surface Cards */}
              <div
                className="grid min-w-0 gap-2 lg:grid-rows-3"
                role="group"
                aria-label="Bound operational surfaces"
              >
                <div className="cn-mono flex items-center justify-between text-[11px] tracking-[0.06em] text-[var(--muted-foreground)] lg:hidden">
                  <span>03 · BOUND SURFACES</span>
                  <span>inspect view</span>
                </div>
                {targetNodes.map((node) => {
                  const Icon = node.Icon;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      aria-pressed={node.selected}
                      onClick={() => handleSelectTarget(node.id, node.tab)}
                      className="flex min-w-0 flex-col justify-between gap-1.5 rounded-[var(--radius)] border px-2.5 py-2 text-left transition-colors"
                      style={{
                        backgroundColor: "var(--surface)",
                        borderColor: node.selected
                          ? "var(--accent)"
                          : node.linked
                            ? "var(--cn-emerald-border)"
                            : "var(--cn-border-strong)",
                        boxShadow: node.selected
                          ? "inset 2px 0 0 var(--accent), 0 0 0 1px var(--cn-blue-border)"
                          : node.linked
                            ? "inset 2px 0 0 var(--success)"
                            : "var(--cn-shadow-panel)",
                      }}
                    >
                      <span className="flex min-w-0 items-center justify-between gap-2">
                        <span className="inline-flex min-w-0 items-center gap-1.5">
                          <span
                            className={`h-[7px] w-[7px] shrink-0 rounded-full ${
                              node.selected ? "cn-status-dot" : ""
                            }`}
                            style={{
                              backgroundColor: node.selected
                                ? "var(--accent)"
                                : node.linked
                                  ? "var(--success)"
                                  : "var(--cn-border-strong)",
                            }}
                            aria-hidden="true"
                          />
                          <Icon
                            className="h-3.5 w-3.5 shrink-0"
                            style={{
                              color: node.selected
                                ? "var(--accent)"
                                : node.linked
                                  ? "var(--cn-emerald-ink)"
                                  : "var(--muted-foreground)",
                            }}
                            weight="regular"
                            aria-hidden="true"
                          />
                          <span className="cn-mono truncate text-[12.5px] font-semibold leading-tight text-[var(--foreground)]">
                            {node.label}
                          </span>
                        </span>
                        <span
                          className="cn-mono shrink-0 rounded-[var(--radius-xs)] border px-1.5 py-0.5 text-[11px] font-medium leading-none"
                          style={
                            node.selected
                              ? {
                                  borderColor: "var(--cn-blue-border)",
                                  backgroundColor: "var(--cn-blue-wash)",
                                  color: "var(--accent)",
                                }
                              : node.linked
                                ? {
                                    borderColor: "var(--cn-emerald-border)",
                                    backgroundColor: "var(--cn-emerald-wash)",
                                    color: "var(--cn-emerald-ink)",
                                  }
                                : {
                                    borderColor: "var(--border)",
                                    backgroundColor: "var(--cn-gutter)",
                                    color: "var(--muted-foreground)",
                                  }
                          }
                        >
                          {node.tag}
                        </span>
                      </span>
                      <span className="flex min-w-0 items-center justify-between gap-2">
                        <span className="cn-mono truncate text-[11px] text-[var(--muted-foreground)]">
                          {node.telemetry}
                        </span>
                        <span
                          className="h-1 w-10 shrink-0 overflow-hidden rounded-full"
                          style={{ backgroundColor: "var(--border)" }}
                          aria-hidden="true"
                        >
                          <span
                            className="block h-full rounded-full transition-all"
                            style={{
                              width: `${node.barPct}%`,
                              backgroundColor: node.selected
                                ? "var(--accent)"
                                : node.linked
                                  ? "var(--success)"
                                  : "var(--cn-border-strong)",
                            }}
                          />
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--cn-border-subtle)] pt-2">
            <span className="cn-mono flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--muted-foreground)]">
              <span>ROUTE</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[var(--foreground)]">{activeSourceLabel}</span>
              <span aria-hidden="true">→</span>
              <span className="font-medium text-[var(--foreground)]">{engineTitle}</span>
              <span aria-hidden="true">→</span>
              <span className="font-medium" style={{ color: "var(--accent)" }}>
                {activeTargetLabel}
              </span>
            </span>
            <span className="cn-mono text-[11px] text-[var(--muted-foreground)]">
              run #{runCount} · {resultTab.toUpperCase()} view
            </span>
          </div>
        </div>
      )}

      {/* Top Query Tab Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--cn-gutter)] px-3 py-2">
        <div
          role="tablist"
          aria-label="Saved operational queries"
          className="flex flex-wrap items-center gap-1"
        >
          {presets.map((preset) => {
            const active = preset.id === activePreset.id;
            return (
              <button
                key={preset.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectPreset(preset)}
                className={`cn-mono inline-flex items-center gap-1.5 rounded-[var(--radius)] border px-2.5 py-1 text-[11px] transition-colors ${
                  active
                    ? "border-[var(--border)] bg-[var(--surface)] font-medium text-[var(--foreground)]"
                    : "border-transparent text-[var(--muted-foreground)] hover:bg-[var(--cn-surface-hover)] hover:text-[var(--foreground)]"
                }`}
              >
                {preset.kind === "SQL" ? (
                  <Database className="h-3 w-3 text-[var(--accent)]" weight="regular" aria-hidden="true" />
                ) : (
                  <Globe className="h-3 w-3 text-[var(--cn-violet-ink)]" weight="regular" aria-hidden="true" />
                )}
                <span>{preset.name}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="cn-mono inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-[11px] text-[var(--muted-foreground)]">
            <span>{activePreset.datasource}</span>
            {activePreset.readOnly && (
              <span className="rounded-[var(--radius-xs)] bg-[var(--cn-emerald-wash)] px-1 text-[10px] text-[var(--cn-emerald-ink)]">
                RO
              </span>
            )}
          </span>

          <button
            type="button"
            onClick={handleCopy}
            className="cn-btn-outline px-2.5 py-1 text-[11px]"
          >
            {copied ? (
              <Check className="h-3 w-3 text-[var(--success)]" weight="bold" aria-hidden="true" />
            ) : (
              <Copy className="h-3 w-3" weight="regular" aria-hidden="true" />
            )}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>

          <button
            type="button"
            onClick={handleRun}
            disabled={running}
            className="cn-btn-primary px-3.5 py-1.5 text-[12px] disabled:opacity-[var(--disabled-opacity)]"
          >
            <Play className="h-3 w-3" weight="fill" aria-hidden="true" />
            <span>{running ? "Running..." : "Run Query"}</span>
            <kbd className="cn-mono ml-0.5 hidden rounded-[var(--radius-xs)] bg-[var(--cn-chrome-border)] px-1 text-[10px] sm:inline">
              ⌘↵
            </kbd>
          </button>
        </div>
      </div>

      {/* Execution Pulse Rail */}
      <div className="relative h-0.5 w-full overflow-hidden bg-[var(--cn-border-subtle)]" aria-hidden="true">
        {running && (
          <div className="cn-query-pulse h-full w-full bg-[var(--accent)]" />
        )}
      </div>

      {/* Warm Charcoal SQL / API Editor Well */}
      <div
        className="flex border-b border-[var(--cn-code-border)]"
        style={{
          backgroundColor: "var(--cn-code-bg)",
          color: "var(--cn-code-foreground)",
        }}
      >
        <div
          aria-hidden="true"
          className="cn-mono select-none border-r border-[var(--cn-code-border)] px-3 py-3 text-right text-[11px] leading-[1.6]"
          style={{ color: "var(--cn-code-muted)" }}
        >
          {lineNumbers.map((num) => (
            <div key={num}>{num}</div>
          ))}
        </div>
        <textarea
          value={currentBody}
          onChange={(e) =>
            setDrafts((prev) => ({
              ...prev,
              [activePreset.id]: e.target.value,
            }))
          }
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
              e.preventDefault();
              handleRun();
            }
          }}
          spellCheck={false}
          rows={Math.max(4, lineNumbers.length)}
          aria-label={`Query body for ${activePreset.name}`}
          className="cn-mono w-full resize-none bg-transparent px-3.5 py-3 text-[12px] leading-[1.6] outline-none"
          style={{ color: "var(--cn-code-foreground)" }}
        />
      </div>

      {/* Results Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--cn-surface-raised)] px-3 py-1.5">
        <div role="tablist" aria-label="Query output view" className="flex items-center gap-1">
          {(
            [
              { id: "results", label: "Results", target: "table", Icon: Table },
              { id: "json", label: "JSON", target: "inspector", Icon: Code },
              { id: "explain", label: "Explain Plan", target: "ledger", Icon: SlidersHorizontal },
            ] as const
          ).map(({ id, label, target, Icon }) => {
            const active = resultTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setResultTab(id);
                  setSelectedTarget(target);
                }}
                className={`inline-flex items-center gap-1.5 rounded-[var(--radius)] px-2.5 py-1 text-[12px] transition-colors ${
                  active
                    ? "bg-[var(--cn-surface-active)] font-medium text-[var(--foreground)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5" aria-live="polite">
          <StatusBadge
            status={runStatus}
            label={running ? "Executing" : state === "error" ? "Syntax Error" : `${lastRunMs} ms`}
            compact
          />
          <span className="cn-mono text-[11px] text-[var(--muted-foreground)]">
            {state === "ready" ? `${activePreset.rows.length} rows` : "0 rows"} · run #{runCount}
          </span>
        </div>
      </div>

      {/* State-Aware Output Viewport */}
      {state === "loading" ? (
        <div className="space-y-2.5 p-4" aria-busy="true" aria-label="Loading query results">
          <div className="cn-skeleton h-4 w-1/3" />
          <div className="cn-skeleton h-8 w-full" />
          <div className="cn-skeleton h-8 w-full" />
          <div className="cn-skeleton h-8 w-5/6" />
        </div>
      ) : state === "error" ? (
        <div
          role="alert"
          className="m-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius)] border p-3.5"
          style={{
            backgroundColor: "var(--cn-crimson-wash)",
            borderColor: "var(--cn-crimson-border)",
          }}
        >
          <div className="flex items-start gap-2.5">
            <WarningCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: "var(--cn-crimson-ink)" }}
              weight="fill"
              aria-hidden="true"
            />
            <div>
              <div className="text-[13px] font-medium text-[var(--foreground)]">
                Query execution failed
              </div>
              <p
                className="cn-mono mt-0.5 text-[11px]"
                style={{ color: "var(--cn-crimson-ink)" }}
              >
                {errorMessage}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onResetState ?? handleRun}
            className="cn-btn-outline px-3 py-1 text-[12px]"
          >
            Retry query
          </button>
        </div>
      ) : state === "empty" ? (
        <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
          <Database className="h-8 w-8 text-[var(--muted-foreground)] opacity-60" weight="regular" aria-hidden="true" />
          <p className="mt-2.5 text-[14px] font-medium text-[var(--foreground)]">
            No query rows returned
          </p>
          <p className="mt-1 max-w-sm text-[12px] text-[var(--muted-foreground)]">
            Execute a SQL or REST query to inspect tabular records, JSON payloads, and query plans.
          </p>
          <button
            type="button"
            onClick={onResetState ?? handleRun}
            className="cn-btn-primary mt-4 px-3.5 py-1.5 text-[12px]"
          >
            Load sample query
          </button>
        </div>
      ) : resultTab === "results" ? (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--cn-gutter)]">
                {columns.map((col) => {
                  const isNumeric = typeof activePreset.rows[0]?.[col] === "number";
                  return (
                    <th
                      key={col}
                      scope="col"
                      className={`cn-mono px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)] ${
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
              {activePreset.rows.map((row, idx) => {
                const selected = idx === selectedRowIdx;
                return (
                  <tr
                    key={idx}
                    onClick={() => setSelectedRowIdx(idx)}
                    aria-selected={selected}
                    className={`cn-row-interactive cursor-pointer border-b border-[var(--cn-border-subtle)] last:border-b-0 ${
                      selected ? "bg-[var(--cn-surface-active)]" : ""
                    }`}
                  >
                    {columns.map((col, colIdx) => {
                      const val = row[col];
                      const isNumeric = typeof val === "number";
                      return (
                        <td
                          key={col}
                          className={`relative cn-mono px-3.5 py-2.5 text-[12px] ${
                            isNumeric
                              ? "text-right font-medium text-[var(--foreground)]"
                              : colIdx === 0
                                ? "font-medium text-[var(--accent)]"
                                : "text-[var(--foreground)]"
                          }`}
                        >
                          {selected && colIdx === 0 && (
                            <span
                              className="cn-row-snap absolute inset-y-1 left-0 w-0.5 bg-[var(--accent)]"
                              aria-hidden="true"
                            />
                          )}
                          {String(val)}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : resultTab === "json" ? (
        <pre className="cn-mono max-h-[260px] overflow-auto bg-[var(--cn-gutter)] p-4 text-[11px] leading-[1.55] text-[var(--foreground)]">
          {JSON.stringify(activePreset.rows[selectedRowIdx] ?? activePreset.rows, null, 2)}
        </pre>
      ) : (
        <div className="cn-mono space-y-1 bg-[var(--cn-gutter)] p-4 text-[11px] leading-[1.6] text-[var(--foreground)]">
          {activePreset.explainPlan.map((line, i) => (
            <div key={i} className="whitespace-pre-wrap">
              {line}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
