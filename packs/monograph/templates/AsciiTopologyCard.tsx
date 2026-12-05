"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowsClockwise,
  CheckCircle,
  Database,
  HardDrives,
  Lightning,
  Warning,
} from "@phosphor-icons/react";

export interface TopologyNode {
  id: string;
  role: "router" | "primary" | "replica";
  label: string;
  region: string;
  qps: number;
  lagMs: number;
  bufferHitPct: number;
  connections: number;
  status: "online" | "promoting" | "draining";
}

export interface AsciiTopologyCardProps {
  clusterName?: string;
  showAsciiBorders?: boolean;
  initialNodes?: TopologyNode[];
  onFailover?: (newPrimaryId: string) => void;
}

const DEFAULT_NODES: TopologyNode[] = [
  {
    id: "router-edge",
    role: "router",
    label: "QUERY-ROUTER",
    region: "global-anycast",
    qps: 48240,
    lagMs: 0.2,
    bufferHitPct: 99.94,
    connections: 1840,
    status: "online",
  },
  {
    id: "node-primary-a",
    role: "primary",
    label: "PRIMARY-01",
    region: "us-east-1a",
    qps: 16420,
    lagMs: 0.0,
    bufferHitPct: 99.82,
    connections: 612,
    status: "online",
  },
  {
    id: "node-replica-b",
    role: "replica",
    label: "REPLICA-01",
    region: "us-east-1b",
    qps: 18910,
    lagMs: 0.6,
    bufferHitPct: 99.76,
    connections: 694,
    status: "online",
  },
  {
    id: "node-replica-c",
    role: "replica",
    label: "REPLICA-02",
    region: "eu-central-1a",
    qps: 12910,
    lagMs: 1.4,
    bufferHitPct: 99.61,
    connections: 534,
    status: "online",
  },
];

/**
 * Monograph interactive ASCII primary/replica cluster topology workbench.
 * Renders crisp Unicode box-drawing routing diagrams, interactive node selection,
 * live failover promotion, tabular metrics, and offscreen animation pause.
 */
export function AsciiTopologyCard({
  clusterName = "northstar-prod-us",
  showAsciiBorders = true,
  initialNodes = DEFAULT_NODES,
  onFailover,
}: AsciiTopologyCardProps) {
  const [nodes, setNodes] = useState<TopologyNode[]>(initialNodes);
  const [selectedId, setSelectedId] = useState<string>(initialNodes[1]?.id ?? initialNodes[0].id);
  const [failoverCount, setFailoverCount] = useState(0);
  const [offscreen, setOffscreen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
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

  const selected = nodes.find((n) => n.id === selectedId) ?? nodes[0];
  const primary = nodes.find((n) => n.role === "primary") ?? nodes[1];
  const replicas = nodes.filter((n) => n.role === "replica");
  const router = nodes.find((n) => n.role === "router") ?? nodes[0];

  function handleSimulateFailover() {
    const nextReplica = replicas[0];
    if (!nextReplica) return;
    setNodes((prev) =>
      prev.map((node) => {
        if (node.id === nextReplica.id) {
          return {
            ...node,
            role: "primary",
            label: "PRIMARY-01",
            lagMs: 0.0,
            status: "online",
          };
        }
        if (node.role === "primary") {
          return {
            ...node,
            role: "replica",
            label: "REPLICA-01",
            lagMs: 0.5,
            status: "online",
          };
        }
        return node;
      }),
    );
    setSelectedId(nextReplica.id);
    setFailoverCount((c) => c + 1);
    onFailover?.(nextReplica.id);
  }

  const asciiLines = [
    `╔══════════════════════════════════════════════════════════╗`,
    `║  [${router.label}]  ${router.region.padEnd(16)}  ${router.qps.toLocaleString("en-US").padStart(7)} QPS  ║`,
    `╚════════════════════════════╤═════════════════════════════╝`,
    `              writes ────────┼──────── reads (pooled)`,
    `                             │`,
    `      ┌──────────────────────┴──────────────────────┐`,
    `      ▼                                             ▼`,
    `╔═══════════════════════╗             ┌─────────────────────────┐`,
    `║ * ${(primary?.label ?? "PRIMARY").padEnd(11)} [RW] ║──wal-sync──▶│   ${(replicas[0]?.label ?? "REPLICA-1").padEnd(11)} [RO]   │`,
    `║   ${(primary?.region ?? "").padEnd(18)} ║             │   ${(replicas[0]?.region ?? "").padEnd(18)}   │`,
    `╚═══════════════════════╝             └────────────┬────────────┘`,
    `                                                   │ async 1.4ms`,
    `                                                   ▼`,
    `                                      ┌─────────────────────────┐`,
    `                                      │   ${(replicas[1]?.label ?? "REPLICA-2").padEnd(11)} [RO]   │`,
    `                                      │   ${(replicas[1]?.region ?? "").padEnd(18)}   │`,
    `                                      └─────────────────────────┘`,
  ];

  return (
    <section
      ref={cardRef}
      data-offscreen={offscreen ? "true" : "false"}
      aria-label={`Cluster topology for ${clusterName}`}
      className={`mg-mono rounded-none bg-[var(--card)] text-[var(--card-foreground)] ${
        showAsciiBorders ? "mg-box" : "border border-[var(--border)]"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--mg-rule)] bg-[var(--surface)] px-4 py-2.5">
        <div className="flex items-center gap-2 text-[12px] font-bold">
          <Database size={14} weight="bold" className="text-[var(--primary)]" aria-hidden="true" />
          <span>TOPOLOGY :: {clusterName}</span>
          <span className="mg-cursor-blink inline-block h-3 w-1.5 bg-[var(--primary)]" aria-hidden="true" />
        </div>

        <button
          type="button"
          onClick={handleSimulateFailover}
          className="mg-btn-primary px-2.5 py-1 text-[11px]"
        >
          <ArrowsClockwise size={12} weight="bold" aria-hidden="true" />
          <span>Simulate Failover</span>
        </button>
      </div>

      <div className="border-b border-[var(--border)] bg-[var(--mg-panel-inset)] px-4 py-3 overflow-x-auto">
        <pre
          key={failoverCount}
          aria-hidden="true"
          className="m-0 text-[12px] leading-[1.28] text-[var(--foreground)]"
        >
          {asciiLines.map((line, idx) => (
            <span
              key={`${failoverCount}-${idx}`}
              className="mg-ascii-line block whitespace-pre"
              style={{ ["--mg-stagger" as string]: `${Math.min(idx * 16, 180)}ms` }}
            >
              {line}
            </span>
          ))}
        </pre>
        <p className="sr-only">
          Active primary is {primary?.label} in {primary?.region} handling {primary?.qps.toLocaleString("en-US")} queries per second with zero replication lag. {replicas.length} read replicas are online.
        </p>
      </div>

      <div className="grid grid-cols-2 border-b border-[var(--border)] sm:grid-cols-4">
        {nodes.map((node, idx) => {
          const isSelected = node.id === selected.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              aria-pressed={isSelected}
              className={`flex flex-col items-start gap-1 rounded-none px-3 py-2.5 text-left text-[11px] transition-colors ${
                idx > 0 ? "border-l border-[var(--border)]" : ""
              } ${
                isSelected
                  ? "bg-[var(--highlight)] text-[var(--highlight-foreground)]"
                  : "bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--surface)]"
              }`}
            >
              <span className="font-bold">{node.label}</span>
              <span className="opacity-80">{node.region}</span>
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="grid grid-cols-2 gap-3 bg-[var(--background)] px-4 py-3 text-[12px] sm:grid-cols-4"
      >
        <div className="border border-[var(--border)] bg-[var(--surface)] p-2.5">
          <div className="text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
            Throughput
          </div>
          <div className="mt-1 flex items-center gap-1.5 font-bold text-[var(--foreground)]">
            <Lightning size={12} weight="fill" className="text-[var(--primary)]" aria-hidden="true" />
            <span>{selected.qps.toLocaleString("en-US")} QPS</span>
          </div>
        </div>

        <div className="border border-[var(--border)] bg-[var(--surface)] p-2.5">
          <div className="text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
            Replication Lag
          </div>
          <div className="mt-1 flex items-center gap-1.5 font-bold text-[var(--success)]">
            {selected.lagMs > 1.0 ? (
              <Warning size={12} weight="fill" className="text-[var(--warning)]" aria-hidden="true" />
            ) : (
              <CheckCircle size={12} weight="fill" aria-hidden="true" />
            )}
            <span>{selected.lagMs.toFixed(1)} ms</span>
          </div>
        </div>

        <div className="border border-[var(--border)] bg-[var(--surface)] p-2.5">
          <div className="text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
            Buffer Hit
          </div>
          <div className="mt-1 font-bold text-[var(--foreground)]">
            {selected.bufferHitPct.toFixed(2)}%
          </div>
        </div>

        <div className="border border-[var(--border)] bg-[var(--surface)] p-2.5">
          <div className="text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
            Connections
          </div>
          <div className="mt-1 flex items-center gap-1.5 font-bold text-[var(--foreground)]">
            <HardDrives size={12} weight="regular" aria-hidden="true" />
            <span>{selected.connections.toLocaleString("en-US")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
