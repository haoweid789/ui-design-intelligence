"use client";

import {
  CalendarBlank,
  Kanban,
  MagnifyingGlass,
  Table,
} from "@phosphor-icons/react";
import type { WorkStatus } from "./StatusBadge";

export type BoardViewMode = "table" | "kanban" | "timeline";

export interface ViewSwitcherToolbarProps {
  activeView: BoardViewMode;
  onChangeView: (view: BoardViewMode) => void;
  searchQuery: string;
  onChangeSearch: (q: string) => void;
  statusFilter: WorkStatus | "all";
  onChangeStatusFilter: (status: WorkStatus | "all") => void;
  totalCount: number;
  filteredCount: number;
}

const VIEWS: readonly { id: BoardViewMode; label: string }[] = [
  { id: "table", label: "Main Table" },
  { id: "kanban", label: "Kanban" },
  { id: "timeline", label: "Timeline" },
];

const STATUS_FILTERS: readonly { value: WorkStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "working", label: "Working" },
  { value: "stuck", label: "Stuck" },
  { value: "done", label: "Done" },
  { value: "review", label: "Review" },
];

function ViewIcon({ view }: { view: BoardViewMode }) {
  switch (view) {
    case "table":
      return <Table size={15} aria-hidden="true" />;
    case "kanban":
      return <Kanban size={15} aria-hidden="true" />;
    case "timeline":
      return <CalendarBlank size={15} aria-hidden="true" />;
  }
}

/**
 * Multi-view switcher bar pairing Table / Kanban / Timeline tabs with
 * live search and semantic status quick-filters.
 */
export function ViewSwitcherToolbar({
  activeView,
  onChangeView,
  searchQuery,
  onChangeSearch,
  statusFilter,
  onChangeStatusFilter,
  totalCount,
  filteredCount,
}: ViewSwitcherToolbarProps) {
  return (
    <div
      className="flex flex-wrap items-center justify-between gap-3 border p-3"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
        borderRadius: "var(--radius)",
      }}
    >
      <div
        className="inline-flex items-center gap-1 border p-1"
        role="tablist"
        aria-label="Board view switcher"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border)",
          borderRadius: "var(--radius-sm)",
        }}
      >
        {VIEWS.map((view) => {
          const active = activeView === view.id;
          return (
            <button
              key={view.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeView(view.id)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold transition-colors ${
                active ? "wg-tab-glide" : ""
              }`}
              style={{
                borderRadius: "var(--radius-xs)",
                backgroundColor: active ? "var(--primary)" : "transparent",
                color: active ? "var(--primary-foreground)" : "var(--muted-foreground)",
              }}
            >
              <ViewIcon view={view.id} />
              <span>{view.label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[180px]">
          <MagnifyingGlass
            size={14}
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2"
            style={{ color: "var(--muted-foreground)" }}
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="Filter items..."
            aria-label="Filter board items"
            className="w-full border py-1.5 pl-8 pr-2.5 text-xs"
            style={{
              borderRadius: "var(--radius-sm)",
              borderColor: "var(--input)",
              backgroundColor: "var(--card)",
              color: "var(--foreground)",
            }}
          />
        </div>

        <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Status quick filter">
          {STATUS_FILTERS.map((sf) => {
            const active = statusFilter === sf.value;
            return (
              <button
                key={sf.value}
                type="button"
                aria-pressed={active}
                onClick={() => onChangeStatusFilter(sf.value)}
                className="border px-2 py-1 text-xs font-semibold transition-colors"
                style={{
                  borderRadius: "var(--radius-xs)",
                  borderColor: active ? "var(--primary)" : "var(--border)",
                  backgroundColor: active ? "var(--wg-indigo-wash)" : "var(--card)",
                  color: active ? "var(--primary)" : "var(--muted-foreground)",
                }}
              >
                {sf.label}
              </button>
            );
          })}
        </div>

        <span className="wg-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
          {filteredCount.toLocaleString("en-US")}/{totalCount.toLocaleString("en-US")}
        </span>
      </div>
    </div>
  );
}
