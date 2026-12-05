"use client";

import { useState } from "react";
import { Database, LockSimple, Play, Table } from "@phosphor-icons/react";

export interface SchemaColumn {
  name: string;
  type: string;
  constraint: string;
}

export interface SchemaTable {
  id: string;
  label: string;
  rlsEnabled: boolean;
  defaultSql: string;
  columns: SchemaColumn[];
  rows: ReadonlyArray<{ id: string; colA: string; colB: string; status: string }>;
  headers: readonly [string, string, string, string];
}

const STUDIO_TABLES: readonly SchemaTable[] = [
  {
    id: "public.users",
    label: "public.users",
    rlsEnabled: true,
    defaultSql: "SELECT id, email, plan, rls FROM public.users WHERE active = true LIMIT 3;",
    headers: ["id", "email", "plan", "policy"],
    columns: [
      { name: "id", type: "uuid", constraint: "PRIMARY KEY" },
      { name: "email", type: "text", constraint: "UNIQUE NOT NULL" },
      { name: "plan", type: "text", constraint: "DEFAULT 'Free'" },
      { name: "active", type: "boolean", constraint: "NOT NULL" },
    ],
    rows: [
      { id: "usr_01", email: "aria@example.com", plan: "Pro", rls: "verified" },
      { id: "usr_02", email: "leo@example.com", plan: "Team", rls: "verified" },
      { id: "usr_03", email: "mira@example.com", plan: "Free", rls: "verified" },
    ].map((r) => ({ id: r.id, colA: r.email, colB: r.plan, status: r.rls })),
  },
  {
    id: "public.projects",
    label: "public.projects",
    rlsEnabled: true,
    defaultSql: "SELECT id, slug, region, branch_state FROM public.projects ORDER BY created_at DESC LIMIT 3;",
    headers: ["id", "slug", "region", "state"],
    columns: [
      { name: "id", type: "uuid", constraint: "PRIMARY KEY" },
      { name: "slug", type: "text", constraint: "UNIQUE NOT NULL" },
      { name: "region", type: "text", constraint: "NOT NULL" },
      { name: "owner_id", type: "uuid", constraint: "FK auth.users" },
    ],
    rows: [
      { id: "prj_14", colA: "prod-postgres-01", colB: "us-east-1", status: "healthy" },
      { id: "prj_15", colA: "staging-branch-09", colB: "eu-west-1", status: "synced" },
      { id: "prj_16", colA: "analytics-replica", colB: "ap-south-1", status: "read-only" },
    ],
  },
  {
    id: "public.api_keys",
    label: "public.api_keys",
    rlsEnabled: true,
    defaultSql: "SELECT id, prefix, role, scope_state FROM public.api_keys WHERE revoked_at IS NULL LIMIT 3;",
    headers: ["id", "prefix", "role", "scope"],
    columns: [
      { name: "id", type: "uuid", constraint: "PRIMARY KEY" },
      { name: "prefix", type: "varchar(16)", constraint: "NOT NULL" },
      { name: "role", type: "pg_role", constraint: "NOT NULL" },
      { name: "revoked_at", type: "timestamptz", constraint: "NULLABLE" },
    ],
    rows: [
      { id: "key_08", colA: "str_live_9f2a", colB: "service_role", status: "active" },
      { id: "key_09", colA: "str_pub_4c18", colB: "anon", status: "active" },
      { id: "key_10", colA: "str_edge_7d04", colB: "authenticated", status: "scoped" },
    ],
  },
];

const LATENCY_SAMPLES = ["11.4 ms", "9.8 ms", "12.1 ms", "8.6 ms", "10.3 ms"] as const;

/**
 * Postgres-first SQL & RLS Schema Explorer with table switcher, schema/rows tabs,
 * live query sweep animation, and 100% Strata semantic CSS variables.
 */
export function SqlSchemaExplorer() {
  const [tableId, setTableId] = useState<string>(STUDIO_TABLES[0].id);
  const [viewMode, setViewMode] = useState<"rows" | "columns">("rows");
  const [query, setQuery] = useState<string>(STUDIO_TABLES[0].defaultSql);
  const [runCount, setRunCount] = useState(0);
  const [running, setRunning] = useState(false);

  const activeTable = STUDIO_TABLES.find((t) => t.id === tableId) ?? STUDIO_TABLES[0];
  const ranAt = LATENCY_SAMPLES[runCount % LATENCY_SAMPLES.length];

  function handleSelectTable(next: SchemaTable) {
    setTableId(next.id);
    setQuery(next.defaultSql);
  }

  function handleRunQuery() {
    setRunning(true);
    setRunCount((c) => c + 1);
    setTimeout(() => setRunning(false), 450);
  }

  return (
    <section
      aria-label="SQL Schema Explorer"
      className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--st-inset-hairline)]"
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <Database className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
          <span className="font-semibold text-[var(--foreground)]">{activeTable.label}</span>
          {activeTable.rlsEnabled && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-border)] bg-[var(--accent-wash)] px-2 py-0.5 text-[10px] font-medium text-[var(--primary)]">
              <LockSimple className="h-2.5 w-2.5" aria-hidden="true" />
              <span>RLS Enabled</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] p-0.5 font-mono text-[10.5px]">
            <button
              type="button"
              aria-pressed={viewMode === "rows"}
              onClick={() => setViewMode("rows")}
              className={`rounded-[var(--radius-sm)] px-2 py-0.5 transition-colors cursor-pointer ${
                viewMode === "rows"
                  ? "bg-[var(--surface)] text-[var(--foreground)] font-semibold"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              Rows
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "columns"}
              onClick={() => setViewMode("columns")}
              className={`rounded-[var(--radius-sm)] px-2 py-0.5 transition-colors cursor-pointer ${
                viewMode === "columns"
                  ? "bg-[var(--surface)] text-[var(--foreground)] font-semibold"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              Schema
            </button>
          </div>

          <button
            type="button"
            onClick={handleRunQuery}
            className="st-btn-primary inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] font-semibold cursor-pointer"
          >
            <Play className="h-3 w-3" weight="fill" aria-hidden="true" />
            <span>Run SQL</span>
          </button>
        </div>
      </div>

      {/* Query Execution Stream Indicator */}
      <div className="relative h-0.5 w-full overflow-hidden bg-[var(--border)]">
        {running && (
          <div className="st-query-sweep absolute inset-y-0 left-0 w-1/2 bg-[var(--highlight)]" />
        )}
      </div>

      {/* Table Switcher Strip */}
      <div
        className="flex flex-wrap items-center gap-1.5 border-b border-[var(--border)] bg-[var(--background)] px-4 py-2"
        role="tablist"
        aria-label="Postgres tables"
      >
        {STUDIO_TABLES.map((t) => {
          const isSelected = t.id === activeTable.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectTable(t)}
              className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                isSelected
                  ? "border border-[var(--accent-border)] bg-[var(--accent-wash)] text-[var(--primary)] font-semibold"
                  : "border border-transparent text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
              }`}
            >
              <Table className="h-3 w-3" aria-hidden="true" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* SQL Query Input */}
      <div className="border-b border-[var(--border)] bg-[var(--background)] p-3">
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          rows={2}
          aria-label="SQL query editor"
          className="w-full resize-none bg-transparent font-mono text-xs leading-relaxed text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
        />
      </div>

      {/* Results / Column Specification Grid */}
      <div className="overflow-x-auto">
        {viewMode === "rows" ? (
          <table className="w-full text-left font-mono text-xs">
            <thead className="border-b border-[var(--border)] bg-[var(--surface)] text-[10.5px] uppercase text-[var(--muted-foreground)]">
              <tr>
                <th scope="col" className="px-4 py-2">{activeTable.headers[0]}</th>
                <th scope="col" className="px-4 py-2">{activeTable.headers[1]}</th>
                <th scope="col" className="px-4 py-2">{activeTable.headers[2]}</th>
                <th scope="col" className="px-4 py-2 text-right">{activeTable.headers[3]}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] bg-[var(--card)]">
              {activeTable.rows.map((r) => (
                <tr key={r.id} className="hover:bg-[var(--surface)] transition-colors">
                  <td className="px-4 py-2 tabular-nums text-[var(--muted-foreground)]">{r.id}</td>
                  <td className="px-4 py-2 text-[var(--foreground)]">{r.colA}</td>
                  <td className="px-4 py-2 text-[var(--foreground)]">{r.colB}</td>
                  <td className="px-4 py-2 text-right font-medium text-[var(--primary)]">{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full text-left font-mono text-xs">
            <thead className="border-b border-[var(--border)] bg-[var(--surface)] text-[10.5px] uppercase text-[var(--muted-foreground)]">
              <tr>
                <th scope="col" className="px-4 py-2">column</th>
                <th scope="col" className="px-4 py-2">type</th>
                <th scope="col" className="px-4 py-2 text-right">constraint</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] bg-[var(--card)]">
              {activeTable.columns.map((col) => (
                <tr key={col.name} className="hover:bg-[var(--surface)] transition-colors">
                  <td className="px-4 py-2 font-medium text-[var(--foreground)]">{col.name}</td>
                  <td className="px-4 py-2 text-[var(--primary)]">{col.type}</td>
                  <td className="px-4 py-2 text-right text-[var(--muted-foreground)]">{col.constraint}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Footer Status Strip */}
      <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-[10.5px] text-[var(--muted-foreground)] tabular-nums">
        <span>
          {viewMode === "rows"
            ? `${activeTable.rows.length} rows returned`
            : `${activeTable.columns.length} columns inspected`}
        </span>
        <span>Execution: {ranAt}</span>
      </div>
    </section>
  );
}
