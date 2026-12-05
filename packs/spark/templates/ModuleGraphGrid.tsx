"use client";

import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  Cube,
  MagnifyingGlass,
  Package,
  SortAscending,
  TreeStructure,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type StatusTone } from "./StatusBadge";

export type PackageManager = "pnpm" | "npm" | "yarn" | "spark";
export type ModuleGraphTier = "Entry" | "Packages" | "Routes" | "Chunks";

export interface FrameworkModuleItem {
  id: string;
  name: string;
  category: "Core" | "SSR" | "Edge" | "Testing";
  tier: "Official" | "Community" | "Beta";
  description: string;
  sizeKb: number;
  weeklyInstalls: number;
  dependencies: string[];
  configSnippet: string;
}

export interface ModuleGraphNode {
  id: string;
  label: string;
  path: string;
  tier: ModuleGraphTier;
  transformMs: number;
  rawKb: number;
  gzipKb: number;
  pluginId?: string;
}

export interface ModuleGraphEdge {
  from: string;
  to: string;
  tone: "mint" | "violet";
}

export interface LayeredModuleGraphProps {
  nodes?: ModuleGraphNode[];
  edges?: ModuleGraphEdge[];
  presetLabel?: string;
  showGzipSizes?: boolean;
  onToggleGzipSizes?: (next: boolean) => void;
  selectedNodeId?: string;
  onSelectNode?: (node: ModuleGraphNode) => void;
  onInspectPlugin?: (pluginId: string) => void;
  className?: string;
}

export interface ModuleGraphGridProps {
  modules?: FrameworkModuleItem[];
  graphNodes?: ModuleGraphNode[];
  graphEdges?: ModuleGraphEdge[];
  presetLabel?: string;
  packageManager?: PackageManager;
  showGzipSizes?: boolean;
  showDependencyGraph?: boolean;
  className?: string;
}

const TIER_COLUMNS: readonly {
  index: 0 | 1 | 2 | 3;
  code: string;
  title: string;
  tier: ModuleGraphTier;
}[] = [
  { index: 0, code: "01", title: "ENTRY", tier: "Entry" },
  { index: 1, code: "02", title: "PACKAGES", tier: "Packages" },
  { index: 2, code: "03", title: "ROUTES", tier: "Routes" },
  { index: 3, code: "04", title: "CHUNKS", tier: "Chunks" },
];

const DEFAULT_GRAPH_NODES: ModuleGraphNode[] = [
  {
    id: "entry",
    label: "entry-server.ts",
    path: "src/entry-server.ts",
    tier: "Entry",
    transformMs: 12,
    rawKb: 19.6,
    gzipKb: 6.2,
  },
  {
    id: "router",
    label: "@spark/router",
    path: "node_modules/@spark/router",
    tier: "Packages",
    transformMs: 16,
    rawKb: 18.4,
    gzipKb: 5.8,
    pluginId: "router",
  },
  {
    id: "hydrate",
    label: "@spark/island-hydrate",
    path: "node_modules/@spark/island-hydrate",
    tier: "Packages",
    transformMs: 11,
    rawKb: 9.4,
    gzipKb: 2.9,
    pluginId: "island-hydrate",
  },
  {
    id: "home",
    label: "routes/home.tsx",
    path: "src/routes/home.tsx",
    tier: "Routes",
    transformMs: 14,
    rawKb: 26.8,
    gzipKb: 8.1,
  },
  {
    id: "api",
    label: "loaders/metrics.ts",
    path: "src/loaders/metrics.ts",
    tier: "Routes",
    transformMs: 10,
    rawKb: 15.2,
    gzipKb: 4.9,
  },
  {
    id: "server",
    label: "dist/server.mjs",
    path: "dist/server/stream.mjs",
    tier: "Chunks",
    transformMs: 24,
    rawKb: 72.4,
    gzipKb: 23.6,
  },
  {
    id: "client",
    label: "dist/islands.js",
    path: "dist/client/islands.js",
    tier: "Chunks",
    transformMs: 18,
    rawKb: 41.8,
    gzipKb: 14.8,
  },
];

const DEFAULT_GRAPH_EDGES: ModuleGraphEdge[] = [
  { from: "entry", to: "router", tone: "mint" },
  { from: "entry", to: "hydrate", tone: "violet" },
  { from: "router", to: "home", tone: "mint" },
  { from: "router", to: "api", tone: "mint" },
  { from: "home", to: "server", tone: "mint" },
  { from: "api", to: "server", tone: "violet" },
  { from: "hydrate", to: "client", tone: "violet" },
];

const DEFAULT_MODULES: FrameworkModuleItem[] = [
  {
    id: "edge-ssr",
    name: "@spark/edge-ssr",
    category: "Edge",
    tier: "Official",
    description:
      "Streaming HTML renderer with zero-cold-start edge worker manifests and route chunk preloading.",
    sizeKb: 4.2,
    weeklyInstalls: 842000,
    dependencies: ["@spark/runtime", "@spark/router"],
    configSnippet: `import { edgeSsr } from "@spark/edge-ssr";\n\nexport default {\n  plugins: [edgeSsr({ streaming: true, regions: "global" })],\n};`,
  },
  {
    id: "router",
    name: "@spark/router",
    category: "Core",
    tier: "Official",
    description:
      "Type-safe file-system router with parallel data loaders and prefetched layout segments.",
    sizeKb: 5.8,
    weeklyInstalls: 1240000,
    dependencies: ["@spark/runtime"],
    configSnippet: `import { fileRouter } from "@spark/router";\n\nexport default {\n  plugins: [fileRouter({ dir: "src/routes", typedLinks: true })],\n};`,
  },
  {
    id: "compiler-ts",
    name: "@spark/compiler-ts",
    category: "Core",
    tier: "Official",
    description:
      "Parallel TypeScript and JSX transformer with isolated declarations and instant source maps.",
    sizeKb: 3.1,
    weeklyInstalls: 1580000,
    dependencies: ["@spark/graph-core"],
    configSnippet: `import { tsCompiler } from "@spark/compiler-ts";\n\nexport default {\n  plugins: [tsCompiler({ target: "es2024", sourcemaps: true })],\n};`,
  },
  {
    id: "island-hydrate",
    name: "@spark/island-hydrate",
    category: "SSR",
    tier: "Official",
    description:
      "Selective client hydration for interactive islands triggered on viewport intersection or idle.",
    sizeKb: 2.9,
    weeklyInstalls: 495000,
    dependencies: ["@spark/runtime", "@spark/edge-ssr"],
    configSnippet: `import { islandHydrate } from "@spark/island-hydrate";\n\nexport default {\n  plugins: [islandHydrate({ strategy: "visible" })],\n};`,
  },
  {
    id: "test-runner",
    name: "@spark/test-runner",
    category: "Testing",
    tier: "Official",
    description:
      "Module-graph-aware unit and browser test runner sharing your exact spark.config.ts pipeline.",
    sizeKb: 6.4,
    weeklyInstalls: 718000,
    dependencies: ["@spark/graph-core", "@spark/compiler-ts"],
    configSnippet: `import { testRunner } from "@spark/test-runner";\n\nexport default {\n  plugins: [testRunner({ coverage: "v8", watch: true })],\n};`,
  },
  {
    id: "image-pipeline",
    name: "@northstar/image-opt",
    category: "Edge",
    tier: "Beta",
    description:
      "Build-time AVIF and WebP responsive srcset generator with deterministic content hashes.",
    sizeKb: 3.7,
    weeklyInstalls: 164000,
    dependencies: ["@spark/graph-core"],
    configSnippet: `import { imageOpt } from "@northstar/image-opt";\n\nexport default {\n  plugins: [imageOpt({ formats: ["avif", "webp"] })],\n};`,
  },
];

const CATEGORIES = ["All", "Core", "SSR", "Edge", "Testing"] as const;

function tierIndexFor(tier: ModuleGraphTier): 0 | 1 | 2 | 3 {
  if (tier === "Entry") return 0;
  if (tier === "Packages") return 1;
  if (tier === "Routes") return 2;
  return 3;
}

function renderUnclippedModuleName(label: string): ReactNode {
  const parts = label.split("/");
  if (parts.length <= 1) return label;
  return parts.map((segment, index) => (
    <span key={`${segment}-${index}`}>
      {index > 0 ? (
        <>
          /<wbr />
        </>
      ) : null}
      {segment}
    </span>
  ));
}

function installCommandFor(pkg: string, pm: PackageManager): string {
  if (pm === "npm") return `npm install ${pkg}`;
  if (pm === "yarn") return `yarn add ${pkg}`;
  if (pm === "spark") return `spark add ${pkg}`;
  return `pnpm add ${pkg}`;
}

function formatInstalls(count: number): string {
  if (count >= 1000000) return `${(count / 1000000).toFixed(2)}M/wk`;
  return `${Math.round(count / 1000)}k/wk`;
}

function tierTone(tier: FrameworkModuleItem["tier"]): StatusTone {
  if (tier === "Official") return "mint";
  if (tier === "Beta") return "violet";
  return "sky";
}

function graphTierBadgeTone(tier: ModuleGraphTier): StatusTone {
  if (tier === "Entry") return "mint";
  if (tier === "Packages") return "violet";
  if (tier === "Chunks") return "sky";
  return "neutral";
}

export function LayeredModuleGraph({
  nodes = DEFAULT_GRAPH_NODES,
  edges = DEFAULT_GRAPH_EDGES,
  presetLabel = "SSR",
  showGzipSizes,
  onToggleGzipSizes,
  selectedNodeId,
  onSelectNode,
  onInspectPlugin,
  className = "",
}: LayeredModuleGraphProps) {
  const [internalSelectedId, setInternalSelectedId] = useState<string>(
    nodes[0]?.id ?? "entry",
  );
  const [internalGzip, setInternalGzip] = useState<boolean>(
    showGzipSizes ?? true,
  );

  const isGzip = showGzipSizes ?? internalGzip;
  const activeNodeId = selectedNodeId ?? internalSelectedId;
  const activeNode = useMemo(
    () => nodes.find((n) => n.id === activeNodeId) ?? nodes[0],
    [activeNodeId, nodes],
  );

  const handleSelect = (node: ModuleGraphNode) => {
    setInternalSelectedId(node.id);
    onSelectNode?.(node);
  };

  const handleToggleGzip = () => {
    const next = !isGzip;
    setInternalGzip(next);
    onToggleGzipSizes?.(next);
  };

  const topology = useMemo(() => {
    const nodeTierMap = new Map<string, number>();
    const incomingCount = new Map<string, number>();
    const outgoingCount = new Map<string, number>();

    for (const node of nodes) {
      nodeTierMap.set(node.id, tierIndexFor(node.tier));
      incomingCount.set(node.id, 0);
      outgoingCount.set(node.id, 0);
    }

    const upstreamMap = new Map<string, "mint" | "violet">();
    const downstreamMap = new Map<string, "mint" | "violet">();

    for (const edge of edges) {
      outgoingCount.set(edge.from, (outgoingCount.get(edge.from) ?? 0) + 1);
      incomingCount.set(edge.to, (incomingCount.get(edge.to) ?? 0) + 1);
      if (activeNode && edge.to === activeNode.id) {
        upstreamMap.set(edge.from, edge.tone);
      }
      if (activeNode && edge.from === activeNode.id) {
        downstreamMap.set(edge.to, edge.tone);
      }
    }

    const columns = TIER_COLUMNS.map((col) => {
      const colNodes = nodes.filter((n) => n.tier === col.tier);
      const totalMs = colNodes.reduce((sum, n) => sum + n.transformMs, 0);
      const hasActive = activeNode
        ? colNodes.some((n) => n.id === activeNode.id)
        : false;
      return { ...col, nodes: colNodes, totalMs, hasActive };
    });

    const gutters = ([0, 1, 2] as const).map((gIdx) => {
      const crossing = edges.filter((edge) => {
        const fromTier = nodeTierMap.get(edge.from) ?? 0;
        const toTier = nodeTierMap.get(edge.to) ?? 3;
        return fromTier <= gIdx && toTier >= gIdx + 1;
      });
      const activeCrossing = activeNode
        ? crossing.filter(
            (edge) => edge.from === activeNode.id || edge.to === activeNode.id,
          )
        : [];
      const hasMint = activeCrossing.some((edge) => edge.tone === "mint");
      const hasViolet = activeCrossing.some((edge) => edge.tone === "violet");
      const tone: "idle" | "mint" | "violet" | "both" =
        hasMint && hasViolet
          ? "both"
          : hasMint
            ? "mint"
            : hasViolet
              ? "violet"
              : "idle";
      const isPassThrough =
        activeCrossing.length > 0 &&
        activeCrossing.every((edge) => {
          const fromTier = nodeTierMap.get(edge.from) ?? 0;
          const toTier = nodeTierMap.get(edge.to) ?? 3;
          return toTier - fromTier > 1;
        });
      return {
        index: gIdx,
        fromCode: TIER_COLUMNS[gIdx].code,
        toCode: TIER_COLUMNS[gIdx + 1].code,
        tone,
        isPassThrough,
      };
    });

    const maxMs = Math.max(...nodes.map((n) => n.transformMs), 1);
    const totalMs = nodes.reduce((sum, n) => sum + n.transformMs, 0);

    return {
      columns,
      gutters,
      upstreamMap,
      downstreamMap,
      upstreamNodes: nodes.filter((n) => upstreamMap.has(n.id)),
      downstreamNodes: nodes.filter((n) => downstreamMap.has(n.id)),
      incomingCount,
      outgoingCount,
      maxMs,
      totalMs,
    };
  }, [activeNode, edges, nodes]);

  if (!activeNode) return null;

  return (
    <div
      className={`@container sp-ruled-cell sp-tick-frame overflow-hidden rounded-[var(--radius)] ${className}`.trim()}
    >
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border)] bg-[var(--app-bg)] px-4 py-3">
        <div className="inline-flex items-center gap-2">
          <TreeStructure
            className="h-4 w-4 text-[var(--sp-mint-text)]"
            weight="regular"
            aria-hidden="true"
          />
          <span className="sp-eyebrow text-[11px]">
            Live Module Bundle Graph · {presetLabel}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="sp-mono inline-flex items-center gap-1.5 text-[11px] text-[var(--muted-foreground)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--sp-mint)]"
            />
            ESM
          </span>
          <span className="sp-mono inline-flex items-center gap-1.5 text-[11px] text-[var(--muted-foreground)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--sp-violet)]"
            />
            Plugin
          </span>
          <button
            type="button"
            aria-pressed={isGzip}
            onClick={handleToggleGzip}
            className={`sp-mono inline-flex h-6 items-center rounded-[var(--radius-xs)] border px-2 text-[11px] font-semibold transition-colors cursor-pointer ${
              isGzip
                ? "border-[var(--sp-mint-border)] bg-[var(--sp-mint-wash)] text-[var(--sp-mint-text)]"
                : "border-[var(--input)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            }`}
          >
            {isGzip ? "gzip kB" : "raw kB"}
          </button>
        </div>
      </div>

      {/* 4-Tier Layered DOM Dependency Stage */}
      <div
        className="bg-[var(--app-bg)] p-3"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--chart-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--chart-grid) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      >
        <div
          role="group"
          aria-label={`4-tier ESM module dependency graph for ${presetLabel}`}
          className="grid grid-cols-1 @[520px]:grid-cols-[minmax(0,1fr)_24px_minmax(0,1fr)] @[520px]:gap-y-2.5 @[820px]:grid-cols-[minmax(0,1fr)_20px_minmax(0,1fr)_20px_minmax(0,1fr)_20px_minmax(0,1fr)] @[820px]:gap-y-0"
        >
          {topology.columns.map((col, colIdx) => {
            const gutter =
              colIdx < topology.gutters.length ? topology.gutters[colIdx] : null;

            return (
              <Fragment key={col.code}>
                <div
                  className={`flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-sm)] border bg-[var(--background)] transition-colors ${
                    col.hasActive
                      ? "border-[var(--sp-mint-border)]"
                      : "border-[var(--border)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-2.5 py-2">
                    <span className="sp-mono inline-flex min-w-0 items-center gap-1.5 text-[11px] uppercase tracking-[0.05em]">
                      <span
                        className={`font-bold ${
                          col.hasActive
                            ? "text-[var(--sp-mint-text)]"
                            : "text-[var(--sp-violet-text)]"
                        }`}
                      >
                        {col.code}
                      </span>
                      <span className="font-semibold text-[var(--sp-ink-soft)]">
                        {col.title}
                      </span>
                    </span>
                    <span
                      className={`sp-mono shrink-0 text-[11px] ${
                        col.hasActive
                          ? "text-[var(--sp-mint-text)]"
                          : "text-[var(--muted-foreground)]"
                      }`}
                    >
                      {col.totalMs} ms
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-center gap-2 p-2">
                    {col.nodes.map((node) => {
                      const isSelected = node.id === activeNode.id;
                      const upTone = topology.upstreamMap.get(node.id);
                      const downTone = topology.downstreamMap.get(node.id);
                      const relTone = upTone ?? downTone ?? null;
                      const isDimmed = !isSelected && !relTone;
                      const barPct = Math.max(
                        16,
                        Math.round((node.transformMs / topology.maxMs) * 100),
                      );
                      const sizeKb = isGzip ? node.gzipKb : node.rawKb;
                      const inCount = topology.incomingCount.get(node.id) ?? 0;
                      const outCount = topology.outgoingCount.get(node.id) ?? 0;

                      const relTag = isSelected
                        ? "ACTIVE"
                        : upTone
                          ? "↑ IN"
                          : downTone
                            ? "↓ OUT"
                            : node.tier === "Chunks"
                              ? "EMIT"
                              : node.tier === "Entry"
                                ? "ROOT"
                                : node.tier === "Packages"
                                  ? "PKG"
                                  : "ROUTE";

                      const degreeLabel =
                        inCount > 0 && outCount > 0
                          ? `${inCount}→${outCount}`
                          : outCount > 0
                            ? `→${outCount}`
                            : `${inCount}→`;

                      const cardToneClass = isSelected
                        ? "border-[var(--sp-mint)] bg-[var(--popover)] ring-1 ring-[var(--sp-mint-border)]"
                        : relTone === "mint"
                          ? "border-[var(--sp-mint-border)] border-l-2 border-l-[var(--sp-mint)] bg-[var(--popover)]"
                          : relTone === "violet"
                            ? "border-[var(--sp-violet-border)] border-l-2 border-l-[var(--sp-violet)] bg-[var(--popover)]"
                            : node.tier === "Packages"
                              ? "border-[var(--sp-violet-border)] bg-[var(--surface)]"
                              : "border-[var(--input)] bg-[var(--surface)]";

                      const ledClass = isSelected
                        ? "bg-[var(--sp-mint)] ring-2 ring-[var(--sp-mint-wash)]"
                        : relTone === "mint"
                          ? "bg-[var(--sp-mint)]"
                          : relTone === "violet"
                            ? "bg-[var(--sp-violet)]"
                            : node.tier === "Packages"
                              ? "bg-[var(--sp-violet)] opacity-60"
                              : node.tier === "Chunks"
                                ? "bg-[var(--sp-sky)] opacity-60"
                                : "bg-[var(--sp-mint)] opacity-60";

                      const accentTextClass =
                        isSelected || relTone === "mint"
                          ? "text-[var(--sp-mint-text)]"
                          : relTone === "violet"
                            ? "text-[var(--sp-violet-text)]"
                            : "text-[var(--muted-foreground)]";

                      const barBackground = isSelected
                        ? "var(--sp-bar-spark)"
                        : relTone === "mint"
                          ? "var(--sp-mint)"
                          : relTone === "violet"
                            ? "var(--sp-violet)"
                            : "var(--sp-bar-legacy)";

                      return (
                        <button
                          key={node.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleSelect(node)}
                          className={`flex w-full min-w-0 flex-col gap-1.5 rounded-[var(--radius-sm)] border p-2.5 text-left shadow-[var(--sp-inset-rim)] transition-all cursor-pointer hover:border-[var(--sp-violet-border)] hover:bg-[var(--popover)] ${cardToneClass} ${
                            isDimmed
                              ? "opacity-45 hover:opacity-100 focus-visible:opacity-100"
                              : "opacity-100"
                          }`}
                        >
                          <span className="flex w-full items-center justify-between gap-1.5">
                            <span className="inline-flex items-center gap-1.5">
                              <span
                                aria-hidden="true"
                                className={`h-1.5 w-1.5 shrink-0 rounded-full ${ledClass}`}
                              />
                              <span
                                className={`sp-mono text-[11px] font-semibold tracking-[0.04em] ${accentTextClass}`}
                              >
                                {relTag}
                              </span>
                            </span>
                            <span
                              className={`sp-mono shrink-0 text-[11px] font-semibold ${
                                isSelected || relTone
                                  ? accentTextClass
                                  : "text-[var(--sp-ink-soft)]"
                              }`}
                            >
                              {node.transformMs} ms
                            </span>
                          </span>

                          <span className="block break-words text-[12.5px] font-semibold leading-[1.3] tracking-[-0.015em] text-[var(--foreground)]">
                            {renderUnclippedModuleName(node.label)}
                          </span>

                          <span
                            aria-hidden="true"
                            className="block h-1 w-full overflow-hidden rounded-[2px] bg-[var(--sp-meter-track)]"
                          >
                            <span
                              className="sp-hmr-bar block h-full rounded-[2px]"
                              style={{
                                width: `${barPct}%`,
                                background: barBackground,
                              }}
                            />
                          </span>

                          <span className="sp-mono flex w-full items-center justify-between gap-1.5 text-[11px] text-[var(--muted-foreground)]">
                            <span className="text-[var(--sp-ink-soft)]">
                              {sizeKb.toFixed(1)} kB {isGzip ? "gzip" : "raw"}
                            </span>
                            <span>{degreeLabel}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {gutter ? (
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none relative flex items-center justify-center ${
                      gutter.index === 1
                        ? "h-6 @[520px]:col-span-full @[520px]:h-6 @[820px]:col-span-1 @[820px]:h-auto"
                        : "h-6 @[520px]:h-auto"
                    }`}
                  >
                    <span
                      className={
                        gutter.isPassThrough
                          ? "h-full w-0 border-l-2 border-dashed @[520px]:h-0 @[520px]:w-full @[520px]:border-l-0 @[520px]:border-t-2"
                          : "h-full w-0.5 @[520px]:h-0.5 @[520px]:w-full"
                      }
                      style={
                        gutter.isPassThrough
                          ? {
                              borderColor:
                                gutter.tone === "violet"
                                  ? "var(--sp-violet)"
                                  : "var(--sp-mint)",
                            }
                          : {
                              background:
                                gutter.tone === "both"
                                  ? "var(--sp-bar-spark)"
                                  : gutter.tone === "mint"
                                    ? "var(--sp-mint-border)"
                                    : gutter.tone === "violet"
                                      ? "var(--sp-violet-border)"
                                      : "var(--input)",
                            }
                      }
                    />
                    <span
                      className={`absolute inline-flex items-center justify-center gap-1 rounded-full border bg-[var(--surface)] ${
                        gutter.index === 1
                          ? "h-5 w-5 @[520px]:h-5 @[520px]:w-auto @[520px]:px-2 @[820px]:h-[18px] @[820px]:w-[18px] @[820px]:px-0"
                          : "h-[18px] w-[18px]"
                      } ${
                        gutter.tone === "mint" || gutter.tone === "both"
                          ? "border-[var(--sp-mint)] bg-[var(--popover)] text-[var(--sp-mint-text)]"
                          : gutter.tone === "violet"
                            ? "border-[var(--sp-violet)] bg-[var(--popover)] text-[var(--sp-violet-text)]"
                            : "border-[var(--input)] text-[var(--muted-foreground)]"
                      }`}
                    >
                      {gutter.index === 1 ? (
                        <span className="sp-mono hidden text-[11px] font-semibold @[520px]:inline @[820px]:hidden">
                          {gutter.fromCode}→{gutter.toCode}
                        </span>
                      ) : null}
                      <ArrowRight
                        className={`h-2.5 w-2.5 shrink-0 ${
                          gutter.index === 1
                            ? "hidden @[820px]:inline-flex"
                            : "hidden @[520px]:inline-flex"
                        }`}
                        weight="bold"
                      />
                      <ArrowDown
                        className={`h-2.5 w-2.5 shrink-0 ${
                          gutter.index === 1
                            ? "inline-flex @[820px]:hidden"
                            : "inline-flex @[520px]:hidden"
                        }`}
                        weight="bold"
                      />
                    </span>
                  </div>
                ) : null}
              </Fragment>
            );
          })}
        </div>
      </div>

      {/* Selected Node Inspector & Active Dependency Trace Strip */}
      <div
        aria-live="polite"
        className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3"
      >
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <StatusBadge tone={graphTierBadgeTone(activeNode.tier)} size="sm">
            {activeNode.tier}
          </StatusBadge>
          <span className="sp-mono text-xs font-semibold text-[var(--foreground)]">
            {activeNode.path}
          </span>
          <span className="sp-mono text-[11px] text-[var(--sp-mint-text)]">
            {activeNode.transformMs} ms
          </span>
          <span className="sp-mono text-[11px] text-[var(--muted-foreground)]">
            ·{" "}
            {(isGzip ? activeNode.gzipKb : activeNode.rawKb).toFixed(1)} kB{" "}
            {isGzip ? "gzip" : "raw"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {topology.upstreamNodes.map((up) => (
            <button
              key={`in-${up.id}`}
              type="button"
              onClick={() => handleSelect(up)}
              className={`sp-mono rounded-[var(--radius-xs)] border bg-[var(--app-bg)] px-2 py-0.5 text-[11px] transition-colors cursor-pointer hover:bg-[var(--secondary)] ${
                topology.upstreamMap.get(up.id) === "violet"
                  ? "border-[var(--sp-violet-border)] text-[var(--sp-violet-text)]"
                  : "border-[var(--sp-mint-border)] text-[var(--sp-mint-text)]"
              }`}
            >
              ← {up.label}
            </button>
          ))}

          {topology.downstreamNodes.map((down) => (
            <button
              key={`out-${down.id}`}
              type="button"
              onClick={() => handleSelect(down)}
              className={`sp-mono rounded-[var(--radius-xs)] border bg-[var(--app-bg)] px-2 py-0.5 text-[11px] transition-colors cursor-pointer hover:bg-[var(--secondary)] ${
                topology.downstreamMap.get(down.id) === "violet"
                  ? "border-[var(--sp-violet-border)] text-[var(--sp-violet-text)]"
                  : "border-[var(--sp-mint-border)] text-[var(--sp-mint-text)]"
              }`}
            >
              → {down.label}
            </button>
          ))}

          {activeNode.pluginId && onInspectPlugin ? (
            <button
              type="button"
              onClick={() => onInspectPlugin(activeNode.pluginId!)}
              className="sp-btn-outline h-6 px-2 text-[11px] cursor-pointer"
            >
              <span>Inspect config</span>
              <ArrowRight className="h-3 w-3" weight="regular" aria-hidden="true" />
            </button>
          ) : null}

          <span className="sp-mono pl-1 text-[11px] text-[var(--muted-foreground)]">
            {nodes.length} nodes · {topology.totalMs} ms
          </span>
        </div>
      </div>
    </div>
  );
}

export function ModuleGraphGrid({
  modules = DEFAULT_MODULES,
  graphNodes = DEFAULT_GRAPH_NODES,
  graphEdges = DEFAULT_GRAPH_EDGES,
  presetLabel = "SSR",
  packageManager = "pnpm",
  showGzipSizes = true,
  showDependencyGraph = true,
  className = "",
}: ModuleGraphGridProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [sortBy, setSortBy] = useState<"installs" | "size">("installs");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [inspected, setInspected] = useState<FrameworkModuleItem | null>(null);
  const [gzipEnabled, setGzipEnabled] = useState(showGzipSizes);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const visibleModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return modules
      .filter((mod) => (category === "All" ? true : mod.category === category))
      .filter(
        (mod) =>
          !q ||
          mod.name.toLowerCase().includes(q) ||
          mod.description.toLowerCase().includes(q) ||
          mod.category.toLowerCase().includes(q),
      )
      .sort((a, b) =>
        sortBy === "installs"
          ? b.weeklyInstalls - a.weeklyInstalls
          : a.sizeKb - b.sizeKb,
      );
  }, [modules, query, category, sortBy]);

  useEffect(() => {
    if (!inspected) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setInspected(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [inspected]);

  const handleCopy = (mod: FrameworkModuleItem) => {
    const cmd = installCommandFor(mod.name, packageManager);
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(cmd);
    }
    setCopiedId(mod.id);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === mod.id ? null : curr));
    }, 1800);
  };

  const handleInspectPluginById = (pluginId: string) => {
    const found = modules.find((m) => m.id === pluginId);
    if (found) setInspected(found);
  };

  return (
    <section
      aria-label="Module graph directory"
      className={`space-y-4 ${className}`.trim()}
    >
      {showDependencyGraph ? (
        <LayeredModuleGraph
          nodes={graphNodes}
          edges={graphEdges}
          presetLabel={presetLabel}
          showGzipSizes={gzipEnabled}
          onToggleGzipSizes={setGzipEnabled}
          onInspectPlugin={handleInspectPluginById}
        />
      ) : null}

      <div className="flex flex-col gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <MagnifyingGlass
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]"
            weight="regular"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules, loaders, or adapters..."
            aria-label="Search framework modules"
            className="h-9 w-full rounded-[var(--radius-sm)] border border-[var(--input)] bg-[var(--background)] pl-9 pr-3 text-[13px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none focus:border-[var(--primary)]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label="Module categories"
            className="flex flex-wrap items-center gap-1"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "sp-pill-snap bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              setSortBy((prev) => (prev === "installs" ? "size" : "installs"))
            }
            className="inline-flex h-8 items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] px-2.5 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <SortAscending
              className="h-3.5 w-3.5"
              weight="regular"
              aria-hidden="true"
            />
            <span>{sortBy === "installs" ? "Most installed" : "Smallest kB"}</span>
          </button>
        </div>
      </div>

      {visibleModules.length === 0 ? (
        <div className="sp-ruled-cell flex flex-col items-center gap-3 rounded-[var(--radius)] px-6 py-12 text-center">
          <Package
            className="h-8 w-8 text-[var(--muted-foreground)] opacity-60"
            weight="regular"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-[var(--foreground)]">
              No matching modules
            </h3>
            <p className="text-xs text-[var(--muted-foreground)]">
              Clear your search query or category filter to inspect all framework
              plugins.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="sp-btn-outline h-8 px-3 text-xs cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleModules.map((mod) => {
            const isCopied = copiedId === mod.id;
            return (
              <article
                key={mod.id}
                className="sp-ruled-cell flex flex-col justify-between rounded-[var(--radius)] p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--app-bg)] text-[var(--sp-violet-text)]">
                        <Cube
                          className="h-4 w-4"
                          weight="regular"
                          aria-hidden="true"
                        />
                      </span>
                      <div className="min-w-0">
                        <h3 className="sp-mono truncate text-[13px] font-semibold text-[var(--foreground)]">
                          {mod.name}
                        </h3>
                        <span className="text-[11px] text-[var(--muted-foreground)]">
                          {mod.category}
                        </span>
                      </div>
                    </div>
                    <StatusBadge tone={tierTone(mod.tier)} size="sm">
                      {mod.tier}
                    </StatusBadge>
                  </div>

                  <p className="text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                    {mod.description}
                  </p>
                </div>

                <div className="mt-4 space-y-3 border-t border-dashed border-[var(--border)] pt-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="sp-mono text-[var(--muted-foreground)]">
                      {formatInstalls(mod.weeklyInstalls)}
                    </span>
                    <span className="sp-mono text-[var(--sp-mint-text)]">
                      {mod.sizeKb.toFixed(1)} kB gzip
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(mod)}
                      className="inline-flex h-8 items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] px-2.5 text-xs text-[var(--foreground)] hover:bg-[var(--secondary)] cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-[var(--sp-mint-text)]"
                            weight="bold"
                            aria-hidden="true"
                          />
                          <span className="sp-pill-snap text-[var(--sp-mint-text)]">
                            Copied
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy
                            className="h-3.5 w-3.5 text-[var(--muted-foreground)]"
                            weight="regular"
                            aria-hidden="true"
                          />
                          <span className="sp-mono text-[11px]">
                            {packageManager} add
                          </span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setInspected(mod)}
                      className="inline-flex h-8 items-center gap-1 text-xs font-medium text-[var(--sp-violet-text)] hover:underline cursor-pointer"
                    >
                      <span>Inspect</span>
                      <ArrowRight
                        className="h-3.5 w-3.5"
                        weight="regular"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {inspected ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Inspect ${inspected.name}`}
          className="fixed inset-0 z-40 flex items-center justify-end bg-[var(--backdrop)] backdrop-blur-xs"
          onClick={() => setInspected(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-[440px] flex-col border-l border-[var(--input)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--sp-shadow-overlay)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
              <div className="space-y-0.5">
                <div className="sp-mono text-sm font-semibold text-[var(--foreground)]">
                  {inspected.name}
                </div>
                <div className="text-xs text-[var(--muted-foreground)]">
                  {inspected.category} module · {inspected.sizeKb.toFixed(1)} kB
                  gzipped
                </div>
              </div>
              <button
                type="button"
                aria-label="Close module inspector"
                onClick={() => setInspected(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--secondary)] text-[var(--foreground)] cursor-pointer"
              >
                <X className="h-4 w-4" weight="regular" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              <p className="text-sm leading-relaxed text-[var(--sp-ink-soft)]">
                {inspected.description}
              </p>

              <div className="space-y-2">
                <div className="sp-eyebrow flex items-center gap-1.5 text-[11px]">
                  <TreeStructure
                    className="h-3.5 w-3.5"
                    weight="regular"
                    aria-hidden="true"
                  />
                  <span>Module Graph Edges</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {inspected.dependencies.map((dep) => (
                    <span
                      key={dep}
                      className="sp-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 text-xs text-[var(--foreground)]"
                    >
                      {dep}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="sp-eyebrow text-[11px]">Install Command</div>
                <div className="flex items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--app-bg)] px-3 py-2.5">
                  <code className="sp-mono truncate text-xs text-[var(--sp-mint-text)]">
                    {installCommandFor(inspected.name, packageManager)}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy(inspected)}
                    className="shrink-0 rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-[11px] text-[var(--foreground)] cursor-pointer"
                  >
                    {copiedId === inspected.id ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="sp-eyebrow text-[11px]">spark.config.ts</div>
                <pre className="sp-mono overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--app-bg)] p-3.5 text-xs leading-relaxed text-[var(--foreground)]">
                  <code>{inspected.configSnippet}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
