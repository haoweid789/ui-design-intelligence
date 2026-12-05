"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowsClockwise,
  Cpu,
  Globe,
  HardDrives,
  MagnifyingGlass,
  SlidersHorizontal,
  Sparkle,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type ClusterStatus } from "./StatusBadge";

type ReplicaMemberKey = "az-a" | "az-b" | "az-c";
type SemanticTone = "spring" | "cyan" | "forest" | "amber" | "coral";

interface ReplicaMemberNode {
  key: ReplicaMemberKey;
  zone: string;
  roleLabel: "PRIMARY" | "SECONDARY" | "ARBITER";
  modeSummary: string;
  tone: SemanticTone;
  ledTone: Exclude<SemanticTone, "forest">;
  modeTone: Exclude<SemanticTone, "forest">;
  pulse: boolean;
  detailLeft: string;
  detailRight: string;
  barLabel: string;
  barPct: number;
  barValueText: string;
  barTone: Exclude<SemanticTone, "forest">;
  connectorLabel: string;
  connectorTone: Exclude<SemanticTone, "forest">;
}

function buildReplicaMembers(shard: ShardNodeRecord): ReplicaMemberNode[] {
  const lag = shard.replicaLagMs;
  const lagTone: Exclude<SemanticTone, "forest"> =
    lag >= 120 ? "coral" : lag >= 40 ? "amber" : "cyan";
  const syncPct = Math.max(44, Math.min(99, Math.round(100 - lag * 0.24)));
  const fullQuorum = shard.replicaCount >= 3;
  const electionTerm =
    42 + shard.logs.filter((entry) => entry.startsWith("[election]")).length;

  return [
    {
      key: "az-a",
      zone: "az-a",
      roleLabel: "PRIMARY",
      modeSummary: "0ms lag · R/W",
      tone: "spring",
      ledTone: "spring",
      modeTone: "spring",
      pulse: true,
      detailLeft: `Oplog head · ${shard.oplogHours}h window`,
      detailRight: `${shard.opsPerSec.toLocaleString()} ops/s`,
      barLabel: "Oplog sync",
      barPct: 100,
      barValueText: "100%",
      barTone: "spring",
      connectorLabel: "",
      connectorTone: "spring",
    },
    {
      key: "az-b",
      zone: "az-b",
      roleLabel: "SECONDARY",
      modeSummary: `+${lag}ms · Read`,
      tone: lagTone,
      ledTone: lagTone,
      modeTone: lagTone,
      pulse: true,
      detailLeft: `Read replica · ${shard.memoryPct}% RAM`,
      detailRight: `p95 ${shard.p95Ms.toFixed(1)} ms`,
      barLabel: "Oplog catch-up",
      barPct: syncPct,
      barValueText: `${syncPct}%`,
      barTone: lagTone,
      connectorLabel: `+${lag}ms oplog lag`,
      connectorTone: lagTone,
    },
    {
      key: "az-c",
      zone: "az-c",
      roleLabel: "ARBITER",
      modeSummary: "Voting quorum",
      tone: fullQuorum ? "forest" : "amber",
      ledTone: fullQuorum ? "spring" : "amber",
      modeTone: fullQuorum ? "spring" : "amber",
      pulse: fullQuorum,
      detailLeft: fullQuorum
        ? `Raft voter · Term ${electionTerm}`
        : `Quorum standby · Term ${electionTerm}`,
      detailRight: fullQuorum ? "2 ms RTT · 0 GB" : "2/3 failover guard",
      barLabel: "Quorum lock",
      barPct: fullQuorum ? 100 : 67,
      barValueText: `${shard.replicaCount}/3`,
      barTone: fullQuorum ? "spring" : "amber",
      connectorLabel: fullQuorum
        ? "2ms Raft heartbeat"
        : "Quorum degraded (2/3)",
      connectorTone: fullQuorum ? "spring" : "amber",
    },
  ];
}

const TONE_TOKENS: Record<
  SemanticTone,
  { color: string; wash: string; border: string; bar: string }
> = {
  spring: {
    color: "var(--lf-spring)",
    wash: "var(--lf-spring-wash)",
    border: "var(--lf-spring-border)",
    bar: "var(--chart-1)",
  },
  cyan: {
    color: "var(--lf-cyan-ink)",
    wash: "var(--lf-cyan-wash)",
    border: "var(--lf-cyan-border)",
    bar: "var(--chart-2)",
  },
  forest: {
    color: "var(--lf-spring)",
    wash: "var(--lf-forest-wash)",
    border: "var(--lf-forest-border)",
    bar: "var(--chart-1)",
  },
  amber: {
    color: "var(--lf-amber-ink)",
    wash: "var(--lf-amber-wash)",
    border: "var(--lf-amber-border)",
    bar: "var(--warning)",
  },
  coral: {
    color: "var(--lf-coral-ink)",
    wash: "var(--lf-coral-wash)",
    border: "var(--lf-coral-border)",
    bar: "var(--destructive)",
  },
};

export interface ShardNodeRecord {
  id: string;
  region: string;
  zone: string;
  role: "Primary" | "Secondary";
  replicaCount: number;
  status: ClusterStatus;
  storageUsedGb: number;
  storageMaxGb: number;
  memoryPct: number;
  opsPerSec: number;
  p95Ms: number;
  replicaLagMs: number;
  vectorIndexes: number;
  oplogHours: number;
  logs: string[];
}

export interface ClusterTopologyGridProps {
  initialShards?: ShardNodeRecord[];
  onRebalance?: (shards: ShardNodeRecord[]) => void;
  onStepDown?: (shard: ShardNodeRecord) => void;
}

const DEFAULT_SHARDS: ShardNodeRecord[] = [
  {
    id: "shard-us-01",
    region: "us-east-1",
    zone: "az-a / az-b / az-c",
    role: "Primary",
    replicaCount: 3,
    status: "healthy",
    storageUsedGb: 64.2,
    storageMaxGb: 128,
    memoryPct: 58,
    opsPerSec: 18420,
    p95Ms: 4.2,
    replicaLagMs: 11,
    vectorIndexes: 4,
    oplogHours: 48,
    logs: [
      "[17:38:04] REPL  primary term 42 heartbeat ok across 3/3 members",
      "[17:38:11] VEC   idx_catalog_hnsw_1536 recall@10 verified at 99.4%",
      "[17:38:19] WIRE  142 active TLS 1.3 connections · pool utilization 44%",
    ],
  },
  {
    id: "shard-eu-02",
    region: "eu-west-1",
    zone: "az-a / az-b / az-c",
    role: "Primary",
    replicaCount: 3,
    status: "indexing",
    storageUsedGb: 88.6,
    storageMaxGb: 128,
    memoryPct: 72,
    opsPerSec: 14190,
    p95Ms: 6.8,
    replicaLagMs: 26,
    vectorIndexes: 3,
    oplogHours: 42,
    logs: [
      "[17:37:52] INDEX building compound HNSW graph idx_support_embed_768 (84%)",
      "[17:38:09] REPL  secondary-eu-b catching up oplog window (+26 ms)",
      "[17:38:21] CACHE storage engine cache hit ratio steady at 97.9%",
    ],
  },
  {
    id: "shard-ap-03",
    region: "ap-south-1",
    zone: "az-a / az-b / az-c",
    role: "Primary",
    replicaCount: 3,
    status: "rebalancing",
    storageUsedGb: 98.4,
    storageMaxGb: 128,
    memoryPct: 79,
    opsPerSec: 9840,
    p95Ms: 11.4,
    replicaLagMs: 48,
    vectorIndexes: 2,
    oplogHours: 36,
    logs: [
      "[17:37:40] BAL   migrating chunk [orders_ledger:0x4a..0x6f] -> shard-us-01",
      "[17:38:03] REPL  writeConcern majority acks averaging 11.4 ms",
      "[17:38:18] BAL   chunk migration progress 68% · zero blocked reads",
    ],
  },
  {
    id: "shard-us-04",
    region: "us-west-2",
    zone: "az-a / az-b",
    role: "Secondary",
    replicaCount: 2,
    status: "degraded",
    storageUsedGb: 114.8,
    storageMaxGb: 128,
    memoryPct: 91,
    opsPerSec: 4120,
    p95Ms: 24.9,
    replicaLagMs: 185,
    vectorIndexes: 1,
    oplogHours: 18,
    logs: [
      "[17:37:14] WARN  storage capacity crossed 89% watermark on shard-us-04",
      "[17:37:49] WARN  secondary-us-w2 heartbeat latency elevated (185 ms)",
      "[17:38:15] HINT  trigger Rebalance Shards or expand dedicated M40 volume",
    ],
  },
];

const FILTER_OPTIONS: { id: "all" | ClusterStatus; label: string }[] = [
  { id: "all", label: "All Shards" },
  { id: "healthy", label: "Healthy" },
  { id: "indexing", label: "Indexing" },
  { id: "rebalancing", label: "Rebalancing" },
  { id: "degraded", label: "Degraded" },
];

/**
 * Leafdb distributed replica set & sharded cluster topology grid.
 * Features a unified 4-cell hairline cluster metric rail, pill status filters,
 * live search, inline DOM replica-member quorum chips, calibrated shard-bar-calibrate
 * storage/memory meters, leaf-pulse-glow oplog indicators, live shard rebalancing,
 * offscreen pause, and a slide-open drawer-smooth-slide Node Inspector Drawer with
 * 3 interactive HTML/DOM Replica Member Cards (az-a / az-b / az-c) connected by
 * dedicated horizontal replication-lag indicators and Escape focus restore.
 */
export function ClusterTopologyGrid({
  initialShards = DEFAULT_SHARDS,
  onRebalance,
  onStepDown,
}: ClusterTopologyGridProps) {
  const [shards, setShards] = useState<ShardNodeRecord[]>(initialShards);
  const [statusFilter, setStatusFilter] = useState<"all" | ClusterStatus>("all");
  const [search, setSearch] = useState("");
  const [selectedShardId, setSelectedShardId] = useState<string | null>(null);
  const [replicaFocus, setReplicaFocus] = useState<{
    shardId: string;
    key: ReplicaMemberKey;
  } | null>(null);
  const [rebalanceCycle, setRebalanceCycle] = useState(0);

  const gridRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const selectedShard = shards.find((s) => s.id === selectedShardId) ?? null;
  const activeReplicaKey =
    selectedShard && replicaFocus?.shardId === selectedShard.id
      ? replicaFocus.key
      : null;
  const inspectedReplicaMembers = selectedShard
    ? buildReplicaMembers(selectedShard)
    : [];

  useEffect(() => {
    const el = gridRef.current;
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
    if (!selectedShardId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedShardId(null);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedShardId]);

  const normalizedSearch = search.trim().toLowerCase();
  const visibleShards = shards.filter((shard) => {
    if (statusFilter !== "all" && shard.status !== statusFilter) return false;
    if (!normalizedSearch) return true;
    return (
      shard.id.toLowerCase().includes(normalizedSearch) ||
      shard.region.toLowerCase().includes(normalizedSearch) ||
      shard.role.toLowerCase().includes(normalizedSearch)
    );
  });

  const handleRebalance = () => {
    const nextCycle = rebalanceCycle + 1;
    setRebalanceCycle(nextCycle);
    const updated: ShardNodeRecord[] = shards.map((shard) => {
      const storagePct = (shard.storageUsedGb / shard.storageMaxGb) * 100;
      if (storagePct > 80) {
        const reduced = Number(Math.max(72.4, shard.storageUsedGb - 14.6).toFixed(1));
        return {
          ...shard,
          storageUsedGb: reduced,
          memoryPct: Math.max(62, shard.memoryPct - 12),
          replicaLagMs: Math.max(18, shard.replicaLagMs - 90),
          status: "rebalancing",
          logs: [
            `[rebalance #${nextCycle}] migrated hot document chunks off ${shard.id} (${reduced} GB used)`,
            ...shard.logs,
          ],
        };
      }
      return {
        ...shard,
        status: shard.status === "rebalancing" ? "healthy" : shard.status,
      };
    });
    setShards(updated);
    onRebalance?.(updated);
  };

  const handleStepDown = (target: ShardNodeRecord) => {
    const updated: ShardNodeRecord[] = shards.map((shard) =>
      shard.id === target.id
        ? {
            ...shard,
            role: shard.role === "Primary" ? "Secondary" : "Primary",
            status: "healthy",
            replicaLagMs: 14,
            logs: [
              `[election] stepped down ${shard.id}; new primary elected in 1.2s with zero dropped writes`,
              ...shard.logs,
            ],
          }
        : shard
    );
    setShards(updated);
    onStepDown?.(target);
  };

  const totalOps = shards.reduce((sum, s) => sum + s.opsPerSec, 0);
  const totalReplicas = shards.reduce((sum, s) => sum + s.replicaCount, 0);
  const avgP95 =
    shards.length > 0
      ? shards.reduce((sum, s) => sum + s.p95Ms, 0) / shards.length
      : 0;
  const avgLag =
    shards.length > 0
      ? Math.round(
          shards.reduce((sum, s) => sum + s.replicaLagMs, 0) / shards.length,
        )
      : 0;
  const totalVectorIndexes = shards.reduce((sum, s) => sum + s.vectorIndexes, 0);
  const minOplogHours =
    shards.length > 0 ? Math.min(...shards.map((s) => s.oplogHours)) : 0;
  const degradedCount = shards.filter((s) => s.status === "degraded").length;

  const barTone = (pct: number) => {
    if (pct >= 88) return "var(--destructive)";
    if (pct >= 74) return "var(--warning)";
    return "var(--chart-1)";
  };

  return (
    <section
      ref={gridRef}
      aria-label="Distributed cluster shard topology"
      className="lf-card relative overflow-hidden"
    >
      {/* Unified 4-Cell Hairline Cluster Metric Rail */}
      <div
        role="region"
        aria-label="Cluster topology summary metrics"
        className="grid grid-cols-1 gap-px border-b border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 xl:grid-cols-4"
      >
        <div className="relative bg-[var(--surface)] px-4 py-3.5 transition-colors hover:bg-[var(--lf-surface-hover)]">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2px]"
            style={{ backgroundColor: "var(--primary)" }}
          />
          <div className="lf-mono flex items-baseline justify-between gap-2 text-[11px]">
            <span className="font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
              Cluster Throughput
            </span>
            <span className="font-semibold" style={{ color: "var(--lf-spring)" }}>
              {shards.length} shards
            </span>
          </div>
          <div className="lf-mono mt-1 text-[22px] font-semibold tracking-[-0.03em] tabular-nums text-[var(--foreground)]">
            {totalOps.toLocaleString()}{" "}
            <span className="text-[12px] font-medium text-[var(--muted-foreground)]">
              ops/s
            </span>
          </div>
          <div className="lf-mono mt-0.5 text-[11px] tabular-nums text-[var(--muted-foreground)]">
            {totalReplicas} voting replica members
          </div>
        </div>

        <div className="bg-[var(--surface)] px-4 py-3.5 transition-colors hover:bg-[var(--lf-surface-hover)]">
          <div className="lf-mono flex items-baseline justify-between gap-2 text-[11px]">
            <span className="font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
              Avg p95 Read
            </span>
            <span className="font-semibold" style={{ color: "var(--lf-cyan-ink)" }}>
              B-Tree + HNSW
            </span>
          </div>
          <div className="lf-mono mt-1 text-[22px] font-semibold tracking-[-0.03em] tabular-nums text-[var(--foreground)]">
            {avgP95.toFixed(1)}{" "}
            <span className="text-[12px] font-medium text-[var(--muted-foreground)]">
              ms
            </span>
          </div>
          <div className="lf-mono mt-0.5 text-[11px] tabular-nums text-[var(--muted-foreground)]">
            {totalVectorIndexes} resident HNSW indexes
          </div>
        </div>

        <div className="bg-[var(--surface)] px-4 py-3.5 transition-colors hover:bg-[var(--lf-surface-hover)]">
          <div className="lf-mono flex items-baseline justify-between gap-2 text-[11px]">
            <span className="font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
              Replica Quorum
            </span>
            <span
              className="font-semibold"
              style={{
                color:
                  degradedCount > 0 ? "var(--lf-amber-ink)" : "var(--lf-spring)",
              }}
            >
              {degradedCount === 0 ? "All synced" : `${degradedCount} degraded`}
            </span>
          </div>
          <div className="lf-mono mt-1 text-[22px] font-semibold tracking-[-0.03em] tabular-nums text-[var(--foreground)]">
            {totalReplicas}/{shards.length * 3}{" "}
            <span className="text-[12px] font-medium text-[var(--muted-foreground)]">
              nodes
            </span>
          </div>
          <div className="lf-mono mt-0.5 text-[11px] text-[var(--muted-foreground)]">
            Multi-AZ Raft consensus
          </div>
        </div>

        <div className="bg-[var(--surface)] px-4 py-3.5 transition-colors hover:bg-[var(--lf-surface-hover)]">
          <div className="lf-mono flex items-baseline justify-between gap-2 text-[11px]">
            <span className="font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
              Avg Replica Lag
            </span>
            <span
              className="font-semibold"
              style={{
                color: avgLag >= 60 ? "var(--lf-amber-ink)" : "var(--lf-cyan-ink)",
              }}
            >
              Oplog stream
            </span>
          </div>
          <div className="lf-mono mt-1 text-[22px] font-semibold tracking-[-0.03em] tabular-nums text-[var(--foreground)]">
            +{avgLag}{" "}
            <span className="text-[12px] font-medium text-[var(--muted-foreground)]">
              ms
            </span>
          </div>
          <div className="lf-mono mt-0.5 text-[11px] tabular-nums text-[var(--muted-foreground)]">
            Min oplog retention {minOplogHours}h
          </div>
        </div>
      </div>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--lf-gutter)] px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter shards by status">
          {FILTER_OPTIONS.map((opt) => {
            const active = statusFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setStatusFilter(opt.id)}
                className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 rounded-[var(--radius)] border border-[var(--input)] bg-[var(--popover)] px-2.5 py-1.5">
            <MagnifyingGlass className="h-3.5 w-3.5 text-[var(--muted-foreground)]" weight="regular" aria-hidden="true" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter shard ID or region..."
              aria-label="Filter shards by ID or region"
              className="w-40 bg-transparent text-[12px] text-[var(--foreground)] placeholder:text-[var(--lf-faint)] outline-none sm:w-48"
            />
          </div>

          <button
            type="button"
            onClick={handleRebalance}
            className="lf-btn-primary px-3.5 py-1.5 text-[12px]"
          >
            <ArrowsClockwise className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
            <span>Rebalance Shards</span>
          </button>
        </div>
      </div>

      {/* Shard Cards Grid */}
      {visibleShards.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
          <HardDrives className="h-8 w-8 text-[var(--muted-foreground)] opacity-60" weight="regular" aria-hidden="true" />
          <p className="mt-2.5 text-[14px] font-semibold text-[var(--foreground)]">
            No shards match current filter
          </p>
          <p className="mt-1 max-w-sm text-[12px] text-[var(--muted-foreground)]">
            Clear status chips or search terms to inspect all active replica sets across regions.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter("all");
              setSearch("");
            }}
            className="lf-btn-primary mt-4 px-4 py-1.5 text-[12px]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2">
          {visibleShards.map((shard) => {
            const storagePct = Math.min(100, Math.round((shard.storageUsedGb / shard.storageMaxGb) * 100));
            return (
              <article
                key={`${shard.id}-${rebalanceCycle}`}
                className="flex flex-col justify-between rounded-[var(--radius)] border border-[var(--border)] bg-[var(--lf-gutter)] p-4 transition-colors hover:border-[var(--input)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-block h-2 w-2 rounded-full ${
                            shard.role === "Primary" ? "lf-leaf-pulse" : ""
                          }`}
                          style={{
                            backgroundColor:
                              shard.status === "degraded" ? "var(--destructive)" : "var(--accent)",
                          }}
                          aria-hidden="true"
                        />
                        <h3 className="lf-mono truncate text-[13px] font-semibold text-[var(--foreground)]">
                          {shard.id}
                        </h3>
                        <span
                          className="lf-mono rounded-full px-2 py-0.5 text-[10px] font-semibold"
                          style={{
                            backgroundColor: "var(--highlight)",
                            color: "var(--highlight-foreground)",
                          }}
                        >
                          {shard.role}
                        </span>
                      </div>
                      <div className="lf-mono mt-1 flex items-center gap-2 text-[11px] text-[var(--muted-foreground)]">
                        <Globe className="h-3 w-3 shrink-0" weight="regular" aria-hidden="true" />
                        <span>{shard.region}</span>
                        <span aria-hidden="true">·</span>
                        <span>{shard.replicaCount}-node RS</span>
                      </div>
                    </div>

                    <StatusBadge status={shard.status} compact />
                  </div>

                  {/* Calibrated Capacity Gauges */}
                  <div className="mt-4 space-y-2.5">
                    <div>
                      <div className="lf-mono mb-1 flex items-center justify-between text-[11px]">
                        <span className="text-[var(--muted-foreground)]">Storage volume</span>
                        <span className="tabular-nums text-[var(--foreground)]">
                          {shard.storageUsedGb} / {shard.storageMaxGb} GB ({storagePct}%)
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface)]">
                        <div
                          className="lf-shard-bar h-full rounded-full"
                          style={{
                            width: `${storagePct}%`,
                            backgroundColor: barTone(storagePct),
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="lf-mono mb-1 flex items-center justify-between text-[11px]">
                        <span className="text-[var(--muted-foreground)]">Working set RAM</span>
                        <span className="tabular-nums text-[var(--foreground)]">{shard.memoryPct}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface)]">
                        <div
                          className="lf-shard-bar h-full rounded-full"
                          style={{
                            width: `${shard.memoryPct}%`,
                            backgroundColor:
                              shard.memoryPct >= 88 ? "var(--destructive)" : "var(--chart-2)",
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Inline DOM Replica Quorum Strip (Click any AZ to trace in Inspector) */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2">
                    {buildReplicaMembers(shard).map((member, mIdx) => {
                      const tone = TONE_TOKENS[member.tone];
                      return (
                        <div key={member.key} className="inline-flex items-center gap-1.5">
                          {mIdx > 0 && (
                            <ArrowRight
                              className="h-3 w-3 shrink-0 text-[var(--muted-foreground)]"
                              weight="bold"
                              aria-hidden="true"
                            />
                          )}
                          <button
                            type="button"
                            onClick={(e) => {
                              triggerRef.current = e.currentTarget;
                              setSelectedShardId(shard.id);
                              setReplicaFocus({ shardId: shard.id, key: member.key });
                            }}
                            className="lf-mono inline-flex items-center gap-1.5 rounded-[var(--radius-xs)] border px-2 py-0.5 text-[11px] transition-colors hover:bg-[var(--lf-surface-hover)]"
                            style={{
                              borderColor: tone.border,
                              backgroundColor: tone.wash,
                              color: "var(--foreground)",
                            }}
                          >
                            <span
                              className={`inline-block h-1.5 w-1.5 rounded-full ${
                                member.pulse ? "lf-leaf-pulse" : ""
                              }`}
                              style={{ backgroundColor: tone.color }}
                              aria-hidden="true"
                            />
                            <span className="font-semibold">{member.zone}</span>
                            <span className="tabular-nums" style={{ color: tone.color }}>
                              {member.key === "az-a"
                                ? "PRI"
                                : member.key === "az-b"
                                  ? `+${shard.replicaLagMs}ms`
                                  : "ARB"}
                            </span>
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Tabular Telemetry Strip */}
                  <div className="lf-mono mt-3 grid grid-cols-3 gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[11px]">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                        Throughput
                      </div>
                      <div className="mt-0.5 font-semibold tabular-nums text-[var(--foreground)]">
                        {shard.opsPerSec.toLocaleString()} ops/s
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                        p95 Read
                      </div>
                      <div className="mt-0.5 font-semibold tabular-nums text-[var(--foreground)]">
                        {shard.p95Ms.toFixed(1)} ms
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                        HNSW Indexes
                      </div>
                      <div className="mt-0.5 flex items-center gap-1 font-semibold tabular-nums text-[var(--foreground)]">
                        <Sparkle
                          className="h-3 w-3"
                          style={{ color: "var(--lf-violet-ink)" }}
                          weight="fill"
                          aria-hidden="true"
                        />
                        <span>{shard.vectorIndexes}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                  <span className="lf-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
                    Replica lag: {shard.replicaLagMs} ms
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget;
                      setSelectedShardId(shard.id);
                    }}
                    className="lf-btn-outline px-3 py-1 text-[11px]"
                  >
                    <SlidersHorizontal className="h-3 w-3" weight="regular" aria-hidden="true" />
                    <span>Inspect Node</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Footer Telemetry Summary */}
      <div className="lf-mono flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--lf-gutter)] px-4 py-2.5 text-[11px] tabular-nums text-[var(--muted-foreground)]">
        <span>
          {shards.length} shards · {totalReplicas} active replicas · rebalance cycle #{rebalanceCycle}
        </span>
        <span className="font-semibold text-[var(--foreground)]">
          Cluster aggregate: {totalOps.toLocaleString()} ops/s
        </span>
      </div>

      {/* Node Telemetry Inspector Drawer */}
      {selectedShard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Node inspector for ${selectedShard.id}`}
          className="fixed inset-0 z-50 flex justify-end"
          style={{ backgroundColor: "var(--backdrop)" }}
          onClick={() => {
            setSelectedShardId(null);
            triggerRef.current?.focus();
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="lf-drawer-slide flex h-full w-full max-w-[480px] flex-col border-l border-[var(--input)] bg-[var(--popover)] text-[var(--popover-foreground)]"
            style={{ boxShadow: "var(--lf-shadow-drawer)" }}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-[var(--accent)]" weight="regular" aria-hidden="true" />
                  <h3 className="lf-mono truncate text-[14px] font-semibold text-[var(--foreground)]">
                    {selectedShard.id}
                  </h3>
                </div>
                <p className="lf-mono mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                  {selectedShard.region} · {selectedShard.zone}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedShardId(null);
                  triggerRef.current?.focus();
                }}
                aria-label="Close node inspector"
                className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              >
                <X className="h-4 w-4" weight="regular" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              <div className="flex items-center justify-between">
                <StatusBadge status={selectedShard.status} />
                <span className="lf-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
                  Oplog window: {selectedShard.oplogHours}h
                </span>
              </div>

              {/* DOM-First 3-Member Replica Set Topology (Zero SVG Text Boxes) */}
              <div className="space-y-2.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--lf-gutter)] p-3.5">
                <div className="lf-mono flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                    Replica Set Topology · {selectedShard.replicaCount} Members
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 font-semibold"
                    style={{
                      color:
                        selectedShard.status === "degraded"
                          ? "var(--lf-amber-ink)"
                          : "var(--lf-spring)",
                    }}
                  >
                    <span
                      className="lf-leaf-pulse inline-block h-2 w-2 rounded-full"
                      style={{
                        backgroundColor:
                          selectedShard.status === "degraded"
                            ? "var(--warning)"
                            : "var(--lf-spring)",
                      }}
                      aria-hidden="true"
                    />
                    <span>
                      Quorum {selectedShard.replicaCount}/3 ·{" "}
                      {selectedShard.status === "degraded" ? "Degraded" : "Synced"}
                    </span>
                  </span>
                </div>

                <div
                  role="group"
                  aria-label={`Replica set topology for ${selectedShard.id}`}
                  className="flex flex-col"
                >
                  {inspectedReplicaMembers.map((member, idx) => {
                    const isSelected = activeReplicaKey === member.key;
                    const isUpstream =
                      activeReplicaKey !== null &&
                      activeReplicaKey !== "az-a" &&
                      member.key === "az-a";
                    const isDownstream =
                      activeReplicaKey === "az-a" && member.key !== "az-a";
                    const isDimmed =
                      activeReplicaKey !== null &&
                      !isSelected &&
                      !isUpstream &&
                      !isDownstream;
                    const connectorActive =
                      activeReplicaKey === "az-a" ||
                      activeReplicaKey === member.key;

                    const memberTone = TONE_TOKENS[member.tone];
                    const ledTone = TONE_TOKENS[member.ledTone];
                    const modeTone = TONE_TOKENS[member.modeTone];
                    const barToneTokens = TONE_TOKENS[member.barTone];
                    const connTone = TONE_TOKENS[member.connectorTone];

                    return (
                      <div key={member.key} className="flex flex-col">
                        {idx > 0 && (
                          <div
                            aria-hidden="true"
                            className="relative flex items-center gap-2 py-2 pl-3.5 pr-1 transition-opacity"
                            style={{ opacity: connectorActive ? 1 : 0.88 }}
                          >
                            <span
                              className="absolute inset-y-0 left-1.5 w-[2px]"
                              style={{
                                backgroundColor: connectorActive
                                  ? "var(--lf-spring)"
                                  : "var(--lf-border-strong)",
                              }}
                            />
                            <span className="lf-mono shrink-0 text-[11px] font-semibold text-[var(--muted-foreground)]">
                              az-a
                            </span>
                            <span className="relative h-[2px] min-w-[24px] flex-1 overflow-hidden rounded-full bg-[var(--lf-border-strong)]">
                              <span
                                className="lf-pipe-flow block h-full w-full rounded-full"
                                style={{ backgroundColor: connTone.color }}
                              />
                            </span>
                            <ArrowRight
                              className="h-3 w-3 shrink-0"
                              style={{ color: connTone.color }}
                              weight="bold"
                            />
                            <span
                              className="lf-mono shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-semibold tabular-nums"
                              style={{
                                borderColor: connTone.border,
                                backgroundColor: connTone.wash,
                                color: connTone.color,
                              }}
                            >
                              {member.connectorLabel}
                            </span>
                          </div>
                        )}

                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() =>
                            setReplicaFocus((prev) =>
                              prev?.shardId === selectedShard.id &&
                              prev.key === member.key
                                ? null
                                : { shardId: selectedShard.id, key: member.key },
                            )
                          }
                          className="flex w-full flex-col gap-2 rounded-[var(--radius)] border bg-[var(--popover)] px-3 py-2.5 text-left transition-all hover:bg-[var(--lf-surface-hover)]"
                          style={{
                            borderColor: isSelected
                              ? "var(--lf-spring)"
                              : isUpstream || isDownstream
                                ? "var(--lf-cyan-border)"
                                : member.tone === "spring" || member.tone === "coral"
                                  ? memberTone.border
                                  : "var(--border)",
                            boxShadow: isSelected
                              ? "0 0 0 1px var(--lf-spring)"
                              : undefined,
                            opacity: isDimmed ? 0.56 : 1,
                          }}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`inline-block h-2 w-2 shrink-0 rounded-full ${
                                  member.pulse ? "lf-leaf-pulse" : ""
                                }`}
                                style={{
                                  backgroundColor: ledTone.color,
                                  boxShadow: `0 0 0 2px ${ledTone.wash}`,
                                }}
                                aria-hidden="true"
                              />
                              <span className="text-[13px] font-semibold tracking-[-0.01em] text-[var(--foreground)]">
                                {member.zone}
                              </span>
                              <span
                                className="lf-mono rounded-[var(--radius-xs)] border px-1.5 py-0.5 text-[11px] font-semibold tracking-[0.04em]"
                                style={{
                                  borderColor: memberTone.border,
                                  backgroundColor: memberTone.wash,
                                  color: memberTone.color,
                                }}
                              >
                                {member.roleLabel}
                              </span>
                              {isUpstream && (
                                <span
                                  className="lf-mono text-[11px] font-semibold tracking-[0.04em]"
                                  style={{ color: "var(--lf-cyan-ink)" }}
                                >
                                  UPSTREAM
                                </span>
                              )}
                              {isDownstream && (
                                <span
                                  className="lf-mono text-[11px] font-semibold tracking-[0.04em]"
                                  style={{ color: "var(--lf-cyan-ink)" }}
                                >
                                  DOWNSTREAM
                                </span>
                              )}
                            </div>

                            <span
                              className="lf-mono shrink-0 text-[11px] font-semibold tabular-nums"
                              style={{ color: modeTone.color }}
                            >
                              {member.modeSummary}
                            </span>
                          </div>

                          <div className="lf-mono flex flex-wrap items-center justify-between gap-2 text-[11px] tabular-nums text-[var(--muted-foreground)]">
                            <span>{member.detailLeft}</span>
                            <span>{member.detailRight}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="lf-mono shrink-0 text-[11px] text-[var(--muted-foreground)]">
                              {member.barLabel}
                            </span>
                            <div className="h-1.5 min-w-[48px] flex-1 overflow-hidden rounded-full bg-[var(--app-bg)]">
                              <div
                                className="lf-shard-bar h-full rounded-full"
                                style={{
                                  width: `${member.barPct}%`,
                                  backgroundColor: barToneTokens.bar,
                                }}
                              />
                            </div>
                            <span className="lf-mono min-w-[34px] shrink-0 text-right text-[11px] font-semibold tabular-nums text-[var(--foreground)]">
                              {member.barValueText}
                            </span>
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>

                <p className="lf-mono text-[11px] leading-[1.45] text-[var(--muted-foreground)]">
                  {activeReplicaKey === "az-a"
                    ? `Primary writer (az-a) replicates oplog to az-b (+${selectedShard.replicaLagMs}ms) and streams Raft heartbeats to az-c.`
                    : activeReplicaKey === "az-b"
                      ? `Secondary reader (az-b) tails az-a oplog at +${selectedShard.replicaLagMs}ms lag with ${selectedShard.memoryPct}% working set RAM.`
                      : activeReplicaKey === "az-c"
                        ? `Voting arbiter (az-c) maintains Raft election quorum (${selectedShard.replicaCount}/3) with zero storage volume.`
                        : "Select any replica member card to trace upstream/downstream replication paths."}
                </p>
              </div>

              <div className="lf-mono grid grid-cols-2 gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3.5 text-[12px]">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                    Role
                  </div>
                  <div className="mt-1 font-semibold text-[var(--foreground)]">{selectedShard.role}</div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                    Replica Lag
                  </div>
                  <div className="mt-1 font-semibold tabular-nums text-[var(--foreground)]">
                    {selectedShard.replicaLagMs} ms
                  </div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                    p95 Read Latency
                  </div>
                  <div className="mt-1 font-semibold tabular-nums text-[var(--foreground)]">
                    {selectedShard.p95Ms.toFixed(1)} ms
                  </div>
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                    Throughput
                  </div>
                  <div className="mt-1 font-semibold tabular-nums text-[var(--foreground)]">
                    {selectedShard.opsPerSec.toLocaleString()} ops/s
                  </div>
                </div>
              </div>

              <div>
                <div className="lf-mono mb-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                  Replica Diagnostic Transcript
                </div>
                <div
                  className="lf-mono space-y-1.5 rounded-[var(--radius)] border border-[var(--lf-code-border)] p-3.5 text-[11px] leading-[1.6]"
                  style={{
                    backgroundColor: "var(--lf-code-bg)",
                    color: "var(--lf-code-foreground)",
                  }}
                >
                  {selectedShard.logs.map((entry, idx) => (
                    <div key={idx} className="whitespace-pre-wrap">
                      {entry}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--lf-gutter)] px-5 py-3.5">
              <button
                type="button"
                onClick={() => handleStepDown(selectedShard)}
                className="lf-btn-highlight px-4 py-2 text-[12px]"
              >
                <span>Step Down Primary</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedShardId(null);
                  triggerRef.current?.focus();
                }}
                className="lf-btn-outline px-4 py-2 text-[12px]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
