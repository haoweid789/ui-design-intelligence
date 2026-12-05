"use client";

import { useState, type KeyboardEvent } from "react";
import {
  Cpu,
  Gauge,
  HardDrives,
  Pause,
  Play,
  Pulse,
} from "@phosphor-icons/react";
import { StatusBadge, type InferenceStatus } from "./StatusBadge";

export interface GpuClusterNode {
  id: string;
  rackSlot: string;
  silicon: "Z900-141G" | "Z800-80G" | "X200-192G";
  modelSlug: string;
  precision: "FP8" | "BF16" | "FP4";
  utilizationPct: number;
  vramUsedGb: number;
  vramTotalGb: number;
  tempC: number;
  tokPerSec: number;
  kvCacheHitPct: number;
  state: InferenceStatus;
}

export interface GpuClusterMatrixProps {
  clusterName?: string;
  nodes?: GpuClusterNode[];
  onToggleDrain?: (nodeId: string, nextState: InferenceStatus) => void;
  className?: string;
}

const DEFAULT_NODES: GpuClusterNode[] = [
  { id: "Z900-01", rackSlot: "R01-A", silicon: "Z900-141G", modelSlug: "northstar-72b-instruct", precision: "FP8", utilizationPct: 92, vramUsedGb: 124.2, vramTotalGb: 141, tempC: 69, tokPerSec: 412.8, kvCacheHitPct: 91, state: "active" },
  { id: "Z900-02", rackSlot: "R01-B", silicon: "Z900-141G", modelSlug: "northstar-72b-instruct", precision: "FP8", utilizationPct: 88, vramUsedGb: 118.4, vramTotalGb: 141, tempC: 67, tokPerSec: 398.4, kvCacheHitPct: 89, state: "active" },
  { id: "Z900-03", rackSlot: "R01-C", silicon: "Z900-141G", modelSlug: "arbor-405b-reason", precision: "FP4", utilizationPct: 96, vramUsedGb: 134.8, vramTotalGb: 141, tempC: 76, tokPerSec: 284.1, kvCacheHitPct: 84, state: "thermal" },
  { id: "Z900-04", rackSlot: "R01-D", silicon: "Z900-141G", modelSlug: "arbor-405b-reason", precision: "FP4", utilizationPct: 94, vramUsedGb: 131.6, vramTotalGb: 141, tempC: 72, tokPerSec: 279.6, kvCacheHitPct: 86, state: "active" },
  { id: "Z800-05", rackSlot: "R02-A", silicon: "Z800-80G", modelSlug: "kestrel-14b-code", precision: "FP8", utilizationPct: 79, vramUsedGb: 58.2, vramTotalGb: 80, tempC: 63, tokPerSec: 528.0, kvCacheHitPct: 94, state: "active" },
  { id: "Z800-06", rackSlot: "R02-B", silicon: "Z800-80G", modelSlug: "kestrel-14b-code", precision: "FP8", utilizationPct: 82, vramUsedGb: 61.5, vramTotalGb: 80, tempC: 64, tokPerSec: 534.2, kvCacheHitPct: 93, state: "active" },
  { id: "Z800-07", rackSlot: "R02-C", silicon: "Z800-80G", modelSlug: "vesper-8b-fast", precision: "FP8", utilizationPct: 68, vramUsedGb: 41.0, vramTotalGb: 80, tempC: 59, tokPerSec: 712.5, kvCacheHitPct: 96, state: "scaling" },
  { id: "Z800-08", rackSlot: "R02-D", silicon: "Z800-80G", modelSlug: "vesper-8b-fast", precision: "BF16", utilizationPct: 74, vramUsedGb: 54.4, vramTotalGb: 80, tempC: 61, tokPerSec: 604.9, kvCacheHitPct: 92, state: "active" },
  { id: "X200-09", rackSlot: "R03-A", silicon: "X200-192G", modelSlug: "arbor-405b-reason", precision: "BF16", utilizationPct: 91, vramUsedGb: 172.0, vramTotalGb: 192, tempC: 68, tokPerSec: 342.4, kvCacheHitPct: 88, state: "active" },
  { id: "X200-10", rackSlot: "R03-B", silicon: "X200-192G", modelSlug: "arbor-405b-reason", precision: "BF16", utilizationPct: 89, vramUsedGb: 168.8, vramTotalGb: 192, tempC: 66, tokPerSec: 339.0, kvCacheHitPct: 90, state: "active" },
  { id: "X200-11", rackSlot: "R03-C", silicon: "X200-192G", modelSlug: "helios-32b-vision", precision: "FP8", utilizationPct: 64, vramUsedGb: 109.2, vramTotalGb: 192, tempC: 58, tokPerSec: 468.3, kvCacheHitPct: 87, state: "active" },
  { id: "X200-12", rackSlot: "R03-D", silicon: "X200-192G", modelSlug: "helios-32b-vision", precision: "FP8", utilizationPct: 24, vramUsedGb: 46.1, vramTotalGb: 192, tempC: 49, tokPerSec: 184.0, kvCacheHitPct: 79, state: "draining" },
  { id: "Z800-13", rackSlot: "R04-A", silicon: "Z800-80G", modelSlug: "cinder-embed-v4", precision: "FP8", utilizationPct: 85, vramUsedGb: 48.9, vramTotalGb: 80, tempC: 62, tokPerSec: 940.2, kvCacheHitPct: 97, state: "active" },
  { id: "Z800-14", rackSlot: "R04-B", silicon: "Z800-80G", modelSlug: "cinder-embed-v4", precision: "FP8", utilizationPct: 83, vramUsedGb: 47.4, vramTotalGb: 80, tempC: 61, tokPerSec: 918.7, kvCacheHitPct: 97, state: "active" },
  { id: "Z900-15", rackSlot: "R04-C", silicon: "Z900-141G", modelSlug: "northstar-72b-instruct", precision: "FP8", utilizationPct: 0, vramUsedGb: 0.0, vramTotalGb: 141, tempC: 36, tokPerSec: 0.0, kvCacheHitPct: 0, state: "fault" },
  { id: "Z900-16", rackSlot: "R04-D", silicon: "Z900-141G", modelSlug: "northstar-72b-instruct", precision: "FP8", utilizationPct: 77, vramUsedGb: 108.5, vramTotalGb: 141, tempC: 65, tokPerSec: 406.5, kvCacheHitPct: 90, state: "scaling" },
];

function cellStateAccent(state: InferenceStatus): string {
  if (state === "fault") return "var(--zp-coral)";
  if (state === "thermal") return "var(--zp-amber)";
  if (state === "draining") return "var(--zp-orange)";
  if (state === "scaling") return "var(--zp-violet)";
  if (state === "idle") return "var(--muted-foreground)";
  return "var(--zp-emerald)";
}

/**
 * Interactive 16-node bare-metal GPU cluster rack matrix with Arrow-key
 * navigation, .zp-cell-snap telemetry inspection, violet-amber VRAM bars,
 * live drain/resume toggle, and a visually hidden sr-only summary table.
 */
export function GpuClusterMatrix({
  clusterName = "KESTREL-US-W2 · POD-04",
  nodes: initialNodes = DEFAULT_NODES,
  onToggleDrain,
  className = "",
}: GpuClusterMatrixProps) {
  const [nodes, setNodes] = useState<GpuClusterNode[]>(initialNodes);
  const [selectedId, setSelectedId] = useState<string>(initialNodes[0]?.id ?? "");
  const [tickCount, setTickCount] = useState(0);

  const selectedIndex = Math.max(
    0,
    nodes.findIndex((n) => n.id === selectedId),
  );
  const selected = nodes[selectedIndex] ?? nodes[0];

  const handleGridKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const cols = 4;
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % nodes.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + nodes.length) % nodes.length;
    else if (e.key === "ArrowDown") next = (idx + cols) % nodes.length;
    else if (e.key === "ArrowUp") next = (idx - cols + nodes.length) % nodes.length;
    else return;

    e.preventDefault();
    const targetNode = nodes[next];
    if (targetNode) {
      setSelectedId(targetNode.id);
      const btn = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("button")[next];
      btn?.focus();
    }
  };

  const handleDrainToggle = () => {
    if (!selected) return;
    const nextState: InferenceStatus = selected.state === "draining" ? "active" : "draining";
    setNodes((prev) =>
      prev.map((node) =>
        node.id === selected.id
          ? {
              ...node,
              state: nextState,
              utilizationPct: nextState === "draining" ? Math.max(12, Math.round(node.utilizationPct * 0.3)) : Math.max(72, node.utilizationPct),
            }
          : node,
      ),
    );
    setTickCount((c) => c + 1);
    onToggleDrain?.(selected.id, nextState);
  };

  if (!selected) return null;

  const vramPct = Math.min(100, Math.round((selected.vramUsedGb / selected.vramTotalGb) * 100));
  const activeCount = nodes.filter((n) => n.state === "active" || n.state === "scaling").length;

  return (
    <section
      aria-label={`GPU cluster topology ${clusterName}`}
      className={`zp-panel overflow-hidden ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--app-bg)] px-4 py-3">
        <div className="flex items-center gap-2">
          <HardDrives className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--foreground)]">
            {clusterName}
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
          <span>
            HEALTHY <strong className="text-[var(--foreground)]">{activeCount}/{nodes.length}</strong>
          </span>
          <span aria-hidden="true" className="text-[var(--border)]">|</span>
          <span>900 GB/s HBI MESH</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[var(--border)] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="zp-eyebrow">ARROW KEYS TO TRAVERSE RACK SLOTS</span>
            <span className="font-mono text-[10px] text-[var(--muted-foreground)] tabular-nums">
              16 TENSOR NODES
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {nodes.map((node, idx) => {
              const isSelected = node.id === selected.id;
              const accent = cellStateAccent(node.state);
              return (
                <button
                  key={node.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(node.id)}
                  onKeyDown={(e) => handleGridKeyDown(e, idx)}
                  className={`group flex flex-col justify-between rounded-[var(--radius)] border p-2.5 text-left transition-colors ${
                    isSelected
                      ? "border-[var(--primary)] bg-[var(--accent-wash)]"
                      : "border-[var(--border)] bg-[var(--app-bg)] hover:border-[var(--zp-border-strong)] hover:bg-[var(--zp-surface-hover)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[11px] font-semibold text-[var(--foreground)] tabular-nums">
                      {node.id}
                    </span>
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: accent }}
                      className="h-1.5 w-1.5 shrink-0 rounded-none"
                    />
                  </div>

                  <div className="mt-2 flex items-baseline justify-between font-mono text-[10px] tabular-nums">
                    <span className="text-[var(--muted-foreground)]">{node.precision}</span>
                    <span className="font-semibold text-[var(--foreground)]">
                      {node.utilizationPct}%
                    </span>
                  </div>

                  <div className="mt-1.5 h-1 w-full bg-[var(--zp-meter-track)] overflow-hidden">
                    <div
                      className="h-full zp-bar-calibrate"
                      style={{
                        width: `${node.utilizationPct}%`,
                        backgroundColor: isSelected ? "var(--primary)" : accent,
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={`${selected.id}-${tickCount}`}
          className="zp-cell-snap lg:col-span-5 flex flex-col justify-between bg-[var(--surface)] p-4"
        >
          <div>
            <div className="flex items-start justify-between gap-2 border-b border-[var(--border)] pb-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                  SLOT {selected.rackSlot} · {selected.silicon}
                </div>
                <h3 className="mt-0.5 font-mono text-base font-semibold text-[var(--foreground)]">
                  {selected.id}
                </h3>
              </div>
              <StatusBadge state={selected.state} />
            </div>

            <div className="mt-3 space-y-3">
              <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--app-bg)] p-2.5">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]">
                  MOUNTED CHECKPOINT
                </div>
                <div className="mt-1 flex items-center justify-between gap-2 font-mono text-xs text-[var(--foreground)]">
                  <span className="truncate">{selected.modelSlug}</span>
                  <span className="rounded-[var(--radius)] border border-[var(--zp-violet-border)] bg-[var(--zp-violet-wash)] px-1.5 py-0.5 text-[10px] text-[var(--highlight)]">
                    {selected.precision}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--app-bg)] p-2.5">
                  <div className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                    <Pulse className="h-3 w-3 text-[var(--primary)]" aria-hidden="true" />
                    <span>OUTPUT</span>
                  </div>
                  <div className="zp-metric-tick mt-1 font-mono text-sm font-semibold text-[var(--foreground)] tabular-nums">
                    {selected.tokPerSec.toFixed(1)} tok/s
                  </div>
                </div>

                <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--app-bg)] p-2.5">
                  <div className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                    <Gauge className="h-3 w-3 text-[var(--highlight)]" aria-hidden="true" />
                    <span>DIE TEMP</span>
                  </div>
                  <div className="mt-1 font-mono text-sm font-semibold text-[var(--foreground)] tabular-nums">
                    {selected.tempC}°C
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
                  <span className="text-[var(--muted-foreground)]">VRAM OCCUPANCY</span>
                  <span className="text-[var(--foreground)]">
                    {selected.vramUsedGb.toFixed(1)} / {selected.vramTotalGb} GB ({vramPct}%)
                  </span>
                </div>
                <div className="zp-meter-track">
                  <div className="zp-meter-fill" style={{ width: `${vramPct}%` }} />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
                  <span className="text-[var(--muted-foreground)]">KV-CACHE HIT RATIO</span>
                  <span className="text-[var(--highlight)]">{selected.kvCacheHitPct}%</span>
                </div>
                <div className="zp-meter-track">
                  <div
                    className="h-full zp-bar-calibrate"
                    style={{
                      width: `${selected.kvCacheHitPct}%`,
                      backgroundColor: "var(--highlight)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
            <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
              <Cpu className="h-3.5 w-3.5 text-[var(--highlight)]" aria-hidden="true" />
              <span>TP=8 · STREAM READY</span>
            </span>
            <button
              type="button"
              disabled={selected.state === "fault"}
              onClick={handleDrainToggle}
              className="zp-btn-secondary px-2.5 py-1.5 text-[11px] disabled:opacity-45"
            >
              {selected.state === "draining" ? (
                <>
                  <Play className="h-3 w-3" aria-hidden="true" />
                  <span>RESUME NODE</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3" aria-hidden="true" />
                  <span>DRAIN NODE</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <table className="sr-only">
        <caption>{clusterName} GPU node telemetry summary</caption>
        <thead>
          <tr>
            <th>Node ID</th>
            <th>Silicon</th>
            <th>Model</th>
            <th>Precision</th>
            <th>Utilization</th>
            <th>VRAM</th>
            <th>Temp</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {nodes.map((node) => (
            <tr key={node.id}>
              <td>{node.id}</td>
              <td>{node.silicon}</td>
              <td>{node.modelSlug}</td>
              <td>{node.precision}</td>
              <td>{node.utilizationPct}%</td>
              <td>{node.vramUsedGb} / {node.vramTotalGb} GB</td>
              <td>{node.tempC} C</td>
              <td>{node.state}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
