"use client";

import { useState } from "react";
import {
  MagnifyingGlassPlus as ZoomIn,
  MagnifyingGlassMinus as ZoomOut,
  ArrowCounterClockwise as RotateCcw,
} from "@phosphor-icons/react";

export interface CodeGraphNode {
  id: string;
  label: string;
  cluster: "ast" | "core" | "ui" | "worker";
  x: number;
  y: number;
  metrics?: string;
}

export interface CodeGraphEdge {
  from: string;
  to: string;
}

export interface NodeGraphProps {
  title?: string;
  nodes: CodeGraphNode[];
  edges: CodeGraphEdge[];
}

const CLUSTER_COLORS: Record<CodeGraphNode["cluster"], string> = {
  ast: "var(--chart-1)",
  core: "var(--chart-2)",
  ui: "var(--chart-3)",
  worker: "var(--chart-4)",
};

/**
 * Forest Technical interactive node-link graph with dashed stage, corner brackets, zoom controls, keyboard focus, and sr-only table fallback.
 */
export function NodeGraph({ title = "Code Dependency Graph", nodes, edges }: NodeGraphProps) {
  const [zoom, setZoom] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(nodes[0]?.id ?? null);

  if (nodes.length === 0) {
    return (
      <div className="dashed-box bg-[var(--surface)] p-8 text-center font-mono text-xs text-[var(--muted-foreground)]">
        No graph nodes indexed. Run a repository scan to map module dependencies.
      </div>
    );
  }

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const activeNode = selectedId ? nodeMap.get(selectedId) : null;

  return (
    <div className="corner-brackets-green border border-[var(--border)] bg-[var(--card)] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.10em] text-[var(--muted-foreground)]">
            {title}
          </h3>
          {activeNode && (
            <p className="mt-0.5 font-mono text-xs text-[var(--foreground)]">
              Node: <strong>{activeNode.label}</strong> ({activeNode.cluster})
              {activeNode.metrics ? ` · ${activeNode.metrics}` : ""}
            </p>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Zoom out graph"
            onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
            className="dashed-box inline-flex h-7 w-7 items-center justify-center bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Reset graph zoom"
            onClick={() => setZoom(1)}
            className="dashed-box inline-flex h-7 w-7 items-center justify-center bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Zoom in graph"
            onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
            className="dashed-box inline-flex h-7 w-7 items-center justify-center bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="dashed-box overflow-hidden bg-[var(--surface)]">
        <svg
          viewBox="0 0 640 260"
          role="img"
          aria-label={`${title} with ${nodes.length} nodes and ${edges.length} edges`}
          className="h-60 w-full"
        >
          <g transform={`translate(${320 * (1 - zoom)}, ${130 * (1 - zoom)}) scale(${zoom})`}>
            {edges.map((edge, idx) => {
              const from = nodeMap.get(edge.from);
              const to = nodeMap.get(edge.to);
              if (!from || !to) return null;
              const active = selectedId === from.id || selectedId === to.id;
              return (
                <line
                  key={`${edge.from}-${edge.to}-${idx}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={active ? "var(--accent)" : "var(--border)"}
                  strokeWidth={active ? 2 : 1.25}
                  strokeDasharray={active ? undefined : "4 3"}
                />
              );
            })}

            {nodes.map((node, index) => {
              const isSelected = selectedId === node.id;
              const color = CLUSTER_COLORS[node.cluster];
              return (
                <g
                  key={node.id}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                  aria-label={`${node.label}, cluster ${node.cluster}${node.metrics ? `, ${node.metrics}` : ""}`}
                  onClick={() => setSelectedId(node.id)}
                  onFocus={() => setSelectedId(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedId(node.id);
                    } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                      e.preventDefault();
                      const next = nodes[(index + 1) % nodes.length];
                      if (next) setSelectedId(next.id);
                    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                      e.preventDefault();
                      const prev = nodes[(index - 1 + nodes.length) % nodes.length];
                      if (prev) setSelectedId(prev.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  {isSelected && (
                    <rect
                      x={node.x - 18}
                      y={node.y - 18}
                      width="36"
                      height="36"
                      rx="2"
                      fill="none"
                      stroke="var(--focus-ring)"
                      strokeWidth="1.25"
                      strokeDasharray="3 2"
                    />
                  )}
                  <rect
                    x={node.x - 14}
                    y={node.y - 14}
                    width="28"
                    height="28"
                    rx="2"
                    fill="var(--card)"
                    stroke={color}
                    strokeWidth={isSelected ? 2.5 : 1.5}
                  />
                  <circle cx={node.x} cy={node.y} r={4} fill={color} />
                  <text
                    x={node.x}
                    y={node.y + 28}
                    textAnchor="middle"
                    fontSize="10.5"
                    fill="var(--foreground)"
                    className="font-mono"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-[11px] text-[var(--muted-foreground)]">
        {(["ast", "core", "ui", "worker"] as const).map((cluster) => (
          <span key={cluster} className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5"
              style={{ backgroundColor: CLUSTER_COLORS[cluster] }}
              aria-hidden="true"
            />
            <span>{cluster}</span>
          </span>
        ))}
      </div>

      <table className="sr-only">
        <caption>{title}</caption>
        <thead>
          <tr>
            <th>Node</th>
            <th>Cluster</th>
            <th>Metrics</th>
          </tr>
        </thead>
        <tbody>
          {nodes.map((n) => (
            <tr key={n.id}>
              <td>{n.label}</td>
              <td>{n.cluster}</td>
              <td>{n.metrics ?? "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
