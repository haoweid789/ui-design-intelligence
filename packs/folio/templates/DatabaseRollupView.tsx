"use client";

import { useState, type FormEvent } from "react";
import { Kanban, Plus, Rows, Table } from "@phosphor-icons/react";

export type TaskStatus = "In Progress" | "Blocked" | "Done";

export interface DatabaseRow {
  id: string;
  title: string;
  owner: string;
  status: TaskStatus;
  points: number;
  tag: string;
}

const INITIAL_ROWS: DatabaseRow[] = [
  { id: "DB-101", title: "CRDT offline block reconciliation", owner: "Elena", status: "Done", points: 5, tag: "Core" },
  { id: "DB-102", title: "Slash menu keyboard typeahead", owner: "Marcus", status: "In Progress", points: 3, tag: "Editor" },
  { id: "DB-103", title: "Cross-workspace rollup formulas", owner: "Sora", status: "In Progress", points: 8, tag: "Database" },
  { id: "DB-104", title: "SAML SCIM group provisioning", owner: "Devon", status: "Blocked", points: 5, tag: "Security" },
];

const STATUS_BADGES: Record<TaskStatus, string> = {
  Done: "border border-[var(--fl-tint-green-border)] bg-[var(--fl-tint-green)] text-[var(--fl-tint-green-ink)]",
  "In Progress": "border border-[var(--fl-tint-blue-border)] bg-[var(--fl-tint-blue)] text-[var(--fl-tint-blue-ink)]",
  Blocked: "border border-[var(--fl-tint-pink-border)] bg-[var(--fl-tint-pink)] text-[var(--fl-tint-pink-ink)]",
};

/**
 * Interactive Folio relational database view switcher (Table <-> Board) with status filters,
 * quick inline row creation, and automatic tabular-nums point rollup calculation.
 */
export function DatabaseRollupView({ initialRows = INITIAL_ROWS }: { initialRows?: DatabaseRow[] }) {
  const [rows, setRows] = useState<DatabaseRow[]>(initialRows);
  const [view, setView] = useState<"table" | "board">("table");
  const [statusFilter, setStatusFilter] = useState<"All" | TaskStatus>("All");
  const [newTitle, setNewTitle] = useState("");

  const visible = rows.filter((r) => statusFilter === "All" || r.status === statusFilter);
  const totalPoints = visible.reduce((sum, r) => sum + r.points, 0);

  function addRow(e: FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setRows((prev) => [
      {
        id: `DB-${101 + prev.length}`,
        title: newTitle.trim(),
        owner: "You",
        status: "In Progress",
        points: 3,
        tag: "Spec",
      },
      ...prev,
    ]);
    setNewTitle("");
  }

  function cycleStatus(id: string) {
    const order: TaskStatus[] = ["In Progress", "Blocked", "Done"];
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        const next = order[(order.indexOf(row.status) + 1) % order.length];
        return { ...row, status: next };
      }),
    );
  }

  return (
    <section
      aria-label="Relational Database Rollup View"
      className="rounded-[12px] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] shadow-[var(--fl-shadow-card)] overflow-hidden"
    >
      {/* Toolbar Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-[var(--radius)] border border-[var(--border)] bg-[var(--background)] p-0.5 text-xs">
            <button
              type="button"
              aria-pressed={view === "table"}
              onClick={() => setView("table")}
              className={`inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                view === "table"
                  ? "bg-[var(--surface)] text-[var(--foreground)] shadow-[var(--fl-shadow-card)]"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              <Table className="h-3.5 w-3.5" aria-hidden="true" /> Table
            </button>
            <button
              type="button"
              aria-pressed={view === "board"}
              onClick={() => setView("board")}
              className={`inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                view === "board"
                  ? "bg-[var(--surface)] text-[var(--foreground)] shadow-[var(--fl-shadow-card)]"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              <Kanban className="h-3.5 w-3.5" aria-hidden="true" /> Board
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-1">
            {(["All", "In Progress", "Blocked", "Done"] as const).map((st) => (
              <button
                key={st}
                type="button"
                aria-pressed={statusFilter === st}
                onClick={() => setStatusFilter(st)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  statusFilter === st
                    ? "bg-[var(--accent)] text-[var(--accent-foreground)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={addRow} className="flex items-center gap-1.5 w-full sm:w-auto">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="New database item..."
            aria-label="New database item title"
            className="flex-1 sm:w-44 rounded-[var(--radius)] border border-[var(--input)] bg-[var(--background)] px-2.5 py-1 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-[var(--radius)] bg-[var(--accent)] px-2.5 py-1 text-xs font-medium text-[var(--accent-foreground)] hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" weight="bold" aria-hidden="true" /> New
          </button>
        </form>
      </div>

      {/* Table or Kanban Surface */}
      {view === "table" ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--muted-foreground)] font-medium">
                <th className="px-4 py-2.5">Name</th>
                <th className="px-3 py-2.5">Owner</th>
                <th className="px-3 py-2.5">Status (click to cycle)</th>
                <th className="px-3 py-2.5">Tag</th>
                <th className="px-4 py-2.5 text-right">Pts</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {visible.map((row) => (
                <tr key={row.id} className="hover:bg-[var(--surface)] transition-colors">
                  <td className="px-4 py-2.5 font-medium">
                    <span className="inline-flex items-center gap-2">
                      <Rows className="h-3.5 w-3.5 text-[var(--muted-foreground)]" aria-hidden="true" />
                      {row.title}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-[var(--muted-foreground)]">{row.owner}</td>
                  <td className="px-3 py-2.5">
                    <button
                      type="button"
                      onClick={() => cycleStatus(row.id)}
                      className={`rounded-full px-2 py-0.5 text-[11px] font-medium cursor-pointer ${STATUS_BADGES[row.status]}`}
                    >
                      {row.status}
                    </button>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className="rounded-[4px] border border-[var(--fl-tint-amber-border)] bg-[var(--fl-tint-amber)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--fl-tint-amber-ink)]">
                      {row.tag}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono tabular-nums">{row.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 bg-[var(--app-bg)]">
          {(["In Progress", "Blocked", "Done"] as const).map((col) => {
            const items = visible.filter((r) => r.status === col);
            return (
              <div key={col} className="rounded-[8px] border border-[var(--border)] bg-[var(--background)] p-3 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className={`rounded-full px-2 py-0.5 text-[11px] ${STATUS_BADGES[col]}`}>{col}</span>
                  <span className="font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
                    {items.length}
                  </span>
                </div>
                <div className="space-y-2">
                  {items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => cycleStatus(item.id)}
                      className="w-full text-left rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-2.5 text-xs shadow-[var(--fl-shadow-card)] cursor-pointer hover:border-[var(--accent)] transition-colors"
                    >
                      <div className="font-medium leading-snug text-[var(--foreground)]">{item.title}</div>
                      <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-[var(--muted-foreground)] tabular-nums">
                        <span>{item.owner}</span>
                        <span>{item.points} pts</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Rollup Footer */}
      <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
        <span>COUNT: {visible.length} pages</span>
        <span>SUM POINTS: {totalPoints}</span>
      </div>
    </section>
  );
}
