"use client";

import { useEffect, useRef, useState } from "react";
import {
  BracketsCurly,
  CaretDown,
  CaretRight,
  Check,
  Code,
  Copy,
  FlowArrow,
  Funnel,
  Play,
  Plus,
  SlidersHorizontal,
  Sparkle,
  TreeStructure,
  WarningCircle,
} from "@phosphor-icons/react";
import { StatusBadge, type ClusterStatus } from "./StatusBadge";

export type StageOperator =
  | "$vectorSearch"
  | "$match"
  | "$group"
  | "$project"
  | "$sort"
  | "$lookup"
  | "$limit";

export interface PipelineStage {
  id: string;
  operator: StageOperator;
  enabled: boolean;
  body: string;
  matchedCount: number;
}

export interface PipelineDocument {
  _id: string;
  title: string;
  collection: string;
  score?: number;
  fields: Record<string, string | number | boolean>;
}

export interface PipelinePreset {
  id: string;
  name: string;
  namespace: string;
  kind: "VECTOR" | "AGGREGATION";
  latencyMs: number;
  stages: PipelineStage[];
  documents: PipelineDocument[];
  explainStats: string[];
}

export interface AggregationPipelineCardProps {
  presets?: PipelinePreset[];
  state?: "ready" | "loading" | "empty" | "error";
  errorMessage?: string;
  slowThresholdMs?: number;
  strictSchema?: boolean;
  onExecute?: (preset: PipelinePreset, activeStages: PipelineStage[]) => void;
  onResetState?: () => void;
}

const DEFAULT_PRESETS: PipelinePreset[] = [
  {
    id: "semantic_catalog_rank",
    name: "semantic_catalog_rank",
    namespace: "northstar_prod.catalog_vectors",
    kind: "VECTOR",
    latencyMs: 14,
    stages: [
      {
        id: "stage-vec",
        operator: "$vectorSearch",
        enabled: true,
        matchedCount: 48,
        body: `{
  "index": "idx_catalog_hnsw_1536",
  "path": "embedding",
  "queryVector": [0.041, -0.118, 0.294],
  "numCandidates": 120,
  "limit": 12
}`,
      },
      {
        id: "stage-match",
        operator: "$match",
        enabled: true,
        matchedCount: 12,
        body: `{
  "region": "us-east-1",
  "inStock": true
}`,
      },
      {
        id: "stage-project",
        operator: "$project",
        enabled: true,
        matchedCount: 4,
        body: `{
  "sku": 1,
  "category": 1,
  "tier": 1,
  "score": { "$vectorScore": "vectorSearchScore" }
}`,
      },
    ],
    documents: [
      {
        _id: "67a4c91f8e2b1004a1c00912",
        title: "Kestrel Edge Router X4",
        collection: "catalog_vectors",
        score: 0.964,
        fields: { sku: "KES-4410", category: "networking", tier: "enterprise", inStock: true, latencyBudgetMs: 12 },
      },
      {
        _id: "67a4c91f8e2b1004a1c00948",
        title: "Vesper NVMe Cache Array",
        collection: "catalog_vectors",
        score: 0.941,
        fields: { sku: "VES-8820", category: "storage", tier: "dedicated", inStock: true, latencyBudgetMs: 6 },
      },
      {
        _id: "67a4c91f8e2b1004a1c0097b",
        title: "Arbor Telemetry Gateway",
        collection: "catalog_vectors",
        score: 0.917,
        fields: { sku: "ARB-2190", category: "observability", tier: "flex", inStock: true, latencyBudgetMs: 18 },
      },
    ],
    explainStats: [
      "Stage 1 [$vectorSearch] -> HNSW index idx_catalog_hnsw_1536 (120 candidates -> 12 docs, 8.4 ms)",
      "Stage 2 [$match]        -> Filter pushed into vector pre-filter (docsExamined: 12, 1.9 ms)",
      "Stage 3 [$project]      -> Covered projection without collection scan (3.7 ms)",
      "Total Execution Time: 14.0 ms · Shard Routing: Targeted (shard-us-01)",
    ],
  },
  {
    id: "revenue_cohort_rollup",
    name: "revenue_cohort_rollup",
    namespace: "northstar_prod.orders_ledger",
    kind: "AGGREGATION",
    latencyMs: 28,
    stages: [
      {
        id: "stage-rev-match",
        operator: "$match",
        enabled: true,
        matchedCount: 18420,
        body: `{
  "status": "settled",
  "fiscalQuarter": "2026-Q4"
}`,
      },
      {
        id: "stage-rev-group",
        operator: "$group",
        enabled: true,
        matchedCount: 4,
        body: `{
  "_id": "$region",
  "netUsd": { "$sum": "$amountUsd" },
  "orderCount": { "$sum": 1 }
}`,
      },
      {
        id: "stage-rev-sort",
        operator: "$sort",
        enabled: true,
        matchedCount: 4,
        body: `{
  "netUsd": -1
}`,
      },
    ],
    documents: [
      {
        _id: "region:us-east-1",
        title: "North America East Cohort",
        collection: "orders_ledger",
        fields: { netUsd: 482900, orderCount: 7840, avgTicketUsd: 61.59, settled: true },
      },
      {
        _id: "region:eu-west-1",
        title: "Europe West Cohort",
        collection: "orders_ledger",
        fields: { netUsd: 341200, orderCount: 5620, avgTicketUsd: 60.71, settled: true },
      },
      {
        _id: "region:ap-south-1",
        title: "Asia Pacific South Cohort",
        collection: "orders_ledger",
        fields: { netUsd: 198450, orderCount: 4960, avgTicketUsd: 40.01, settled: true },
      },
    ],
    explainStats: [
      "Stage 1 [$match] -> IXSCAN idx_orders_status_quarter (keysExamined: 18420, 14.2 ms)",
      "Stage 2 [$group] -> In-memory hash aggregation (spilledToDisk: false, 11.4 ms)",
      "Stage 3 [$sort]  -> Top-K sort in memory (4 groups, 2.4 ms)",
      "Total Execution Time: 28.0 ms · Read Preference: secondaryPreferred",
    ],
  },
  {
    id: "audit_session_trace",
    name: "audit_session_trace",
    namespace: "kestrel_ops.audit_sessions",
    kind: "AGGREGATION",
    latencyMs: 19,
    stages: [
      {
        id: "stage-aud-match",
        operator: "$match",
        enabled: true,
        matchedCount: 64,
        body: `{
  "role": "cluster_admin",
  "tlsVersion": "1.3"
}`,
      },
      {
        id: "stage-aud-lookup",
        operator: "$lookup",
        enabled: true,
        matchedCount: 16,
        body: `{
  "from": "operator_keys",
  "localField": "principalId",
  "foreignField": "_id",
  "as": "credential"
}`,
      },
    ],
    documents: [
      {
        _id: "67a4d2019c1e0441ff021801",
        title: "m.chen@example.com",
        collection: "audit_sessions",
        fields: { role: "cluster_admin", region: "us-east-1", tlsVersion: "1.3", mfaVerified: true },
      },
      {
        _id: "67a4d2019c1e0441ff021819",
        title: "d.okonkwo@example.com",
        collection: "audit_sessions",
        fields: { role: "cluster_admin", region: "eu-west-1", tlsVersion: "1.3", mfaVerified: true },
      },
    ],
    explainStats: [
      "Stage 1 [$match]  -> IXSCAN idx_audit_role_tls (keysExamined: 64, 5.1 ms)",
      "Stage 2 [$lookup] -> Indexed nested join on operator_keys._id (13.9 ms)",
      "Total Execution Time: 19.0 ms · Covered Index Ratio: 100%",
    ],
  },
];

function operatorAccent(op: StageOperator): { bg: string; border: string; ink: string } {
  if (op === "$vectorSearch") {
    return {
      bg: "var(--lf-violet-wash)",
      border: "var(--lf-violet-border)",
      ink: "var(--lf-violet-ink)",
    };
  }
  if (op === "$lookup") {
    return {
      bg: "var(--lf-orange-wash)",
      border: "var(--lf-orange-border)",
      ink: "var(--lf-orange-ink)",
    };
  }
  if (op === "$group" || op === "$sort") {
    return {
      bg: "var(--lf-cyan-wash)",
      border: "var(--lf-cyan-border)",
      ink: "var(--lf-cyan-ink)",
    };
  }
  return {
    bg: "var(--lf-spring-wash)",
    border: "var(--lf-spring-border)",
    ink: "var(--accent)",
  };
}

/**
 * Leafdb interactive JSON aggregation pipeline and vector search builder.
 * Supports switching presets, adding/toggling pipeline stages, live JSON editing
 * with Cmd/Ctrl+Enter execution, stage-pipe-flow animation, expandable doc-tree-expand
 * output nodes, Raw JSON & Explain Stats views, offscreen pause, and Loading/Empty/Error states.
 */
export function AggregationPipelineCard({
  presets = DEFAULT_PRESETS,
  state = "ready",
  errorMessage = "ERR_PIPELINE_STAGE · $vectorSearch requires numCandidates >= limit (Stage 1)",
  slowThresholdMs = 80,
  strictSchema = true,
  onExecute,
  onResetState,
}: AggregationPipelineCardProps) {
  const [activePresetId, setActivePresetId] = useState(presets[0]?.id ?? "");
  const activePreset = presets.find((p) => p.id === activePresetId) ?? presets[0];

  const [stagesByPreset, setStagesByPreset] = useState<Record<string, PipelineStage[]>>(() => {
    const map: Record<string, PipelineStage[]> = {};
    for (const preset of presets) map[preset.id] = preset.stages;
    return map;
  });

  const [selectedStageId, setSelectedStageId] = useState(activePreset?.stages[0]?.id ?? "");
  const [outputTab, setOutputTab] = useState<"documents" | "raw" | "explain">("documents");
  const [expandedDocs, setExpandedDocs] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    if (presets[0]?.documents[0]) initial[presets[0].documents[0]._id] = true;
    return initial;
  });
  const [running, setRunning] = useState(false);
  const [lastRunMs, setLastRunMs] = useState(activePreset?.latencyMs ?? 14);
  const [runCount, setRunCount] = useState(1);
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const runTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const el = cardRef.current;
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

  if (!activePreset) return null;

  const stages = stagesByPreset[activePreset.id] ?? activePreset.stages;
  const activeStage = stages.find((s) => s.id === selectedStageId) ?? stages[0];
  const enabledStages = stages.filter((s) => s.enabled);
  const editorLines = (activeStage?.body ?? "{}").split("\n").map((_, idx) => idx + 1);

  const handleSelectPreset = (preset: PipelinePreset) => {
    setActivePresetId(preset.id);
    const presetStages = stagesByPreset[preset.id] ?? preset.stages;
    setSelectedStageId(presetStages[0]?.id ?? "");
    setLastRunMs(preset.latencyMs);
    if (preset.documents[0]) {
      setExpandedDocs({ [preset.documents[0]._id]: true });
    }
  };

  const handleUpdateStageBody = (nextBody: string) => {
    if (!activeStage) return;
    setStagesByPreset((prev) => ({
      ...prev,
      [activePreset.id]: (prev[activePreset.id] ?? activePreset.stages).map((stage) =>
        stage.id === activeStage.id ? { ...stage, body: nextBody } : stage
      ),
    }));
  };

  const handleToggleStage = (stageId: string) => {
    setStagesByPreset((prev) => ({
      ...prev,
      [activePreset.id]: (prev[activePreset.id] ?? activePreset.stages).map((stage) =>
        stage.id === stageId ? { ...stage, enabled: !stage.enabled } : stage
      ),
    }));
  };

  const handleAddStage = () => {
    const nextIdx = stages.length + 1;
    const newStage: PipelineStage = {
      id: `${activePreset.id}-limit-${nextIdx}`,
      operator: "$limit",
      enabled: true,
      matchedCount: Math.min(10, activePreset.documents.length),
      body: `10`,
    };
    setStagesByPreset((prev) => ({
      ...prev,
      [activePreset.id]: [...(prev[activePreset.id] ?? activePreset.stages), newStage],
    }));
    setSelectedStageId(newStage.id);
  };

  const handleRun = () => {
    if (running) return;
    setRunning(true);
    onExecute?.(activePreset, enabledStages);
    const delta = ((runCount * 5) % 9) - 3;
    const nextLatency = Math.max(5, activePreset.latencyMs + delta);
    runTimerRef.current = window.setTimeout(() => {
      setRunning(false);
      setLastRunMs(nextLatency);
      setRunCount((c) => c + 1);
    }, 520);
  };

  const handleCopyPipeline = () => {
    const serialized = JSON.stringify(
      enabledStages.map((s) => ({ [s.operator]: s.body })),
      null,
      2
    );
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(serialized);
    }
    setCopied(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  const toggleDocument = (docId: string) => {
    setExpandedDocs((prev) => ({ ...prev, [docId]: !prev[docId] }));
  };

  const runStatus: ClusterStatus = running
    ? "indexing"
    : state === "error"
      ? "degraded"
      : lastRunMs > slowThresholdMs
        ? "warning"
        : "healthy";

  return (
    <section
      ref={cardRef}
      aria-label="JSON aggregation pipeline builder"
      className="lf-card overflow-hidden"
    >
      {/* Top Pipeline Preset & Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--lf-gutter)] px-3.5 py-2.5">
        <div
          role="tablist"
          aria-label="Saved aggregation pipelines"
          className="flex flex-wrap items-center gap-1.5"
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
                className={`lf-mono inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 py-1 text-[11px] transition-colors ${
                  active
                    ? "border-[var(--input)] bg-[var(--surface)] font-semibold text-[var(--foreground)]"
                    : "border-transparent text-[var(--muted-foreground)] hover:bg-[var(--lf-surface-hover)] hover:text-[var(--foreground)]"
                }`}
              >
                {preset.kind === "VECTOR" ? (
                  <Sparkle
                    className="h-3 w-3"
                    style={{ color: "var(--lf-violet-ink)" }}
                    weight="fill"
                    aria-hidden="true"
                  />
                ) : (
                  <FlowArrow
                    className="h-3 w-3 text-[var(--accent)]"
                    weight="regular"
                    aria-hidden="true"
                  />
                )}
                <span>{preset.name}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="lf-mono inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] text-[var(--muted-foreground)]">
            <span>{activePreset.namespace}</span>
            {strictSchema && (
              <span
                className="rounded-full px-1.5 py-0.5 text-[9px] font-semibold"
                style={{
                  backgroundColor: "var(--highlight)",
                  color: "var(--highlight-foreground)",
                }}
              >
                JSON
              </span>
            )}
          </span>

          <button
            type="button"
            onClick={handleCopyPipeline}
            className="lf-btn-outline px-3 py-1.5 text-[11px]"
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
            className="lf-btn-primary px-4 py-1.5 text-[12px] disabled:opacity-[var(--disabled-opacity)]"
          >
            <Play className="h-3 w-3" weight="fill" aria-hidden="true" />
            <span>{running ? "Running..." : "Run Pipeline"}</span>
            <kbd className="lf-mono ml-0.5 hidden rounded-[var(--radius-xs)] border border-[var(--primary-foreground)]/25 px-1 text-[10px] sm:inline">
              ⌘↵
            </kbd>
          </button>
        </div>
      </div>

      {/* Stage Pipe Flow Progress Rail */}
      <div className="relative h-1 w-full overflow-hidden bg-[var(--lf-border-subtle)]" aria-hidden="true">
        {running && <div className="lf-pipe-flow h-full w-full bg-[var(--accent)]" />}
      </div>

      {/* Interactive Stage Chain Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pipeline stages">
          {stages.map((stage, idx) => {
            const selected = activeStage?.id === stage.id;
            const badgeStyle = operatorAccent(stage.operator);
            return (
              <div key={stage.id} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <span className="lf-mono text-[11px] text-[var(--muted-foreground)]" aria-hidden="true">
                    →
                  </span>
                )}
                <div
                  className={`inline-flex items-center rounded-[var(--radius-sm)] border transition-colors ${
                    selected
                      ? "border-[var(--accent)] bg-[var(--lf-surface-active)]"
                      : "border-[var(--border)] bg-[var(--lf-gutter)]"
                  } ${stage.enabled ? "opacity-100" : "opacity-50"}`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedStageId(stage.id)}
                    aria-pressed={selected}
                    className="lf-mono inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium text-[var(--foreground)]"
                  >
                    <span
                      className="rounded-[var(--radius-xs)] border px-1.5 py-0.5 text-[10px] font-semibold"
                      style={{
                        backgroundColor: badgeStyle.bg,
                        borderColor: badgeStyle.border,
                        color: badgeStyle.ink,
                      }}
                    >
                      {stage.operator}
                    </span>
                    <span className="tabular-nums text-[10px] text-[var(--muted-foreground)]">
                      {stage.matchedCount}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleStage(stage.id)}
                    aria-label={`${stage.enabled ? "Disable" : "Enable"} ${stage.operator} stage`}
                    aria-pressed={stage.enabled}
                    className="lf-mono border-l border-[var(--border)] px-1.5 py-1 text-[10px] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  >
                    {stage.enabled ? "ON" : "OFF"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleAddStage}
          className="lf-btn-outline px-2.5 py-1 text-[11px]"
        >
          <Plus className="h-3 w-3" weight="bold" aria-hidden="true" />
          <span>Add Stage</span>
        </button>
      </div>

      {/* Dark Evergreen JSON Stage Editor Well */}
      {activeStage && (
        <div
          className="lf-doc-expand flex border-b border-[var(--lf-code-border)]"
          style={{
            backgroundColor: "var(--lf-code-bg)",
            color: "var(--lf-code-foreground)",
          }}
        >
          <div
            aria-hidden="true"
            className="lf-mono select-none border-r border-[var(--lf-code-border)] px-3 py-3 text-right text-[11px] leading-[1.6]"
            style={{ color: "var(--lf-code-muted)" }}
          >
            {editorLines.map((num) => (
              <div key={num}>{num}</div>
            ))}
          </div>
          <div className="min-w-0 flex-1">
            <div className="lf-mono flex items-center justify-between border-b border-[var(--lf-code-border)] px-3.5 py-1.5 text-[10px] text-[var(--lf-code-muted)]">
              <span>
                Editing stage:{" "}
                <strong className="font-semibold text-[var(--lf-code-foreground)]">
                  {activeStage.operator}
                </strong>
              </span>
              <span>
                {enabledStages.length} / {stages.length} stages active
              </span>
            </div>
            <textarea
              value={activeStage.body}
              onChange={(e) => handleUpdateStageBody(e.target.value)}
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                  e.preventDefault();
                  handleRun();
                }
              }}
              spellCheck={false}
              rows={Math.max(4, editorLines.length)}
              aria-label={`JSON body for ${activeStage.operator} stage`}
              className="lf-mono w-full resize-none bg-transparent px-3.5 py-3 text-[12px] leading-[1.6] outline-none"
              style={{ color: "var(--lf-code-foreground)" }}
            />
          </div>
        </div>
      )}

      {/* Output View Switcher & Execution Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--lf-gutter)] px-3.5 py-2">
        <div role="tablist" aria-label="Pipeline output mode" className="flex items-center gap-1">
          {(
            [
              { id: "documents", label: "Documents", Icon: TreeStructure },
              { id: "raw", label: "Raw JSON", Icon: Code },
              { id: "explain", label: "Explain Stats", Icon: SlidersHorizontal },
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
                className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1 text-[12px] transition-colors ${
                  active
                    ? "bg-[var(--lf-surface-active)] font-medium text-[var(--foreground)]"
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
            label={running ? "Executing" : state === "error" ? "Stage Error" : `${lastRunMs} ms`}
            compact
          />
          <span className="lf-mono text-[11px] text-[var(--muted-foreground)]">
            {state === "ready" ? `${activePreset.documents.length} docs` : "0 docs"} · run #{runCount}
          </span>
        </div>
      </div>

      {/* State-Aware Output Viewport */}
      {state === "loading" ? (
        <div className="space-y-2.5 p-4" aria-busy="true" aria-label="Running aggregation pipeline">
          <div className="lf-skeleton h-4 w-1/3" />
          <div className="lf-skeleton h-10 w-full" />
          <div className="lf-skeleton h-10 w-full" />
          <div className="lf-skeleton h-10 w-4/5" />
        </div>
      ) : state === "error" ? (
        <div
          role="alert"
          className="m-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius)] border p-3.5"
          style={{
            backgroundColor: "var(--lf-coral-wash)",
            borderColor: "var(--lf-coral-border)",
          }}
        >
          <div className="flex items-start gap-2.5">
            <WarningCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: "var(--lf-coral-ink)" }}
              weight="fill"
              aria-hidden="true"
            />
            <div>
              <div className="text-[13px] font-semibold text-[var(--foreground)]">
                Pipeline stage validation failed
              </div>
              <p className="lf-mono mt-0.5 text-[11px]" style={{ color: "var(--lf-coral-ink)" }}>
                {errorMessage}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onResetState ?? handleRun}
            className="lf-btn-outline px-3.5 py-1.5 text-[12px]"
          >
            Retry pipeline
          </button>
        </div>
      ) : state === "empty" ? (
        <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
          <BracketsCurly
            className="h-8 w-8 text-[var(--muted-foreground)] opacity-60"
            weight="regular"
            aria-hidden="true"
          />
          <p className="mt-2.5 text-[14px] font-semibold text-[var(--foreground)]">
            No documents matched pipeline
          </p>
          <p className="mt-1 max-w-sm text-[12px] text-[var(--muted-foreground)]">
            Adjust your $match filter or $vectorSearch score threshold to inspect matching JSON documents.
          </p>
          <button
            type="button"
            onClick={onResetState ?? handleRun}
            className="lf-btn-primary mt-4 px-4 py-1.5 text-[12px]"
          >
            Load sample pipeline
          </button>
        </div>
      ) : outputTab === "documents" ? (
        <div className="divide-y divide-[var(--lf-border-subtle)]">
          {activePreset.documents.map((doc) => {
            const expanded = Boolean(expandedDocs[doc._id]);
            return (
              <div key={doc._id} className="bg-[var(--surface)]">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => toggleDocument(doc._id)}
                  className="lf-row-interactive flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    {expanded ? (
                      <CaretDown className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" weight="bold" aria-hidden="true" />
                    ) : (
                      <CaretRight className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]" weight="bold" aria-hidden="true" />
                    )}
                    <span className="lf-mono truncate text-[12px] font-medium text-[var(--accent)]">
                      ObjectId(&quot;{doc._id}&quot;)
                    </span>
                    <span className="hidden truncate text-[12px] text-[var(--foreground)] sm:inline">
                      {doc.title}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2">
                    {doc.score !== undefined && (
                      <span
                        className="lf-mono rounded-full border px-2 py-0.5 text-[10px] font-medium"
                        style={{
                          backgroundColor: "var(--lf-violet-wash)",
                          borderColor: "var(--lf-violet-border)",
                          color: "var(--lf-violet-ink)",
                        }}
                      >
                        score {doc.score.toFixed(3)}
                      </span>
                    )}
                    <span className="lf-mono text-[11px] text-[var(--muted-foreground)]">
                      {Object.keys(doc.fields).length} fields
                    </span>
                  </span>
                </button>

                {expanded && (
                  <div className="lf-doc-expand border-t border-[var(--lf-border-subtle)] bg-[var(--lf-gutter)] px-6 py-3">
                    <dl className="lf-mono grid grid-cols-1 gap-1.5 text-[12px] sm:grid-cols-2">
                      {Object.entries(doc.fields).map(([key, val]) => (
                        <div key={key} className="flex items-baseline gap-2">
                          <dt className="text-[var(--muted-foreground)]">{key}:</dt>
                          <dd
                            className="font-medium"
                            style={{
                              color:
                                typeof val === "number"
                                  ? "var(--lf-cyan-ink)"
                                  : typeof val === "boolean"
                                    ? "var(--accent)"
                                    : "var(--foreground)",
                            }}
                          >
                            {typeof val === "string" ? `"${val}"` : String(val)}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : outputTab === "raw" ? (
        <pre
          className="lf-mono max-h-[280px] overflow-auto p-4 text-[11px] leading-[1.6]"
          style={{
            backgroundColor: "var(--lf-code-bg)",
            color: "var(--lf-code-foreground)",
          }}
        >
          {JSON.stringify(activePreset.documents, null, 2)}
        </pre>
      ) : (
        <div className="lf-mono space-y-1.5 bg-[var(--lf-gutter)] p-4 text-[11px] leading-[1.6] text-[var(--foreground)]">
          <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            <Funnel className="h-3 w-3 text-[var(--accent)]" weight="regular" aria-hidden="true" />
            <span>Execution Plan & Index Usage</span>
          </div>
          {activePreset.explainStats.map((line, i) => (
            <div key={i} className="whitespace-pre-wrap">
              {line}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
