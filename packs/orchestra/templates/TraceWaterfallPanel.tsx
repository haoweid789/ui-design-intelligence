"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowsClockwise,
  CaretDown,
  CaretRight,
  Cpu,
  Plus,
  ShieldCheck,
  TerminalWindow,
  TreeStructure,
  WarningCircle,
  Wrench,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type StepStatus } from "./StatusBadge";

export type SpanKind = "llm" | "tool" | "guardrail" | "planner";

export interface TraceSpan {
  id: string;
  parentId?: string;
  depth: number;
  name: string;
  kind: SpanKind;
  status: StepStatus;
  startMs: number;
  durationMs: number;
  tokens?: string;
  payloadPreview: string;
}

export interface ExecutionGraphNode {
  id: string;
  step: string;
  title: string;
  role: string;
  spanName: string;
  latencyMs: number;
  tokens: number;
  accent: string;
  linkedSpanId: string;
  hopLatencyMs?: string;
}

export interface TraceWaterfallPanelProps {
  traceId?: string;
  graphTitle?: string;
  spans?: TraceSpan[];
  nodes?: ExecutionGraphNode[];
  showExecutionGraph?: boolean;
  state?: "ready" | "loading" | "empty" | "error";
  errorMessage?: string;
  onRetry?: () => void;
  onSelectSpan?: (span: TraceSpan) => void;
}

const DEFAULT_EXECUTION_NODES: ExecutionGraphNode[] = [
  {
    id: "planner",
    step: "01",
    title: "Planner",
    role: "DAG Router",
    spanName: "planner.route_intent",
    latencyMs: 28,
    tokens: 496,
    accent: "var(--oc-violet)",
    linkedSpanId: "sp_01",
    hopLatencyMs: "+24ms",
  },
  {
    id: "retriever",
    step: "02",
    title: "Retriever",
    role: "Vector + BM25",
    spanName: "retriever.kb_hybrid",
    latencyMs: 31,
    tokens: 438,
    accent: "var(--accent)",
    linkedSpanId: "sp_02",
    hopLatencyMs: "+34ms",
  },
  {
    id: "tool",
    step: "03",
    title: "Tool",
    role: "mTLS Sandbox",
    spanName: "tool.arbor_crm_lookup",
    latencyMs: 44,
    tokens: 260,
    accent: "var(--highlight)",
    linkedSpanId: "sp_03",
    hopLatencyMs: "+118ms",
  },
  {
    id: "verifier",
    step: "04",
    title: "Verifier",
    role: "Policy Eval",
    spanName: "verifier.pii_guardrail",
    latencyMs: 24,
    tokens: 750,
    accent: "var(--highlight)",
    linkedSpanId: "sp_05",
  },
];

const DEFAULT_SPANS: TraceSpan[] = [
  {
    id: "sp_01",
    depth: 0,
    name: "planner.route_intent",
    kind: "planner",
    status: "completed",
    startMs: 0,
    durationMs: 28,
    tokens: "412 → 84 tok",
    payloadPreview: '{"route":"account_escalation","confidence":0.97,"tools":["arbor_crm","helios_sql"]}',
  },
  {
    id: "sp_02",
    parentId: "sp_01",
    depth: 1,
    name: "tool.arbor_crm_lookup",
    kind: "tool",
    status: "completed",
    startMs: 26,
    durationMs: 36,
    payloadPreview: '{"account":"northstar-enterprise","tier":"scale","openTickets":2}',
  },
  {
    id: "sp_03",
    parentId: "sp_01",
    depth: 1,
    name: "tool.helios_sql_ledger",
    kind: "tool",
    status: "retrying",
    startMs: 30,
    durationMs: 44,
    payloadPreview: '{"attempt":2,"backoffMs":18,"rowsReturned":14,"status":"recovered"}',
  },
  {
    id: "sp_04",
    parentId: "sp_01",
    depth: 1,
    name: "llm.synthesizer_draft",
    kind: "llm",
    status: "completed",
    startMs: 74,
    durationMs: 46,
    tokens: "1,180 → 268 tok",
    payloadPreview: '{"model":"northstar-reason-4","temperature":0.1,"citations":3}',
  },
  {
    id: "sp_05",
    parentId: "sp_04",
    depth: 2,
    name: "guardrail.pii_redaction",
    kind: "guardrail",
    status: "running",
    startMs: 118,
    durationMs: 24,
    payloadPreview: '{"policy":"strict-enterprise-v2","entitiesMasked":1,"verdict":"streaming"}',
  },
];

const KIND_BAR_COLOR: Record<SpanKind, string> = {
  planner: "var(--oc-violet)",
  llm: "var(--accent)",
  tool: "var(--highlight)",
  guardrail: "var(--warning)",
};

const KIND_LABEL: Record<SpanKind, string> = {
  planner: "PLAN",
  llm: "LLM",
  tool: "TOOL",
  guardrail: "EVAL",
};

/**
 * Orchestra monospaced hierarchical trace tree, DOM-first interactive execution
 * node graph, and synchronized waterfall panel.
 * Renders real HTML/DOM interactive node cards with top stage accent bars,
 * proportional latency share micro-bars, upstream/downstream relation cues,
 * dedicated hop-latency connector gutters, span filtering, parent expand/collapse,
 * animated span bar expansion (.oc-span-bar), live span inspector drawer
 * (.oc-drawer-slide), and live log append (.oc-log-line) alongside Loading,
 * Empty, and Error states.
 */
export function TraceWaterfallPanel({
  traceId = "trc_9f4a21c",
  graphTitle = "Northstar Support Triage Graph",
  spans = DEFAULT_SPANS,
  nodes = DEFAULT_EXECUTION_NODES,
  showExecutionGraph = true,
  state = "ready",
  errorMessage = "Trace ingestion stream interrupted (HTTP 503).",
  onRetry,
  onSelectSpan,
}: TraceWaterfallPanelProps) {
  const [kindFilter, setKindFilter] = useState<"all" | SpanKind>("all");
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});
  const [selectedSpanId, setSelectedSpanId] = useState<string | null>(spans[0]?.id ?? null);
  const [activeNodeId, setActiveNodeId] = useState<string>(nodes[2]?.id ?? nodes[0]?.id ?? "");
  const [graphOffscreen, setGraphOffscreen] = useState(false);
  const graphSectionRef = useRef<HTMLDivElement>(null);
  const [streamLogs, setStreamLogs] = useState<string[]>([
    "16:04:11.004  planner.route_intent       routed -> account_escalation (0.97)",
    "16:04:11.062  tool.arbor_crm_lookup      200 OK · 36 ms · 2 records",
    "16:04:11.120  guardrail.pii_redaction    evaluating output tokens [1/2]",
  ]);

  useEffect(() => {
    const el = graphSectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setGraphOffscreen(!entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [showExecutionGraph, state]);

  const totalDurationMs = Math.max(
    1,
    ...spans.map((s) => s.startMs + s.durationMs)
  );
  const totalNodeLatencyMs = Math.max(
    1,
    nodes.reduce((sum, node) => sum + node.latencyMs, 0)
  );
  const activeNodeIdx = Math.max(
    0,
    nodes.findIndex((node) => node.id === activeNodeId)
  );

  const selectExecutionNode = (node: ExecutionGraphNode) => {
    setActiveNodeId(node.id);
    const linked = spans.find((span) => span.id === node.linkedSpanId);
    if (linked) {
      setSelectedSpanId(linked.id);
      onSelectSpan?.(linked);
    }
  };

  const hasChildren = (id: string) => spans.some((s) => s.parentId === id);

  const isHiddenByAncestor = (span: TraceSpan): boolean => {
    let parentId = span.parentId;
    while (parentId) {
      if (collapsedIds[parentId]) return true;
      const parent = spans.find((s) => s.id === parentId);
      parentId = parent?.parentId;
    }
    return false;
  };

  const visibleSpans = spans.filter((span) => {
    if (isHiddenByAncestor(span)) return false;
    if (kindFilter !== "all" && span.kind !== kindFilter) return false;
    return true;
  });

  const selectedSpan =
    spans.find((s) => s.id === selectedSpanId) ?? visibleSpans[0] ?? null;

  const appendLiveEvent = () => {
    const seq = streamLogs.length + 1;
    const ms = String(142 + seq * 9).padStart(3, "0");
    setStreamLogs((prev) => [
      ...prev,
      `16:04:11.${ms}  checkpoint.step_${seq}         verified schema · 0 violations`,
    ]);
  };

  if (state === "loading") {
    return (
      <section aria-label="Loading trace waterfall" className="oc-deck overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
          <div className="oc-skeleton h-4 w-44" />
          <div className="oc-skeleton h-6 w-28" />
        </div>
        <div className="divide-y divide-[var(--border)] p-4">
          {[0, 1, 2, 3, 4].map((row) => (
            <div key={row} className="flex items-center justify-between gap-4 py-3">
              <div className="oc-skeleton h-3.5 w-48" />
              <div className="oc-skeleton h-3.5 flex-1 max-w-[260px]" />
              <div className="oc-skeleton h-3.5 w-14" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (state === "error") {
    return (
      <section
        role="alert"
        className="rounded-[var(--radius)] border p-5"
        style={{
          backgroundColor: "var(--oc-rose-wash)",
          borderColor: "var(--oc-rose-border)",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <WarningCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: "var(--oc-rose-ink)" }}
              weight="fill"
              aria-hidden="true"
            />
            <div>
              <h3 className="text-sm font-medium text-[var(--foreground)]">
                Trace stream unavailable
              </h3>
              <p className="oc-mono mt-0.5 text-xs text-[var(--muted-foreground)]">
                {errorMessage}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onRetry}
            className="oc-btn-outline px-3 py-1.5 text-xs"
          >
            <ArrowsClockwise className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            <span>Reconnect stream</span>
          </button>
        </div>
      </section>
    );
  }

  if (state === "empty" || spans.length === 0) {
    return (
      <section className="oc-deck flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
        <TreeStructure
          className="h-8 w-8 text-[var(--muted-foreground)] opacity-60"
          weight="regular"
          aria-hidden="true"
        />
        <div>
          <h3 className="text-sm font-medium text-[var(--foreground)]">
            No trace spans captured yet
          </h3>
          <p className="mt-1 text-xs text-[var(--muted-foreground)]">
            Trigger an agent graph run to inspect hierarchical LLM calls, tool latencies, and guardrails.
          </p>
        </div>
        <button type="button" onClick={onRetry} className="oc-btn-primary px-3 py-1.5 text-xs">
          <span>Dispatch test run</span>
        </button>
      </section>
    );
  }

  const iconForKind = (kind: SpanKind) => {
    if (kind === "llm") return Cpu;
    if (kind === "tool") return Wrench;
    if (kind === "guardrail") return ShieldCheck;
    return TreeStructure;
  };

  return (
    <section
      aria-label={`Trace waterfall ${traceId}`}
      className="oc-deck overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--oc-gutter)] px-4 py-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="oc-mono rounded-[var(--radius-xs)] border border-[var(--oc-ice-border)] bg-[var(--oc-ice-wash)] px-2 py-0.5 text-[11px] font-medium text-[var(--oc-ice-strong)]">
            {traceId}
          </span>
          <h2 className="text-sm font-medium text-[var(--foreground)]">{graphTitle}</h2>
          <span className="oc-mono text-[11px] text-[var(--muted-foreground)]">
            {spans.length} spans · {totalDurationMs} ms total
          </span>
        </div>

        <div
          className="flex flex-wrap items-center gap-1"
          role="tablist"
          aria-label="Filter spans by kind"
        >
          {(["all", "planner", "llm", "tool", "guardrail"] as const).map((kind) => {
            const active = kindFilter === kind;
            return (
              <button
                key={kind}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setKindFilter(kind)}
                className={`oc-mono rounded-[var(--radius-xs)] px-2 py-1 text-[11px] uppercase tracking-[0.06em] transition-colors ${
                  active
                    ? "bg-[var(--oc-surface-active)] text-[var(--foreground)] font-medium"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                }`}
              >
                {kind === "all" ? "All" : KIND_LABEL[kind]}
              </button>
            );
          })}
        </div>
      </div>

      {showExecutionGraph && nodes.length > 0 && (
        <div
          ref={graphSectionRef}
          data-offscreen={graphOffscreen ? "true" : "false"}
          className="border-b border-[var(--border)] px-4 py-4"
          style={{
            backgroundColor: "var(--background)",
            backgroundImage: "radial-gradient(var(--chart-grid) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="oc-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
              Live Execution Graph · {nodes.length} stages
            </span>
            <button
              type="button"
              onClick={() => {
                const nextNode = nodes[(activeNodeIdx + 1) % nodes.length];
                if (nextNode) selectExecutionNode(nextNode);
              }}
              className="oc-btn-outline px-2.5 py-1 text-[11px]"
            >
              <span>Step node</span>
              <ArrowRight className="h-3 w-3" weight="bold" aria-hidden="true" />
            </button>
          </div>

          <div
            role="group"
            aria-label="Interactive agent execution node graph"
            className="grid grid-cols-1 items-stretch gap-y-2 md:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_58px_minmax(0,1fr)_58px_minmax(0,1fr)_58px_minmax(0,1fr)]"
          >
            {nodes.map((node, idx) => {
              const isActive = idx === activeNodeIdx;
              const isUpstream = idx < activeNodeIdx;
              const isPrevHop = idx === activeNodeIdx - 1;
              const isNextHop = idx === activeNodeIdx + 1;
              const relationLabel = isActive
                ? "Active"
                : isPrevHop
                  ? "Upstream"
                  : isUpstream
                    ? "Done"
                    : isNextHop
                      ? "Next"
                      : "Queued";
              const latencyPct = Math.round((node.latencyMs / totalNodeLatencyMs) * 100);
              const nextNode = nodes[idx + 1];
              const edgeIsHot =
                nextNode !== undefined &&
                (idx === activeNodeIdx || idx + 1 === activeNodeIdx);
              const edgeIsPassed = idx < activeNodeIdx && !edgeIsHot;

              return (
                <Fragment key={node.id}>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => selectExecutionNode(node)}
                    className="relative flex min-w-0 flex-col gap-2 overflow-hidden rounded-[var(--radius)] border px-3.5 pt-3.5 pb-3 text-left transition-colors"
                    style={{
                      backgroundColor: isActive
                        ? "var(--oc-surface-raised)"
                        : "var(--surface)",
                      borderColor: isActive
                        ? "var(--accent)"
                        : isPrevHop
                          ? "var(--oc-emerald-border)"
                          : isNextHop
                            ? "var(--oc-ice-border)"
                            : "var(--input)",
                    }}
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-[3px]"
                      style={{
                        backgroundColor: node.accent,
                        opacity: isActive ? 1 : 0.72,
                      }}
                      aria-hidden="true"
                    />

                    <div className="flex min-w-0 items-center justify-between gap-2">
                      <span className="oc-mono truncate text-[11px] uppercase tracking-[0.05em] text-[var(--muted-foreground)]">
                        {node.step} · {node.role}
                      </span>
                      <span className="inline-flex h-3 w-3 shrink-0 items-center justify-center" aria-hidden="true">
                        {isActive ? (
                          <span className="relative inline-flex h-2 w-2 items-center justify-center">
                            <span
                              className="oc-node-ring absolute inset-0 rounded-full"
                              style={{ backgroundColor: "var(--highlight)" }}
                            />
                            <span
                              className="relative inline-block h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: "var(--highlight)" }}
                            />
                          </span>
                        ) : (
                          <span
                            className="inline-block h-2 w-2 rounded-full"
                            style={
                              isUpstream
                                ? { backgroundColor: node.accent }
                                : {
                                    border: `1.5px solid ${
                                      isNextHop ? "var(--accent)" : "var(--input)"
                                    }`,
                                  }
                            }
                          />
                        )}
                      </span>
                    </div>

                    <div className="flex min-w-0 items-baseline justify-between gap-2">
                      <span className="truncate text-[14px] font-semibold tracking-[-0.015em] text-[var(--foreground)]">
                        {node.title}
                      </span>
                      <span
                        className="oc-mono shrink-0 text-[11px] font-medium uppercase tracking-[0.04em]"
                        style={{
                          color: isActive
                            ? "var(--oc-emerald-ink)"
                            : isUpstream
                              ? "var(--oc-ice-strong)"
                              : isNextHop
                                ? "var(--oc-ink-secondary)"
                                : "var(--muted-foreground)",
                        }}
                      >
                        {relationLabel}
                      </span>
                    </div>

                    <span
                      className="oc-mono truncate text-[11.5px] font-medium"
                      style={{ color: "var(--oc-ice-strong)" }}
                      title={node.spanName}
                    >
                      {node.spanName}
                    </span>

                    <div className="flex items-center gap-2 pt-0.5">
                      <div
                        className="h-1.5 flex-1 overflow-hidden rounded-full border"
                        style={{
                          backgroundColor: "var(--oc-gutter)",
                          borderColor: "var(--border)",
                        }}
                        aria-hidden="true"
                      >
                        <span
                          className="block h-full rounded-full"
                          style={{
                            width: `${latencyPct}%`,
                            backgroundColor: isActive ? "var(--highlight)" : node.accent,
                          }}
                        />
                      </div>
                      <span className="oc-mono min-w-[28px] text-right text-[11px] tabular-nums text-[var(--muted-foreground)]">
                        {latencyPct}%
                      </span>
                    </div>

                    <div
                      className="oc-mono mt-auto flex items-center gap-1.5 border-t pt-2 text-[11.5px] tabular-nums"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <span className="font-semibold text-[var(--foreground)]">
                        {node.latencyMs} ms
                      </span>
                      <span className="text-[var(--muted-foreground)]" aria-hidden="true">
                        ·
                      </span>
                      <span className="truncate text-[var(--muted-foreground)]">
                        {node.tokens} tok
                      </span>
                    </div>
                  </button>

                  {nextNode && node.hopLatencyMs && (
                    <div
                      className={`flex items-center justify-center gap-2 px-0.5 ${
                        idx === 1
                          ? "md:col-span-3 md:flex-row xl:col-span-1 xl:flex-col xl:gap-1.5"
                          : "md:flex-col md:gap-1.5"
                      }`}
                      aria-hidden="true"
                    >
                      <span
                        className={`h-px flex-1 ${
                          idx === 1 ? "block xl:hidden" : "block md:hidden"
                        }`}
                        style={{
                          backgroundColor: edgeIsHot
                            ? "var(--oc-emerald-border)"
                            : edgeIsPassed
                              ? "var(--oc-ice-border)"
                              : "var(--input)",
                        }}
                      />

                      {idx === 1 && (
                        <span className="oc-mono hidden items-center gap-1 text-[11px] text-[var(--muted-foreground)] md:inline-flex xl:hidden">
                          <span>{node.title}</span>
                          <ArrowRight className="h-2.5 w-2.5" weight="bold" />
                          <span>{nextNode.title}</span>
                        </span>
                      )}

                      <span
                        className="oc-mono inline-flex items-center justify-center rounded-[var(--radius-xs)] border px-1.5 py-0.5 text-[11px] font-medium tabular-nums"
                        style={
                          edgeIsHot
                            ? {
                                backgroundColor: "var(--oc-emerald-wash)",
                                borderColor: "var(--oc-emerald-border)",
                                color: "var(--oc-emerald-ink)",
                              }
                            : edgeIsPassed
                              ? {
                                  backgroundColor: "var(--oc-ice-wash)",
                                  borderColor: "var(--oc-ice-border)",
                                  color: "var(--oc-ice-strong)",
                                }
                              : {
                                  backgroundColor: "var(--surface)",
                                  borderColor: "var(--input)",
                                  color: "var(--muted-foreground)",
                                }
                        }
                      >
                        {node.hopLatencyMs}
                      </span>

                      <span
                        className={`items-center justify-center gap-0.5 ${
                          idx === 1 ? "hidden xl:inline-flex" : "hidden md:inline-flex"
                        }`}
                      >
                        <svg viewBox="0 0 32 8" className="h-2 w-8 shrink-0" focusable="false">
                          <line x1="0" y1="4" x2="32" y2="4" stroke="var(--input)" strokeWidth="1.4" />
                          <line
                            x1="0"
                            y1="4"
                            x2="32"
                            y2="4"
                            stroke={edgeIsHot ? "var(--highlight)" : "var(--accent)"}
                            strokeWidth={edgeIsHot ? "2.2" : "1.8"}
                            className="oc-trace-edge"
                          />
                        </svg>
                        <ArrowRight
                          className="h-3 w-3 shrink-0"
                          style={{
                            color: edgeIsHot
                              ? "var(--oc-emerald-ink)"
                              : "var(--oc-ice-strong)",
                          }}
                          weight="bold"
                        />
                      </span>

                      <span
                        className={`items-center justify-center ${
                          idx === 1 ? "inline-flex xl:hidden" : "inline-flex md:hidden"
                        }`}
                        style={{
                          color: edgeIsHot
                            ? "var(--oc-emerald-ink)"
                            : "var(--oc-ice-strong)",
                        }}
                      >
                        <ArrowDown className="h-3 w-3 shrink-0" weight="bold" />
                      </span>

                      <span
                        className={`h-px flex-1 ${
                          idx === 1 ? "block xl:hidden" : "block md:hidden"
                        }`}
                        style={{
                          backgroundColor: edgeIsHot
                            ? "var(--oc-emerald-border)"
                            : edgeIsPassed
                              ? "var(--oc-ice-border)"
                              : "var(--input)",
                        }}
                      />
                    </div>
                  )}
                </Fragment>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 xl:col-span-8">
          <div className="grid grid-cols-12 items-center border-b border-[var(--border)] bg-[var(--oc-gutter)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            <span className="col-span-6">Span Hierarchy</span>
            <span className="col-span-4 flex justify-between tabular-nums">
              <span>0 ms</span>
              <span>{Math.round(totalDurationMs / 2)} ms</span>
              <span>{totalDurationMs} ms</span>
            </span>
            <span className="col-span-2 text-right">Duration</span>
          </div>

          <div className="divide-y divide-[var(--border)]">
            {visibleSpans.map((span) => {
              const Icon = iconForKind(span.kind);
              const expandable = hasChildren(span.id);
              const collapsed = Boolean(collapsedIds[span.id]);
              const isSelected = selectedSpan?.id === span.id;
              const leftPct = (span.startMs / totalDurationMs) * 100;
              const widthPct = Math.max(4, (span.durationMs / totalDurationMs) * 100);
              const barColor =
                span.status === "failed"
                  ? "var(--destructive)"
                  : span.status === "running"
                    ? "var(--highlight)"
                    : KIND_BAR_COLOR[span.kind];

              return (
                <div
                  key={span.id}
                  onClick={() => {
                    setSelectedSpanId(span.id);
                    const matchingNode = nodes.find((n) => n.linkedSpanId === span.id);
                    if (matchingNode) setActiveNodeId(matchingNode.id);
                    onSelectSpan?.(span);
                  }}
                  className={`oc-row-interactive grid grid-cols-12 items-center gap-2 px-4 py-2.5 text-xs ${
                    isSelected
                      ? "bg-[var(--oc-surface-raised)]"
                      : "bg-[var(--surface)]"
                  }`}
                >
                  <div
                    className="col-span-6 flex min-w-0 items-center gap-1.5"
                    style={{ paddingLeft: `${span.depth * 14}px` }}
                  >
                    {expandable ? (
                      <button
                        type="button"
                        aria-label={collapsed ? `Expand ${span.name}` : `Collapse ${span.name}`}
                        aria-expanded={!collapsed}
                        onClick={(e) => {
                          e.stopPropagation();
                          setCollapsedIds((prev) => ({
                            ...prev,
                            [span.id]: !prev[span.id],
                          }));
                        }}
                        className="rounded-[2px] p-0.5 text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                      >
                        {collapsed ? (
                          <CaretRight className="h-3 w-3" weight="bold" aria-hidden="true" />
                        ) : (
                          <CaretDown className="h-3 w-3" weight="bold" aria-hidden="true" />
                        )}
                      </button>
                    ) : (
                      <span className="inline-block w-4 shrink-0" aria-hidden="true" />
                    )}

                    <Icon
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: barColor }}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span className="oc-mono truncate text-[12px] text-[var(--foreground)]">
                      {span.name}
                    </span>
                  </div>

                  <div className="col-span-4 relative h-4 rounded-[2px] bg-[var(--oc-gutter)]">
                    <div
                      className="oc-span-bar absolute top-1 bottom-1 rounded-[2px]"
                      style={{
                        left: `${leftPct.toFixed(1)}%`,
                        width: `${Math.min(100 - leftPct, widthPct).toFixed(1)}%`,
                        backgroundColor: barColor,
                      }}
                    />
                  </div>

                  <div className="oc-mono col-span-2 flex items-center justify-end gap-1.5 text-[11px] tabular-nums text-[var(--muted-foreground)]">
                    <span>{span.durationMs} ms</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="oc-drawer-slide flex flex-col justify-between border-t border-[var(--border)] bg-[var(--oc-gutter)] p-4 lg:col-span-5 lg:border-t-0 lg:border-l xl:col-span-4">
          {selectedSpan ? (
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className="oc-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                    Selected Span · {selectedSpan.id}
                  </span>
                  <h3 className="oc-mono truncate text-[13px] font-medium text-[var(--foreground)]">
                    {selectedSpan.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSpanId(null)}
                  aria-label="Clear selected span"
                  className="rounded-[var(--radius-xs)] p-1 text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                >
                  <X className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={selectedSpan.status} compact />
                <span className="oc-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] text-[var(--foreground)]">
                  +{selectedSpan.startMs} ms → {selectedSpan.durationMs} ms
                </span>
                {selectedSpan.tokens && (
                  <span className="oc-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] text-[var(--muted-foreground)]">
                    {selectedSpan.tokens}
                  </span>
                )}
              </div>

              <div>
                <span className="oc-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                  Structured Payload
                </span>
                <pre className="oc-mono mt-1.5 overflow-x-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--background)] p-2.5 text-[11px] leading-relaxed text-[var(--oc-ink-secondary)]">
                  {selectedSpan.payloadPreview}
                </pre>
              </div>
            </div>
          ) : (
            <p className="oc-mono text-xs text-[var(--muted-foreground)]">
              Select any span row to inspect its JSON payload and latency breakdown.
            </p>
          )}

          <div className="mt-4 border-t border-[var(--border)] pt-3">
            <div className="flex items-center justify-between gap-2">
              <span className="oc-mono inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                <TerminalWindow className="h-3.5 w-3.5 text-[var(--accent)]" weight="regular" aria-hidden="true" />
                <span>Live Event Log</span>
              </span>
              <button
                type="button"
                onClick={appendLiveEvent}
                className="oc-btn-outline px-2 py-0.5 text-[10px]"
              >
                <Plus className="h-3 w-3" weight="regular" aria-hidden="true" />
                <span>Append step</span>
              </button>
            </div>
            <div className="mt-2 max-h-[120px] space-y-1 overflow-y-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--background)] p-2">
              {streamLogs.map((line, index) => (
                <div
                  key={`${index}-${line}`}
                  className="oc-log-line oc-mono truncate text-[10px] text-[var(--muted-foreground)]"
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
