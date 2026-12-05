"use client";

import { useMemo, useState } from "react";
import { ArrowCounterClockwise, MagnifyingGlass } from "@phosphor-icons/react";
import { StatusBadge, type RunStatus } from "./StatusBadge";

export interface TriggerRunRecord {
  id: string;
  workflow: string;
  event: string;
  status: RunStatus;
  stepsExecuted: number;
  latencyMs: number;
  retries: number;
  timestamp: string;
  payloadSummary: string;
}

export interface TriggerRunLogTableProps {
  runs: readonly TriggerRunRecord[];
  initialStatusFilter?: RunStatus | "all";
  showLatency?: boolean;
  onInspectRun?: (run: TriggerRunRecord) => void;
}

const FILTER_OPTIONS: readonly { value: RunStatus | "all"; label: string }[] = [
  { value: "all", label: "All statuses" },
  { value: "succeeded", label: "Succeeded" },
  { value: "retried", label: "Retried 429" },
  { value: "halted", label: "Halted" },
  { value: "failed", label: "Failed" },
];

/**
 * Searchable, status-filterable automation execution ledger with tabular numerals
 * and an accessible empty-state recovery action.
 */
export function TriggerRunLogTable({
  runs,
  initialStatusFilter = "all",
  showLatency = true,
  onInspectRun,
}: TriggerRunLogTableProps) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<RunStatus | "all">(
    initialStatusFilter,
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return runs.filter((run) => {
      if (statusFilter !== "all" && run.status !== statusFilter) return false;
      if (!q) return true;
      return (
        run.id.toLowerCase().includes(q) ||
        run.workflow.toLowerCase().includes(q) ||
        run.event.toLowerCase().includes(q) ||
        run.payloadSummary.toLowerCase().includes(q)
      );
    });
  }, [runs, query, statusFilter]);

  return (
    <section
      aria-label="Task run history"
      className="border"
      style={{
        backgroundColor: "var(--card)",
        borderColor: "var(--border)",
        borderRadius: "var(--radius)",
        boxShadow: "var(--pp-shadow-card)",
      }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b p-4"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="relative min-w-[220px] flex-1">
          <MagnifyingGlass
            size={15}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: "var(--muted-foreground)" }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by Run ID, workflow, or webhook event..."
            aria-label="Filter task runs"
            className="w-full border py-2 pl-9 pr-3 text-sm"
            style={{
              borderRadius: "var(--radius-sm)",
              borderColor: "var(--input)",
              backgroundColor: "var(--surface)",
              color: "var(--foreground)",
            }}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1" role="group" aria-label="Filter by status">
            {FILTER_OPTIONS.map((opt) => {
              const active = statusFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setStatusFilter(opt.value)}
                  aria-pressed={active}
                  className="border px-2.5 py-1.5 text-xs font-semibold transition-colors"
                  style={{
                    borderRadius: "var(--radius-sm)",
                    borderColor: active ? "var(--primary)" : "var(--border)",
                    backgroundColor: active
                      ? "var(--pp-vermilion-wash)"
                      : "var(--surface)",
                    color: active ? "var(--primary)" : "var(--muted-foreground)",
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <span
            className="pp-mono text-xs font-medium"
            style={{ color: "var(--muted-foreground)" }}
          >
            {filtered.length.toLocaleString("en-US")} / {runs.length.toLocaleString("en-US")}
          </span>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          <p className="text-sm font-bold">No matching runs found</p>
          <p
            className="mt-1 text-xs"
            style={{ color: "var(--muted-foreground)" }}
          >
            No executions matched your search query and status filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setStatusFilter("all");
            }}
            className="mt-4 inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold"
            style={{
              borderRadius: "var(--radius-sm)",
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--surface)",
              color: "var(--foreground)",
            }}
          >
            <ArrowCounterClockwise size={14} aria-hidden="true" />
            <span>Reset filters</span>
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr
                className="border-b text-xs uppercase tracking-wider"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                  color: "var(--muted-foreground)",
                }}
              >
                <th className="px-4 py-3 font-bold">Run ID</th>
                <th className="px-4 py-3 font-bold">Workflow & Event</th>
                <th className="px-4 py-3 font-bold">Status</th>
                <th className="px-4 py-3 text-right font-bold">Steps</th>
                {showLatency ? (
                  <th className="px-4 py-3 text-right font-bold">Latency</th>
                ) : null}
                <th className="px-4 py-3 text-right font-bold">Trace</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((run) => (
                <tr
                  key={run.id}
                  className="border-b last:border-b-0 transition-colors"
                  style={{ borderColor: "var(--border)" }}
                >
                  <td className="pp-mono px-4 py-3 text-xs font-semibold">
                    <div>{run.id}</div>
                    <div
                      className="text-[11px] font-normal"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {run.timestamp}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-semibold">{run.workflow}</div>
                    <div
                      className="pp-mono text-xs"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {run.event}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge
                      status={run.status}
                      label={
                        run.retries > 0
                          ? `Retried ×${run.retries}`
                          : undefined
                      }
                    />
                  </td>
                  <td className="pp-mono px-4 py-3 text-right text-xs">
                    {run.stepsExecuted}
                  </td>
                  {showLatency ? (
                    <td className="pp-mono px-4 py-3 text-right text-xs">
                      {run.latencyMs.toLocaleString("en-US")} ms
                    </td>
                  ) : null}
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onInspectRun?.(run)}
                      className="border px-2.5 py-1 text-xs font-semibold"
                      style={{
                        borderRadius: "var(--radius-xs)",
                        borderColor: "var(--border-strong)",
                        backgroundColor: "var(--surface)",
                        color: "var(--foreground)",
                      }}
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
