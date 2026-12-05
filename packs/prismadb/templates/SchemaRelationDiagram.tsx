"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Key,
  LinkSimple,
  Table,
  TreeStructure,
  X,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface SchemaField {
  name: string;
  type: string;
  badge?: "@id" | "@unique" | "FK" | "index";
  relationTo?: string;
}

export interface SchemaModel {
  id: string;
  name: string;
  tableName?: string;
  rowCount: string;
  latencyMs?: number;
  cardinality: "1:N" | "1:1" | "Indexed";
  fields: SchemaField[];
}

export interface SchemaRelationEdge {
  id: string;
  from: string;
  to: string;
  cardinality: "1:N" | "1:1";
  pkField: string;
  fkField: string;
  sourceField?: string;
  onDelete?: "CASCADE" | "RESTRICT" | "SET NULL";
  tone: "teal" | "indigo";
}

export interface SchemaRelationDiagramProps {
  models?: SchemaModel[];
  edges?: SchemaRelationEdge[];
  onSelectModel?: (modelId: string) => void;
  onSelectEdge?: (edgeId: string | null) => void;
}

const DEFAULT_MODELS: SchemaModel[] = [
  {
    id: "organization",
    name: "Organization",
    tableName: "organizations",
    rowCount: "14,280 rows",
    latencyMs: 2.8,
    cardinality: "1:N",
    fields: [
      { name: "id", type: "String", badge: "@id" },
      { name: "slug", type: "String", badge: "@unique" },
      { name: "planTier", type: "PlanTier", badge: "index" },
      { name: "workspaces", type: "Workspace[]", relationTo: "workspace" },
      { name: "auditEvents", type: "AuditEvent[]", relationTo: "audit-event" },
    ],
  },
  {
    id: "workspace",
    name: "Workspace",
    tableName: "workspaces",
    rowCount: "48,910 rows",
    latencyMs: 3.4,
    cardinality: "1:N",
    fields: [
      { name: "id", type: "String", badge: "@id" },
      { name: "orgId", type: "String", badge: "FK", relationTo: "organization" },
      { name: "region", type: "RegionCode", badge: "index" },
      { name: "invoices", type: "Invoice[]", relationTo: "invoice" },
    ],
  },
  {
    id: "invoice",
    name: "Invoice",
    tableName: "invoices",
    rowCount: "612,400 rows",
    latencyMs: 2.3,
    cardinality: "Indexed",
    fields: [
      { name: "id", type: "String", badge: "@id" },
      { name: "workspaceId", type: "String", badge: "FK", relationTo: "workspace" },
      { name: "amountCents", type: "Int", badge: "index" },
      { name: "auditEvent", type: "AuditEvent?", relationTo: "audit-event" },
    ],
  },
  {
    id: "audit-event",
    name: "AuditEvent",
    tableName: "audit_events",
    rowCount: "1.84M rows",
    latencyMs: 4.1,
    cardinality: "1:1",
    fields: [
      { name: "id", type: "String", badge: "@id" },
      { name: "orgId", type: "String", badge: "FK", relationTo: "organization" },
      { name: "invoiceId", type: "String", badge: "@unique", relationTo: "invoice" },
      { name: "recordedAt", type: "DateTime" },
    ],
  },
];

const DEFAULT_EDGES: SchemaRelationEdge[] = [
  {
    id: "org-ws",
    from: "organization",
    to: "workspace",
    cardinality: "1:N",
    pkField: "id",
    fkField: "orgId",
    sourceField: "workspaces",
    onDelete: "RESTRICT",
    tone: "teal",
  },
  {
    id: "ws-inv",
    from: "workspace",
    to: "invoice",
    cardinality: "1:N",
    pkField: "id",
    fkField: "workspaceId",
    sourceField: "invoices",
    onDelete: "CASCADE",
    tone: "indigo",
  },
  {
    id: "inv-audit",
    from: "invoice",
    to: "audit-event",
    cardinality: "1:1",
    pkField: "id",
    fkField: "invoiceId",
    sourceField: "auditEvent",
    onDelete: "SET NULL",
    tone: "teal",
  },
  {
    id: "org-audit",
    from: "organization",
    to: "audit-event",
    cardinality: "1:N",
    pkField: "id",
    fkField: "orgId",
    sourceField: "auditEvents",
    onDelete: "RESTRICT",
    tone: "indigo",
  },
];

/**
 * DOM-first interactive Prismadb entity-relation canvas rendered over drafting grain.
 * Pairs a clickable Active Relation Graph Bar with linked DOM model cards that highlight
 * source/target models and exact PK/FK field rows with zero colliding SVG curves.
 */
export function SchemaRelationDiagram({
  models = DEFAULT_MODELS,
  edges = DEFAULT_EDGES,
  onSelectModel,
  onSelectEdge,
}: SchemaRelationDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(
    models[1]?.id ?? models[0]?.id ?? "organization",
  );
  const [activeEdgeId, setActiveEdgeId] = useState<string | null>(null);
  const [filterKind, setFilterKind] = useState<"All" | "1:N" | "1:1" | "Indexed">("All");
  const [copied, setCopied] = useState(false);

  const modelNameById = useMemo(() => {
    const map = new Map<string, string>();
    for (const model of models) {
      map.set(model.id, model.name);
    }
    return map;
  }, [models]);

  const visibleModels = useMemo(
    () =>
      filterKind === "All"
        ? models
        : models.filter((m) => m.cardinality === filterKind),
    [models, filterKind],
  );

  const visibleModelIds = useMemo(
    () => new Set(visibleModels.map((m) => m.id)),
    [visibleModels],
  );

  const activeModel = useMemo(
    () => models.find((m) => m.id === selectedId) ?? models[0],
    [models, selectedId],
  );

  const activeEdge = useMemo(
    () => edges.find((edge) => edge.id === activeEdgeId) ?? null,
    [edges, activeEdgeId],
  );

  const activeEdgesForHighlight = useMemo(() => {
    if (activeEdge) return [activeEdge];
    if (!activeModel) return [];
    return edges.filter(
      (edge) => edge.from === activeModel.id || edge.to === activeModel.id,
    );
  }, [activeEdge, activeModel, edges]);

  const handleSelectRelationChip = (edge: SchemaRelationEdge) => {
    if (activeEdgeId === edge.id) {
      setActiveEdgeId(null);
      onSelectEdge?.(null);
      return;
    }
    setActiveEdgeId(edge.id);
    setSelectedId(edge.to);
    onSelectEdge?.(edge.id);
    onSelectModel?.(edge.to);
    if (
      filterKind !== "All" &&
      (!visibleModelIds.has(edge.from) || !visibleModelIds.has(edge.to))
    ) {
      setFilterKind("All");
    }
  };

  const handleSelectModel = (modelId: string) => {
    setActiveEdgeId(null);
    setSelectedId(modelId);
    onSelectEdge?.(null);
    onSelectModel?.(modelId);
  };

  const handleFilterChange = (kind: "All" | "1:N" | "1:1" | "Indexed") => {
    setFilterKind(kind);
    setActiveEdgeId(null);
    onSelectEdge?.(null);
    if (kind !== "All") {
      const matching = models.filter((m) => m.cardinality === kind);
      if (matching.length > 0 && !matching.some((m) => m.id === selectedId)) {
        setSelectedId(matching[0].id);
        onSelectModel?.(matching[0].id);
      }
    }
  };

  const schemaSnippet = activeModel
    ? [
        `model ${activeModel.name} {`,
        ...activeModel.fields.map(
          (f) =>
            `  ${f.name.padEnd(14)} ${f.type}${
              f.badge === "@id"
                ? " @id @default(cuid())"
                : f.badge === "@unique"
                  ? " @unique"
                  : ""
            }`,
        ),
        `}`,
      ].join("\n")
    : "";

  const handleCopy = async () => {
    if (!schemaSnippet) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(schemaSnippet);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-label="Schema entity relation diagram"
      className="pm-card overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--pm-teal-border)] bg-[var(--pm-teal-wash)] text-[var(--primary)]">
            <TreeStructure className="h-4 w-4" weight="bold" aria-hidden="true" />
          </span>
          <div>
            <h2 className="pm-display text-[16px] font-semibold text-[var(--foreground)]">
              Schema Relation Graph
            </h2>
            <p className="pm-mono text-[11px] text-[var(--muted-foreground)]">
              schema.pmdb · {models.length} models · {edges.length} typed foreign keys
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Filter models by relation type"
            className="inline-flex rounded-full border border-[var(--border)] bg-[var(--pm-surface-subtle)] p-0.5"
          >
            {(["All", "1:N", "1:1", "Indexed"] as const).map((kind) => {
              const active = filterKind === kind;
              return (
                <button
                  key={kind}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleFilterChange(kind)}
                  className={`pm-mono rounded-full px-2.5 py-1 text-[11px] transition-colors ${
                    active
                      ? "bg-[var(--surface)] font-semibold text-[var(--foreground)] shadow-xs"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {kind}
                </button>
              );
            })}
          </div>

          <StatusBadge status="synced" label="Types Generated" compact />
        </div>
      </div>

      {/* DOM-First Interactive Foreign-Key Relation Strip + Linked Model Cards */}
      <div className="pm-drafting-grain border-b border-[var(--border)] px-4 py-5">
        <div
          role="region"
          aria-label="Active foreign-key relations"
          className="mb-4 overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--pm-surface-subtle)] px-3.5 py-2.5">
            <div className="pm-mono inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.04em] text-[var(--pm-ink-secondary)]">
              <LinkSimple
                className="h-3.5 w-3.5 text-[var(--highlight)]"
                weight="bold"
                aria-hidden="true"
              />
              <span>ACTIVE RELATION GRAPH · {edges.length} FOREIGN KEYS</span>
            </div>

            <div
              className="pm-mono flex flex-wrap items-center gap-2 text-[11px] text-[var(--muted-foreground)]"
              aria-live="polite"
            >
              {activeEdge ? (
                <>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[var(--pm-indigo-border)] bg-[var(--pm-indigo-wash)] px-2.5 py-0.5 font-semibold text-[var(--foreground)]">
                    <span>
                      {modelNameById.get(activeEdge.from) ?? activeEdge.from}.
                      {activeEdge.pkField}
                    </span>
                    <ArrowRight className="h-3 w-3" weight="bold" aria-hidden="true" />
                    <span>
                      {modelNameById.get(activeEdge.to) ?? activeEdge.to}.
                      {activeEdge.fkField}
                    </span>
                  </span>
                  {activeEdge.onDelete && (
                    <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] text-[var(--muted-foreground)]">
                      ON DELETE {activeEdge.onDelete}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveEdgeId(null);
                      onSelectEdge?.(null);
                    }}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--pm-border-strong)] bg-[var(--surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--pm-surface-hover)]"
                  >
                    <X className="h-3 w-3" weight="bold" aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                </>
              ) : (
                <span>
                  {activeModel?.name ?? "Model"} · {activeEdgesForHighlight.length}{" "}
                  linked {activeEdgesForHighlight.length === 1 ? "relation" : "relations"}
                </span>
              )}
            </div>
          </div>

          <div
            role="group"
            aria-label="Select foreign-key relation"
            className="grid grid-cols-1 gap-2 p-3 sm:grid-cols-2 xl:flex xl:flex-wrap"
          >
            {edges.map((edge) => {
              const isEdgeActive = activeEdge?.id === edge.id;
              const isEdgeConnected =
                !activeEdge &&
                Boolean(activeModel) &&
                (edge.from === activeModel?.id || edge.to === activeModel?.id);
              const isFilteredDim =
                filterKind !== "All" &&
                !visibleModelIds.has(edge.from) &&
                !visibleModelIds.has(edge.to);
              const isTeal = edge.tone === "teal";
              const fromName = modelNameById.get(edge.from) ?? edge.from;
              const toName = modelNameById.get(edge.to) ?? edge.to;

              const chipToneClasses = isEdgeActive
                ? isTeal
                  ? "border-[var(--primary)] bg-[var(--pm-teal-wash)] ring-1 ring-[var(--pm-teal-border)]"
                  : "border-[var(--highlight)] bg-[var(--pm-indigo-wash)] ring-1 ring-[var(--pm-indigo-border)]"
                : isEdgeConnected
                  ? isTeal
                    ? "border-[var(--pm-teal-border)] bg-[var(--surface)]"
                    : "border-[var(--pm-indigo-border)] bg-[var(--surface)]"
                  : "border-[var(--border)] bg-[var(--pm-surface-subtle)] hover:border-[var(--pm-border-strong)] hover:bg-[var(--pm-surface-hover)]";

              return (
                <button
                  key={edge.id}
                  type="button"
                  aria-pressed={isEdgeActive}
                  onClick={() => handleSelectRelationChip(edge)}
                  className={`inline-flex min-w-0 max-w-full flex-wrap items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 py-1.5 text-left transition-all ${chipToneClasses} ${
                    isFilteredDim ? "opacity-55 hover:opacity-100" : ""
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      isEdgeActive || isEdgeConnected
                        ? isTeal
                          ? "bg-[var(--primary)]"
                          : "bg-[var(--highlight)]"
                        : "bg-[var(--pm-border-strong)]"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="pm-display text-[12.5px] font-semibold text-[var(--foreground)]">
                    {fromName}
                  </span>
                  <span
                    className={`pm-mono rounded-full border px-1.5 py-0.5 text-[11px] font-semibold leading-none ${
                      isTeal
                        ? "border-[var(--pm-teal-border)] bg-[var(--pm-teal-wash)] text-[var(--primary)]"
                        : "border-[var(--pm-indigo-border)] bg-[var(--pm-indigo-wash)] text-[var(--highlight)]"
                    }`}
                  >
                    {edge.cardinality}
                  </span>
                  <ArrowRight
                    className={`h-3 w-3 shrink-0 ${
                      isEdgeActive || isEdgeConnected
                        ? isTeal
                          ? "text-[var(--primary)]"
                          : "text-[var(--highlight)]"
                        : "text-[var(--pm-faint)]"
                    }`}
                    weight="bold"
                    aria-hidden="true"
                  />
                  <span className="pm-display text-[12.5px] font-semibold text-[var(--foreground)]">
                    {toName}
                  </span>
                  <span
                    className={`pm-mono truncate text-[11px] ${
                      isEdgeActive
                        ? "font-semibold text-[var(--foreground)]"
                        : "text-[var(--muted-foreground)]"
                    }`}
                  >
                    · {edge.fkField}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Linked DOM Model Cards */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
          {visibleModels.map((model) => {
            const isEdgeSource = activeEdge?.from === model.id;
            const isEdgeTarget = activeEdge?.to === model.id;
            const isSelected = !activeEdge && model.id === activeModel?.id;
            const isUpstream =
              !activeEdge &&
              !isSelected &&
              Boolean(activeModel) &&
              activeEdgesForHighlight.some(
                (e) => e.from === model.id && e.to === activeModel?.id,
              );
            const isDownstream =
              !activeEdge &&
              !isSelected &&
              Boolean(activeModel) &&
              activeEdgesForHighlight.some(
                (e) => e.to === model.id && e.from === activeModel?.id,
              );
            const isRelated = isUpstream || isDownstream;

            const cardBorderClasses = isEdgeSource
              ? "border-[var(--success)] ring-2 ring-[var(--pm-emerald-wash)]"
              : isEdgeTarget
                ? "border-[var(--highlight)] ring-2 ring-[var(--pm-indigo-wash)]"
                : isSelected
                  ? "border-[var(--primary)] ring-2 ring-[var(--pm-teal-wash)]"
                  : isRelated
                    ? "border-[var(--pm-indigo-border)]"
                    : "opacity-75 hover:opacity-100";

            const roleBadge = isEdgeSource
              ? {
                  label: "PK SOURCE",
                  classes:
                    "border-[var(--pm-emerald-border)] bg-[var(--pm-emerald-wash)] text-[var(--success)]",
                }
              : isEdgeTarget
                ? {
                    label: "FK TARGET",
                    classes:
                      "border-[var(--pm-indigo-border)] bg-[var(--pm-indigo-wash)] text-[var(--highlight)]",
                  }
                : isSelected
                  ? {
                      label: "SELECTED",
                      classes:
                        "border-[var(--pm-teal-border)] bg-[var(--pm-teal-wash)] text-[var(--primary)]",
                    }
                  : isUpstream
                    ? {
                        label: "UPSTREAM",
                        classes:
                          "border-[var(--pm-emerald-border)] bg-[var(--pm-emerald-wash)] text-[var(--success)]",
                      }
                    : isDownstream
                      ? {
                          label: "DOWNSTREAM",
                          classes:
                            "border-[var(--pm-indigo-border)] bg-[var(--pm-indigo-wash)] text-[var(--highlight)]",
                        }
                      : null;

            const latencyMs = model.latencyMs ?? 3.0;
            const meterPct = Math.min(
              100,
              Math.max(20, Math.round((latencyMs / 4.8) * 100)),
            );

            return (
              <button
                key={model.id}
                type="button"
                aria-pressed={isSelected || isEdgeSource || isEdgeTarget}
                onClick={() => handleSelectModel(model.id)}
                className={`pm-card pm-card-interactive flex min-w-0 flex-col p-3.5 text-left ${cardBorderClasses}`}
              >
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2.5">
                  <span className="inline-flex min-w-0 items-center gap-1.5">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        isSelected || isEdgeSource
                          ? "pm-pulse-dot bg-[var(--primary)]"
                          : isEdgeTarget
                            ? "pm-pulse-dot bg-[var(--highlight)]"
                            : isUpstream
                              ? "bg-[var(--success)]"
                              : isDownstream
                                ? "bg-[var(--highlight)]"
                                : "bg-[var(--pm-border-strong)]"
                      }`}
                      aria-hidden="true"
                    />
                    <Table
                      className={`h-4 w-4 shrink-0 ${
                        isSelected || isEdgeSource
                          ? "text-[var(--primary)]"
                          : "text-[var(--highlight)]"
                      }`}
                      weight={
                        isSelected || isEdgeSource || isEdgeTarget
                          ? "fill"
                          : "regular"
                      }
                      aria-hidden="true"
                    />
                    <span className="pm-display truncate text-[14px] font-semibold text-[var(--foreground)]">
                      {model.name}
                    </span>
                  </span>
                  <span className="pm-mono shrink-0 rounded-full border border-[var(--border)] bg-[var(--pm-surface-subtle)] px-2 py-0.5 text-[11px] text-[var(--muted-foreground)]">
                    {model.cardinality}
                  </span>
                </div>

                {/* Inline Live Telemetry Strip */}
                <div className="pm-mono mt-2.5 border-b border-[var(--pm-border-soft)] pb-2">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="truncate text-[var(--muted-foreground)]">
                      {model.tableName ?? model.id}
                    </span>
                    <span className="shrink-0 font-semibold text-[var(--pm-ink-secondary)]">
                      {latencyMs.toFixed(1)} ms p50
                    </span>
                  </div>
                  <div
                    className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-[var(--pm-surface-active)]"
                    aria-hidden="true"
                  >
                    <span
                      className={`block h-full rounded-full ${
                        isEdgeTarget || isDownstream
                          ? "bg-[var(--highlight)]"
                          : "bg-[var(--primary)]"
                      }`}
                      style={{ width: `${meterPct}%` }}
                    />
                  </div>
                </div>

                <ul className="mt-2 flex-1 space-y-1">
                  {model.fields.map((field) => {
                    const pkMatched = activeEdgesForHighlight.some(
                      (e) => e.from === model.id && e.pkField === field.name,
                    );
                    const isPkHighlighted =
                      pkMatched || (isSelected && field.badge === "@id");
                    const fkEdge = activeEdgesForHighlight.find(
                      (e) => e.to === model.id && e.fkField === field.name,
                    );
                    const relEdge = activeEdgesForHighlight.find(
                      (e) => e.from === model.id && e.sourceField === field.name,
                    );

                    const rowHighlightClasses = fkEdge
                      ? "border-[var(--pm-indigo-border)] bg-[var(--pm-indigo-wash)]"
                      : isPkHighlighted
                        ? "border-[var(--pm-emerald-border)] bg-[var(--pm-emerald-wash)]"
                        : relEdge
                          ? "border-[var(--pm-teal-border)] bg-[var(--pm-teal-wash)]"
                          : "border-transparent";

                    return (
                      <li
                        key={field.name}
                        className={`-mx-1.5 flex items-center justify-between gap-2 rounded-[6px] border px-1.5 py-1 text-[12px] transition-colors ${rowHighlightClasses}`}
                      >
                        <span className="pm-mono flex min-w-0 items-center gap-1.5 text-[var(--foreground)]">
                          {field.badge === "@id" ? (
                            <Key
                              className={`h-3 w-3 shrink-0 ${
                                isPkHighlighted
                                  ? "text-[var(--success)]"
                                  : "text-[var(--primary)]"
                              }`}
                              weight="fill"
                              aria-hidden="true"
                            />
                          ) : field.relationTo ? (
                            <LinkSimple
                              className="h-3 w-3 shrink-0 text-[var(--highlight)]"
                              weight="bold"
                              aria-hidden="true"
                            />
                          ) : (
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pm-border-strong)]"
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={`truncate ${
                              isPkHighlighted || fkEdge ? "font-semibold" : ""
                            }`}
                          >
                            {field.name}
                          </span>
                        </span>

                        <span className="pm-mono inline-flex shrink-0 items-center gap-1 text-[11px]">
                          {isPkHighlighted ? (
                            <>
                              <span className="rounded-full border border-[var(--pm-emerald-border)] bg-[var(--pm-emerald-wash)] px-1.5 py-0.5 font-semibold leading-none text-[var(--success)]">
                                PK
                              </span>
                              <span className="text-[var(--muted-foreground)]">
                                {field.type}
                              </span>
                            </>
                          ) : fkEdge ? (
                            <span className="inline-flex items-center gap-0.5 rounded-full border border-[var(--pm-indigo-border)] bg-[var(--pm-indigo-wash)] px-1.5 py-0.5 font-semibold leading-none text-[var(--highlight)]">
                              <span>FK</span>
                              <ArrowRight
                                className="h-2.5 w-2.5"
                                weight="bold"
                                aria-hidden="true"
                              />
                              <span>
                                {modelNameById.get(fkEdge.from) ?? fkEdge.from}
                              </span>
                            </span>
                          ) : relEdge ? (
                            <span className="inline-flex items-center gap-0.5 rounded-full border border-[var(--pm-teal-border)] bg-[var(--pm-teal-wash)] px-1.5 py-0.5 font-semibold leading-none text-[var(--primary)]">
                              <span>{relEdge.cardinality}</span>
                              <ArrowRight
                                className="h-2.5 w-2.5"
                                weight="bold"
                                aria-hidden="true"
                              />
                              <span>
                                {modelNameById.get(relEdge.to) ?? relEdge.to}
                              </span>
                            </span>
                          ) : (
                            <span className="text-[var(--muted-foreground)]">
                              {field.type}
                            </span>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="pm-mono mt-3 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-2 text-[11px] text-[var(--muted-foreground)]">
                  <span>{model.rowCount}</span>
                  {roleBadge ? (
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold leading-none ${roleBadge.classes}`}
                    >
                      {roleBadge.label}
                    </span>
                  ) : (
                    <span>Inspect</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Model Schema Declaration Footer */}
      {activeModel && (
        <div className="flex flex-col gap-3 bg-[var(--surface)] px-4 py-3.5 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="pm-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--primary)]">
                Active Model Declaration
              </span>
              <span className="pm-mono text-[11px] text-[var(--muted-foreground)]">
                {activeModel.name} · {activeModel.fields.length} columns
              </span>
            </div>
            <pre className="pm-code-well pm-mono mt-2 overflow-x-auto px-3.5 py-2.5 text-[11.5px] leading-[1.55]">
              <code>{schemaSnippet}</code>
            </pre>
          </div>

          <div className="flex shrink-0 items-center gap-2 md:self-end">
            <span className="sr-only" aria-live="polite">
              {copied ? `${activeModel.name} declaration copied` : ""}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="pm-btn-outline px-3.5 py-2 text-[12px]"
            >
              {copied ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-[var(--success)]"
                    weight="bold"
                    aria-hidden="true"
                  />
                  <span>Copied model</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                  <span>Copy schema.pmdb</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
