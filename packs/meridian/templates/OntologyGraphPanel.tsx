"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowsClockwise,
  Crosshair,
  Minus,
  Plus,
} from "@phosphor-icons/react";

export type OntologyCluster = "ingest" | "compute" | "logistics" | "alert";
export type OntologyNodeStatus = "Nominal" | "Elevated" | "Critical";

export interface OntologyNode {
  id: string;
  label: string;
  cluster: OntologyCluster;
  region: string;
  metrics: string;
  coordId?: string;
  tier?: 1 | 2 | 3;
  latencyMs?: number;
  throughput?: string;
  loadPct?: number;
  status?: OntologyNodeStatus;
  /** Optional legacy layout coordinates retained for backward compatibility. */
  x?: number;
  y?: number;
}

export interface OntologyEdge {
  from: string;
  to: string;
  weight?: string;
  state?: "nominal" | "failover" | "degraded";
}

export interface OntologyGraphPanelProps {
  indexCode?: string;
  title?: string;
  nodes?: OntologyNode[];
  edges?: OntologyEdge[];
  showCoordinates?: boolean;
  onSelectNode?: (node: OntologyNode) => void;
}

const DEFAULT_NODES: OntologyNode[] = [
  {
    id: "kestrel-edge-01",
    coordId: "NODE-0101",
    label: "kestrel-edge-01",
    cluster: "ingest",
    tier: 1,
    region: "us-east-01",
    latencyMs: 4.1,
    throughput: "842K/s",
    loadPct: 62,
    status: "Nominal",
    metrics: "842K/s · 4.1 ms",
  },
  {
    id: "kestrel-edge-04",
    coordId: "NODE-0104",
    label: "kestrel-edge-04",
    cluster: "ingest",
    tier: 1,
    region: "eu-central-02",
    latencyMs: 5.8,
    throughput: "580K/s",
    loadPct: 48,
    status: "Nominal",
    metrics: "580K/s · 5.8 ms",
  },
  {
    id: "vesper-olap-09",
    coordId: "NODE-0209",
    label: "vesper-olap-09",
    cluster: "compute",
    tier: 2,
    region: "us-east-01",
    latencyMs: 14.2,
    throughput: "4.8M rows/s",
    loadPct: 76,
    status: "Elevated",
    metrics: "4.8M rows/s · 14.2 ms",
  },
  {
    id: "arbor-relay-02",
    coordId: "NODE-0302",
    label: "arbor-relay-02",
    cluster: "alert",
    tier: 2,
    region: "eu-central-02",
    latencyMs: 412.4,
    throughput: "420 MB/s",
    loadPct: 94,
    status: "Critical",
    metrics: "SEV-1 · lag 412.4 ms",
  },
  {
    id: "northstar-hub-01",
    coordId: "NODE-0401",
    label: "northstar-hub-01",
    cluster: "logistics",
    tier: 3,
    region: "ap-south-01",
    latencyMs: 11.4,
    throughput: "680 MB/s",
    loadPct: 54,
    status: "Nominal",
    metrics: "680 MB/s · 99.994% SLA",
  },
  {
    id: "helios-fleet-12",
    coordId: "NODE-0412",
    label: "helios-fleet-12",
    cluster: "logistics",
    tier: 3,
    region: "eu-central-02",
    latencyMs: 92.1,
    throughput: "142 routes",
    loadPct: 71,
    status: "Elevated",
    metrics: "142 routes · 92.1 ms",
  },
  {
    id: "cinder-vault-03",
    coordId: "NODE-0418",
    label: "cinder-vault-03",
    cluster: "compute",
    tier: 3,
    region: "ap-south-01",
    latencyMs: 8.6,
    throughput: "12.4 TB hot",
    loadPct: 42,
    status: "Nominal",
    metrics: "12.4 TB hot · 8.6 ms",
  },
];

const DEFAULT_EDGES: OntologyEdge[] = [
  { from: "kestrel-edge-01", to: "vesper-olap-09", weight: "1.1 GB/s", state: "nominal" },
  { from: "kestrel-edge-01", to: "arbor-relay-02", weight: "420 MB/s", state: "nominal" },
  { from: "kestrel-edge-04", to: "arbor-relay-02", weight: "510 MB/s", state: "degraded" },
  { from: "kestrel-edge-04", to: "vesper-olap-09", weight: "290 MB/s", state: "failover" },
  { from: "vesper-olap-09", to: "northstar-hub-01", weight: "680 MB/s", state: "nominal" },
  { from: "arbor-relay-02", to: "northstar-hub-01", weight: "failover", state: "failover" },
  { from: "arbor-relay-02", to: "helios-fleet-12", weight: "degraded", state: "degraded" },
  { from: "northstar-hub-01", to: "cinder-vault-03", weight: "520 MB/s", state: "nominal" },
  { from: "helios-fleet-12", to: "cinder-vault-03", weight: "310 MB/s", state: "nominal" },
];

const TIER_DEFINITIONS: readonly {
  tier: 1 | 2 | 3;
  index: string;
  label: string;
}[] = [
  { tier: 1, index: "01", label: "INGEST PIPELINES" },
  { tier: 2, index: "02", label: "OLAP & RELAY CORE" },
  { tier: 3, index: "03", label: "REGIONAL FLEETS" },
];

const CLUSTER_COLORS: Record<OntologyCluster, string> = {
  ingest: "var(--chart-2)",
  compute: "var(--chart-1)",
  logistics: "var(--chart-3)",
  alert: "var(--chart-5)",
};

type GutterTone = "idle" | "upstream" | "downstream" | "critical";

function inferTier(node: OntologyNode): 1 | 2 | 3 {
  if (node.tier) return node.tier;
  if (node.cluster === "ingest") return 1;
  if (node.cluster === "logistics") return 3;
  return 2;
}

function inferStatus(node: OntologyNode): OntologyNodeStatus {
  if (node.status) return node.status;
  if (node.cluster === "alert") return "Critical";
  if ((node.latencyMs ?? 0) > 60) return "Elevated";
  return "Nominal";
}

function getPortOffsets(count: number): number[] {
  if (count <= 1) return [50];
  if (count === 2) return [26, 74];
  if (count === 3) return [18, 50, 82];
  return Array.from({ length: count }, (_, idx) =>
    Math.round(14 + (idx / Math.max(1, count - 1)) * 72),
  );
}

function getLedColor(status: OntologyNodeStatus): string {
  if (status === "Critical") return "var(--destructive)";
  if (status === "Elevated") return "var(--primary)";
  return "var(--success)";
}

/**
 * DOM-first Meridian tactical node-card topology stage with 3 horizontal tier
 * columns, dedicated Manhattan gutter connectors (zero lines crossing text),
 * upstream/downstream blast-radius highlighting, cluster/isolation filters,
 * density zoom controls, Arrow-key focus cycling, offscreen animation pause,
 * and 100% CSS custom property Light/Dark parity.
 */
export function OntologyGraphPanel({
  indexCode = "/0.2",
  title = "Supply-Chain & Service Ontology",
  nodes = DEFAULT_NODES,
  edges = DEFAULT_EDGES,
  showCoordinates = true,
  onSelectNode,
}: OntologyGraphPanelProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Map<string, HTMLButtonElement | null>>(new Map());

  const defaultSelectedId =
    nodes.find((n) => inferStatus(n) === "Critical")?.id ?? nodes[0]?.id ?? null;

  const [zoom, setZoom] = useState(1);
  const [clusterFilter, setClusterFilter] = useState<"all" | OntologyCluster>("all");
  const [isolateSubgraph, setIsolateSubgraph] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(defaultSelectedId);
  const [offscreen, setOffscreen] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setOffscreen(!entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const nodeMap = useMemo(
    () => new Map(nodes.map((node) => [node.id, node])),
    [nodes],
  );

  const activeNode =
    (selectedId ? nodeMap.get(selectedId) : undefined) ?? nodes[0] ?? null;

  const upstreamEdgeBySource = useMemo(() => {
    const map = new Map<string, OntologyEdge>();
    if (!activeNode) return map;
    edges.forEach((edge) => {
      if (edge.to === activeNode.id) map.set(edge.from, edge);
    });
    return map;
  }, [edges, activeNode]);

  const downstreamEdgeByTarget = useMemo(() => {
    const map = new Map<string, OntologyEdge>();
    if (!activeNode) return map;
    edges.forEach((edge) => {
      if (edge.from === activeNode.id) map.set(edge.to, edge);
    });
    return map;
  }, [edges, activeNode]);

  const visibleNodeIdSet = useMemo(() => {
    const connected = new Set<string>();
    if (activeNode) {
      connected.add(activeNode.id);
      upstreamEdgeBySource.forEach((_, srcId) => connected.add(srcId));
      downstreamEdgeByTarget.forEach((_, targetId) => connected.add(targetId));
    }

    return new Set(
      nodes
        .filter((node) => {
          if (isolateSubgraph) return connected.has(node.id);
          if (clusterFilter !== "all" && node.cluster !== clusterFilter) {
            return false;
          }
          return true;
        })
        .map((n) => n.id),
    );
  }, [
    nodes,
    activeNode,
    upstreamEdgeBySource,
    downstreamEdgeByTarget,
    isolateSubgraph,
    clusterFilter,
  ]);

  const tierMap = useMemo(() => {
    const grouped: Record<1 | 2 | 3, OntologyNode[]> = { 1: [], 2: [], 3: [] };
    nodes.forEach((node) => {
      grouped[inferTier(node)].push(node);
    });
    return grouped;
  }, [nodes]);

  const orderedVisibleNodes = useMemo(() => {
    const ordered = [...tierMap[1], ...tierMap[2], ...tierMap[3]];
    const visible = ordered.filter((n) => visibleNodeIdSet.has(n.id));
    return visible.length > 0 ? visible : ordered;
  }, [tierMap, visibleNodeIdSet]);

  if (nodes.length === 0 || !activeNode) {
    return (
      <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-8 text-center font-mono text-xs text-[var(--muted-foreground)]">
        No ontology nodes indexed for this cluster. Bind an ingestion stream to map dependencies.
      </div>
    );
  }

  const selectNode = (node: OntologyNode) => {
    setSelectedId(node.id);
    onSelectNode?.(node);
  };

  const handleNodeKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    nodeId: string,
  ) => {
    const idx = orderedVisibleNodes.findIndex((n) => n.id === nodeId);
    if (idx === -1) return;

    let next: OntologyNode | undefined;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      next = orderedVisibleNodes[(idx + 1) % orderedVisibleNodes.length];
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      next =
        orderedVisibleNodes[
          (idx - 1 + orderedVisibleNodes.length) % orderedVisibleNodes.length
        ];
    } else if (e.key === "Home") {
      e.preventDefault();
      next = orderedVisibleNodes[0];
    } else if (e.key === "End") {
      e.preventDefault();
      next = orderedVisibleNodes[orderedVisibleNodes.length - 1];
    }

    if (next) {
      selectNode(next);
      buttonRefs.current.get(next.id)?.focus();
    }
  };

  const zoomMode =
    zoom < 0.95 ? "compact" : zoom > 1.05 ? "expanded" : "standard";

  const activeStatus = inferStatus(activeNode);
  const downstreamCount = downstreamEdgeByTarget.size;
  const upstreamCount = upstreamEdgeBySource.size;
  const hasDegradedBlast = Array.from(downstreamEdgeByTarget.values()).some(
    (edge) => edge.state === "degraded",
  );

  const renderGutter = (
    leftTier: 1 | 2,
    rightTier: 2 | 3,
    mobileLabel: string,
  ) => {
    const leftNodes = tierMap[leftTier];
    const rightNodes = tierMap[rightTier];
    const leftIdxMap = new Map(leftNodes.map((n, i) => [n.id, i]));
    const rightIdxMap = new Map(rightNodes.map((n, i) => [n.id, i]));
    const leftPorts = getPortOffsets(leftNodes.length);
    const rightPorts = getPortOffsets(rightNodes.length);

    const crossEdges = edges
      .filter((edge) => leftIdxMap.has(edge.from) && rightIdxMap.has(edge.to))
      .map((edge) => {
        const bothVisible =
          visibleNodeIdSet.has(edge.from) && visibleNodeIdSet.has(edge.to);
        const isUpstream = edge.to === activeNode.id && bothVisible;
        const isDownstream = edge.from === activeNode.id && bothVisible;
        const isActive = isUpstream || isDownstream;
        const tone: GutterTone = isUpstream
          ? "upstream"
          : isDownstream
            ? edge.state === "degraded"
              ? "critical"
              : "downstream"
            : "idle";
        const y1 = leftPorts[leftIdxMap.get(edge.from) ?? 0] ?? 50;
        const y2 = rightPorts[rightIdxMap.get(edge.to) ?? 0] ?? 50;
        return { edge, bothVisible, isActive, tone, y1, y2 };
      });

    const activeEdges = crossEdges.filter((item) => item.isActive);
    const gutterTone: GutterTone = activeEdges.some(
      (item) => item.tone === "critical",
    )
      ? "critical"
      : activeEdges.some((item) => item.tone === "downstream")
        ? "downstream"
        : activeEdges.some((item) => item.tone === "upstream")
          ? "upstream"
          : "idle";

    const strokeForTone = (tone: GutterTone) => {
      if (tone === "upstream") return "var(--highlight)";
      if (tone === "critical") return "var(--destructive)";
      if (tone === "downstream") return "var(--primary)";
      return "var(--mr-border-strong)";
    };

    const gutterColor =
      gutterTone === "upstream"
        ? "var(--highlight)"
        : gutterTone === "critical"
          ? "var(--destructive)"
          : gutterTone === "downstream"
            ? "var(--primary)"
            : "var(--muted-foreground)";

    const gutterBorder =
      gutterTone === "upstream"
        ? "var(--mr-ice-border)"
        : gutterTone === "critical"
          ? "var(--mr-crimson-border)"
          : gutterTone === "downstream"
            ? "var(--mr-amber-border)"
            : "var(--border)";

    return (
      <div className="flex min-w-0 flex-col" aria-hidden="true">
        <div
          className="mb-2 hidden items-center justify-center border-b border-[var(--border)] pb-2 font-mono text-[11px] font-semibold tabular-nums md:flex"
          style={{ color: gutterColor }}
        >
          {activeEdges.length > 0 ? `${activeEdges.length}→` : "→"}
        </div>

        <div className="relative hidden min-h-[120px] flex-1 items-center justify-center md:flex">
          <svg
            viewBox="0 0 32 100"
            preserveAspectRatio="none"
            className="absolute inset-0 block h-full w-full"
          >
            {crossEdges
              .filter((item) => !item.isActive)
              .map((item) => (
                <path
                  key={`${item.edge.from}-${item.edge.to}`}
                  d={`M 0 ${item.y1} L 16 ${item.y1} L 16 ${item.y2} L 32 ${item.y2}`}
                  fill="none"
                  stroke="var(--mr-border-strong)"
                  strokeWidth="1.2"
                  strokeLinecap="square"
                  vectorEffect="non-scaling-stroke"
                  opacity={item.bothVisible ? 0.5 : 0.16}
                />
              ))}
            {activeEdges.map((item) => (
              <path
                key={`${item.edge.from}-${item.edge.to}`}
                d={`M 0 ${item.y1} L 16 ${item.y1} L 16 ${item.y2} L 32 ${item.y2}`}
                fill="none"
                stroke={strokeForTone(item.tone)}
                strokeWidth="2"
                strokeDasharray="6 4"
                strokeLinecap="square"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <span
            className="relative z-10 inline-flex h-[18px] w-[18px] items-center justify-center rounded-[var(--radius)] border bg-[var(--surface)]"
            style={{ borderColor: gutterBorder, color: gutterColor }}
          >
            <ArrowRight size={11} weight="bold" aria-hidden="true" />
          </span>
        </div>

        <div className="relative flex items-center justify-center py-1.5 md:hidden">
          <span
            className="absolute inset-x-0 top-1/2 h-px"
            style={{ backgroundColor: gutterBorder }}
          />
          <span
            className="relative z-10 inline-flex items-center gap-1.5 rounded-[var(--radius)] border bg-[var(--app-bg)] px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em]"
            style={{ borderColor: gutterBorder, color: gutterColor }}
          >
            <ArrowDown size={11} weight="bold" aria-hidden="true" />
            <span>
              {activeEdges.length > 0
                ? `${mobileLabel} · ${activeEdges.length} ACTIVE`
                : mobileLabel}
            </span>
          </span>
        </div>
      </div>
    );
  };

  return (
    <section
      ref={stageRef}
      data-offscreen={offscreen ? "true" : "false"}
      aria-label={title}
      className="mr-corner-ticks rounded-[var(--radius)] border border-[var(--mr-border-strong)] bg-[var(--surface)] p-4"
    >
      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="mr-eyebrow">
            {indexCode} {title}
          </div>
          <p className="mt-1 font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
            {visibleNodeIdSet.size} OF {nodes.length} NODES · {edges.length} LINKS · ARROW KEYS CYCLE NODES
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-pressed={isolateSubgraph}
            onClick={() => setIsolateSubgraph((v) => !v)}
            className="inline-flex h-7 items-center gap-1.5 rounded-[var(--radius-btn)] border px-2 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors"
            style={{
              borderColor: isolateSubgraph ? "var(--mr-ice-border)" : "var(--border)",
              backgroundColor: isolateSubgraph ? "var(--mr-ice-wash)" : "var(--app-bg)",
              color: isolateSubgraph ? "var(--highlight)" : "var(--muted-foreground)",
            }}
          >
            <Crosshair className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isolateSubgraph ? "Isolated" : "Isolate"}</span>
          </button>
          <button
            type="button"
            aria-label="Zoom out topology"
            onClick={() =>
              setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))
            }
            className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--app-bg)] text-[var(--foreground)] hover:border-[var(--mr-border-strong)]"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Reset topology zoom"
            onClick={() => setZoom(1)}
            className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--app-bg)] text-[var(--foreground)] hover:border-[var(--mr-border-strong)]"
          >
            <ArrowsClockwise className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Zoom in topology"
            onClick={() =>
              setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))
            }
            className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--app-bg)] text-[var(--foreground)] hover:border-[var(--mr-border-strong)]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Cluster Filter Bar */}
      <div
        role="group"
        aria-label="Filter ontology nodes by cluster"
        className="mb-3 flex flex-wrap items-center gap-1.5"
      >
        {(["all", "ingest", "compute", "logistics", "alert"] as const).map(
          (cluster) => {
            const active = !isolateSubgraph && clusterFilter === cluster;
            return (
              <button
                key={cluster}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setIsolateSubgraph(false);
                  setClusterFilter(cluster);
                }}
                className="inline-flex h-7 items-center gap-1.5 rounded-[var(--radius-btn)] border px-2 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors"
                style={{
                  borderColor: active ? "var(--primary)" : "var(--border)",
                  backgroundColor: active ? "var(--primary)" : "var(--app-bg)",
                  color: active
                    ? "var(--primary-foreground)"
                    : "var(--muted-foreground)",
                }}
              >
                {cluster !== "all" && (
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor: active
                        ? "var(--primary-foreground)"
                        : CLUSTER_COLORS[cluster],
                    }}
                  />
                )}
                <span>{cluster === "all" ? "All" : cluster}</span>
              </button>
            );
          },
        )}
      </div>

      {/* 3-Tier DOM Node-Card Topology Stage */}
      <div className="mr-scan-stage mr-telemetry-grid rounded-[var(--radius)] border border-[var(--border)] bg-[var(--app-bg)] p-3">
        <div
          className={
            zoomMode === "expanded" ? "overflow-x-auto pb-1" : "overflow-x-hidden"
          }
        >
          <div
            className="grid grid-cols-1 gap-1.5 md:grid-cols-[minmax(0,1fr)_28px_minmax(0,1fr)_28px_minmax(0,1fr)] md:gap-0"
            style={
              zoomMode === "expanded"
                ? ({
                    minWidth: `max(100%, ${Math.round(640 * zoom)}px)`,
                  } as CSSProperties)
                : undefined
            }
          >
            {TIER_DEFINITIONS.map((tierDef, tierIndex) => {
              const tierNodes = tierMap[tierDef.tier];
              const visibleInTier = tierNodes.filter((n) =>
                visibleNodeIdSet.has(n.id),
              ).length;

              return (
                <div key={tierDef.tier} className="contents">
                  <div className="flex min-w-0 flex-col">
                    <div className="mb-2 flex items-center gap-1.5 border-b border-[var(--border)] pb-2 font-mono text-[11px] uppercase tracking-[0.07em]">
                      <span className="font-semibold text-[var(--primary)]">
                        {tierDef.index}
                      </span>
                      <span className="truncate font-medium text-[var(--foreground)]">
                        {tierDef.label}
                      </span>
                      <span className="ml-auto shrink-0 text-[var(--muted-foreground)] tabular-nums">
                        {visibleInTier}/{tierNodes.length}
                      </span>
                    </div>

                    <div
                      className={`flex flex-1 flex-col ${
                        zoomMode === "compact" ? "gap-1.5" : "gap-2"
                      }`}
                    >
                      {tierNodes.map((node) => {
                        const isVisible = visibleNodeIdSet.has(node.id);
                        const isSelected = activeNode.id === node.id;
                        const upstreamEdge = upstreamEdgeBySource.get(node.id);
                        const downstreamEdge = downstreamEdgeByTarget.get(node.id);
                        const isUpstream = Boolean(upstreamEdge) && isVisible;
                        const isDownstream = Boolean(downstreamEdge) && isVisible;
                        const status = inferStatus(node);
                        const isDownstreamCritical =
                          isDownstream &&
                          (downstreamEdge?.state === "degraded" ||
                            status === "Critical");
                        const isUnrelated =
                          isVisible && !isSelected && !isUpstream && !isDownstream;

                        const accentBorder = isSelected
                          ? status === "Critical"
                            ? "var(--destructive)"
                            : "var(--primary)"
                          : isUpstream
                            ? "var(--highlight)"
                            : isDownstreamCritical
                              ? "var(--destructive)"
                              : isDownstream
                                ? "var(--primary)"
                                : "var(--mr-border-strong)";

                        const outerBorder = isSelected
                          ? status === "Critical"
                            ? "var(--mr-crimson-border)"
                            : "var(--mr-amber-border)"
                          : isUpstream
                            ? "var(--mr-ice-border)"
                            : isDownstreamCritical
                              ? "var(--mr-crimson-border)"
                              : isDownstream
                                ? "var(--mr-amber-border)"
                                : "var(--border)";

                        const loadPct =
                          node.loadPct ??
                          (status === "Critical"
                            ? 92
                            : status === "Elevated"
                              ? 72
                              : 52);

                        const barColor =
                          status === "Critical"
                            ? "var(--destructive)"
                            : status === "Elevated"
                              ? "var(--primary)"
                              : CLUSTER_COLORS[node.cluster];

                        const badge = isSelected
                          ? {
                              text:
                                status === "Critical"
                                  ? "SEV-1 · ACTIVE FOCUS"
                                  : `FOCUS · ${upstreamCount}↑ ${downstreamCount}↓`,
                              color:
                                status === "Critical"
                                  ? "var(--destructive)"
                                  : "var(--primary)",
                              bg:
                                status === "Critical"
                                  ? "var(--mr-crimson-wash)"
                                  : "var(--mr-amber-wash)",
                              border:
                                status === "Critical"
                                  ? "var(--mr-crimson-border)"
                                  : "var(--mr-amber-border)",
                            }
                          : isUpstream && upstreamEdge
                            ? {
                                text: `UPSTREAM · ${upstreamEdge.weight ?? "linked"}`,
                                color: "var(--highlight)",
                                bg: "var(--mr-ice-wash)",
                                border: "var(--mr-ice-border)",
                              }
                            : isDownstream && downstreamEdge
                              ? {
                                  text: `DOWNSTREAM · ${downstreamEdge.weight ?? "linked"}`,
                                  color: isDownstreamCritical
                                    ? "var(--destructive)"
                                    : "var(--primary)",
                                  bg: isDownstreamCritical
                                    ? "var(--mr-crimson-wash)"
                                    : "var(--mr-amber-wash)",
                                  border: isDownstreamCritical
                                    ? "var(--mr-crimson-border)"
                                    : "var(--mr-amber-border)",
                                }
                              : null;

                        return (
                          <button
                            key={node.id}
                            ref={(el) => {
                              buttonRefs.current.set(node.id, el);
                            }}
                            type="button"
                            tabIndex={isVisible ? 0 : -1}
                            aria-pressed={isSelected}
                            aria-label={`${node.label}, ${node.cluster} in ${node.region}, ${node.metrics}${badge ? `, ${badge.text}` : ""}`}
                            onClick={() => selectNode(node)}
                            onKeyDown={(e) => handleNodeKeyDown(e, node.id)}
                            className={`flex w-full min-w-0 flex-col rounded-[var(--radius)] border text-left transition-colors ${
                              zoomMode === "compact"
                                ? "gap-1 px-2 py-1.5"
                                : zoomMode === "expanded"
                                  ? "gap-2 px-3 py-3"
                                  : "gap-1.5 px-2.5 py-2"
                            } ${
                              !isVisible
                                ? "border-dashed opacity-20 hover:opacity-60"
                                : isUnrelated
                                  ? "opacity-45 hover:opacity-95"
                                  : "opacity-100"
                            }`}
                            style={{
                              backgroundColor: isSelected
                                ? "var(--surface-elevated)"
                                : "var(--surface)",
                              borderColor: outerBorder,
                              borderLeftWidth:
                                isSelected || isUpstream || isDownstream
                                  ? "3px"
                                  : "2px",
                              borderLeftColor: accentBorder,
                            }}
                          >
                            <div className="flex min-w-0 items-center justify-between gap-2 font-mono text-[11px] leading-tight">
                              <span className="inline-flex min-w-0 items-center gap-1.5 font-semibold uppercase tracking-[0.06em]">
                                <span
                                  aria-hidden="true"
                                  className={`h-[7px] w-[7px] shrink-0 rounded-full ${
                                    isSelected || status === "Critical"
                                      ? "mr-beacon-blink"
                                      : ""
                                  }`}
                                  style={{ backgroundColor: getLedColor(status) }}
                                />
                                <span
                                  style={{ color: CLUSTER_COLORS[node.cluster] }}
                                >
                                  {node.cluster}
                                </span>
                              </span>
                              {showCoordinates && node.coordId && (
                                <span className="shrink-0 text-[var(--muted-foreground)] tabular-nums">
                                  {node.coordId}
                                </span>
                              )}
                            </div>

                            <div
                              className={`truncate font-sans font-semibold tracking-[-0.012em] text-[var(--foreground)] ${
                                zoomMode === "expanded"
                                  ? "text-[14px]"
                                  : "text-[13px]"
                              }`}
                            >
                              {node.label}
                            </div>

                            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 font-mono text-[11px] tabular-nums">
                              <span
                                className="font-semibold"
                                style={{
                                  color:
                                    status === "Critical"
                                      ? "var(--destructive)"
                                      : status === "Elevated"
                                        ? "var(--primary)"
                                        : "var(--success)",
                                }}
                              >
                                {node.latencyMs !== undefined
                                  ? `${node.latencyMs.toFixed(1)} ms`
                                  : node.metrics}
                              </span>
                              {node.throughput && (
                                <span className="text-[var(--muted-foreground)]">
                                  {node.throughput}
                                </span>
                              )}
                            </div>

                            <div
                              aria-hidden="true"
                              className="h-[3px] w-full overflow-hidden rounded-[1px] bg-[var(--muted)]"
                            >
                              <span
                                className="block h-full rounded-[1px]"
                                style={{
                                  width: `${loadPct}%`,
                                  backgroundColor: barColor,
                                }}
                              />
                            </div>

                            {zoomMode === "expanded" && (
                              <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] pt-1 font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
                                <span>{node.region}</span>
                                <span>{node.metrics}</span>
                              </div>
                            )}

                            {badge && (
                              <div
                                className="mt-0.5 inline-flex w-fit max-w-full items-center gap-1.5 rounded-[var(--radius)] border px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.03em] tabular-nums"
                                style={{
                                  color: badge.color,
                                  backgroundColor: badge.bg,
                                  borderColor: badge.border,
                                }}
                              >
                                <span
                                  aria-hidden="true"
                                  className="h-[5px] w-[5px] shrink-0 rounded-[1px]"
                                  style={{ backgroundColor: badge.color }}
                                />
                                <span className="truncate">{badge.text}</span>
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {tierIndex === 0 && renderGutter(1, 2, "INGEST → CORE")}
                  {tierIndex === 1 && renderGutter(2, 3, "CORE → FLEETS")}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dense Tactical Telemetry Footer Strip */}
      <div className="mt-3 grid grid-cols-1 overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--app-bg)] sm:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,0.8fr))]">
        <div className="flex min-w-0 flex-col justify-center gap-0.5 border-b border-[var(--border)] px-3 py-2 sm:border-r sm:border-b-0">
          <div className="flex items-center gap-1.5 font-mono text-[12.5px] font-semibold">
            <span
              aria-hidden="true"
              className="h-[7px] w-[7px] shrink-0 rounded-full"
              style={{ backgroundColor: getLedColor(activeStatus) }}
            />
            <span className="truncate text-[var(--primary)]">
              {activeNode.label}
            </span>
          </div>
          <div className="truncate font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
            {showCoordinates && activeNode.coordId
              ? `${activeNode.coordId} · ${activeNode.region}`
              : activeNode.region}
          </div>
        </div>

        <div className="flex flex-col justify-center gap-0.5 border-b border-[var(--border)] px-3 py-2 sm:border-r sm:border-b-0">
          <span className="font-mono text-[11px] uppercase tracking-[0.07em] text-[var(--muted-foreground)]">
            P99
          </span>
          <span
            className="font-mono text-xs font-semibold tabular-nums"
            style={{
              color:
                activeStatus === "Critical"
                  ? "var(--destructive)"
                  : activeStatus === "Elevated"
                    ? "var(--primary)"
                    : "var(--success)",
            }}
          >
            {activeNode.latencyMs !== undefined
              ? `${activeNode.latencyMs.toFixed(1)} ms`
              : activeNode.metrics}
          </span>
        </div>

        <div className="flex flex-col justify-center gap-0.5 border-b border-[var(--border)] px-3 py-2 sm:border-r sm:border-b-0">
          <span className="font-mono text-[11px] uppercase tracking-[0.07em] text-[var(--muted-foreground)]">
            THROUGHPUT
          </span>
          <span className="truncate font-mono text-xs font-semibold text-[var(--foreground)] tabular-nums">
            {activeNode.throughput ?? activeNode.metrics}
          </span>
        </div>

        <div className="flex flex-col justify-center gap-0.5 px-3 py-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.07em] text-[var(--muted-foreground)]">
            BLAST RADIUS
          </span>
          <span
            className="font-mono text-xs font-semibold tabular-nums"
            style={{
              color: hasDegradedBlast
                ? "var(--destructive)"
                : downstreamCount > 0
                  ? "var(--primary)"
                  : "var(--success)",
            }}
          >
            {downstreamCount} {downstreamCount === 1 ? "NODE" : "NODES"} ·{" "}
            <span style={{ color: "var(--highlight)" }}>{upstreamCount}↑</span>
          </span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
        <div className="flex flex-wrap items-center gap-4">
          <span style={{ color: "var(--highlight)" }}>
            — UPSTREAM ({upstreamCount})
          </span>
          <span style={{ color: "var(--primary)" }}>
            — DOWNSTREAM ({downstreamCount})
          </span>
        </div>
        <span className="tabular-nums">Zoom {Math.round(zoom * 100)}%</span>
      </div>

      <table className="sr-only">
        <caption>{title}</caption>
        <thead>
          <tr>
            <th>Node</th>
            <th>Coordinate ID</th>
            <th>Cluster</th>
            <th>Region</th>
            <th>Metrics</th>
          </tr>
        </thead>
        <tbody>
          {nodes.map((node) => (
            <tr key={node.id}>
              <td>{node.label}</td>
              <td>{node.coordId ?? "—"}</td>
              <td>{node.cluster}</td>
              <td>{node.region}</td>
              <td>{node.metrics}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
