"use client";

import { useState, type FormEvent } from "react";
import { Plus } from "@phosphor-icons/react";
import { StatusBadge, type WorkStatus } from "./StatusBadge";

export interface BoardItem {
  id: string;
  group: string;
  title: string;
  owner: string;
  initials: string;
  status: WorkStatus;
  dueDate: string;
  budgetUsd: number;
  points: number;
}

export interface MultiStatusDataGridProps {
  groupTitle: string;
  accentToken?: "primary" | "highlight";
  items: readonly BoardItem[];
  showOwnerAvatars?: boolean;
  compactRows?: boolean;
  onCycleStatus: (itemId: string) => void;
  onAddItem?: (title: string, group: string) => void;
  onSelectItem?: (item: BoardItem) => void;
}

const STATUS_KEYS: readonly WorkStatus[] = ["done", "working", "review", "stuck", "planned"];

const STATUS_BG_VAR: Record<WorkStatus, string> = {
  done: "var(--wg-status-done)",
  working: "var(--wg-status-working)",
  review: "var(--wg-status-review)",
  stuck: "var(--wg-status-stuck)",
  planned: "var(--wg-status-planned)",
};

/**
 * Relational multi-status board table with clickable status cycling,
 * inline Add Item creation, and live stacked progress rollup footer.
 */
export function MultiStatusDataGrid({
  groupTitle,
  accentToken = "primary",
  items,
  showOwnerAvatars = true,
  compactRows = false,
  onCycleStatus,
  onAddItem,
  onSelectItem,
}: MultiStatusDataGridProps) {
  const [draftTitle, setDraftTitle] = useState("");
  const [errorText, setErrorText] = useState("");

  const railColor = accentToken === "highlight" ? "var(--highlight)" : "var(--primary)";
  const totalBudget = items.reduce((sum, item) => sum + item.budgetUsd, 0);
  const totalPoints = items.reduce((sum, item) => sum + item.points, 0);
  const doneCount = items.filter((item) => item.status === "done").length;
  const pctDone = items.length > 0 ? Math.round((doneCount / items.length) * 100) : 0;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = draftTitle.trim();
    if (!cleaned) {
      setErrorText("Enter an item title before adding.");
      return;
    }
    setErrorText("");
    onAddItem?.(cleaned, groupTitle);
    setDraftTitle("");
  }

  return (
    <section
      aria-label={`${groupTitle} board group`}
      className="overflow-hidden border"
      style={{
        backgroundColor: "var(--card)",
        borderColor: "var(--border)",
        borderLeftWidth: "4px",
        borderLeftColor: railColor,
        borderRadius: "var(--radius)",
        boxShadow: "var(--wg-shadow-card)",
      }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-2.5">
          <h3 className="text-sm font-bold">{groupTitle}</h3>
          <span
            className="wg-mono px-2 py-0.5 text-[11px] font-semibold"
            style={{
              borderRadius: "var(--radius-xs)",
              backgroundColor: "var(--card)",
              color: "var(--muted-foreground)",
              border: "1px solid var(--border)",
            }}
          >
            {items.length.toLocaleString("en-US")} items
          </span>
        </div>
        <span className="wg-mono text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>
          {pctDone}% done · ${totalBudget.toLocaleString("en-US")}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr
              className="border-b text-[11px] uppercase tracking-wider"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
                color: "var(--muted-foreground)",
              }}
            >
              <th className="px-4 py-2.5 font-bold">Item</th>
              <th className="px-3 py-2.5 font-bold">Owner</th>
              <th className="px-3 py-2.5 font-bold">Status</th>
              <th className="px-3 py-2.5 font-bold">Target</th>
              <th className="px-4 py-2.5 text-right font-bold">Budget</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr
                key={item.id}
                className="wg-row-insert border-b last:border-b-0 transition-colors"
                style={{ borderColor: "var(--border)" }}
              >
                <td className={`px-4 ${compactRows ? "py-1.5" : "py-3"}`}>
                  <button
                    type="button"
                    onClick={() => onSelectItem?.(item)}
                    className="flex items-center gap-2 text-left font-semibold hover:underline"
                  >
                    <span
                      className="wg-mono text-[11px] font-medium"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {item.id}
                    </span>
                    <span>{item.title}</span>
                  </button>
                </td>
                <td className={`px-3 ${compactRows ? "py-1.5" : "py-3"}`}>
                  <div className="flex items-center gap-2">
                    {showOwnerAvatars ? (
                      <span
                        className="wg-mono inline-flex h-6 w-6 shrink-0 items-center justify-center text-[10px] font-bold"
                        style={{
                          borderRadius: "var(--radius-pill)",
                          backgroundColor: "var(--wg-indigo-wash)",
                          color: "var(--primary)",
                          border: "1px solid var(--wg-indigo-border)",
                        }}
                      >
                        {item.initials}
                      </span>
                    ) : null}
                    <span className="text-xs font-medium">{item.owner}</span>
                  </div>
                </td>
                <td className={`px-3 ${compactRows ? "py-1.5" : "py-3"}`}>
                  <StatusBadge
                    status={item.status}
                    interactive
                    onClick={() => onCycleStatus(item.id)}
                  />
                </td>
                <td
                  className={`wg-mono px-3 text-xs ${compactRows ? "py-1.5" : "py-3"}`}
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {item.dueDate}
                </td>
                <td
                  className={`wg-mono px-4 text-right text-xs font-semibold ${
                    compactRows ? "py-1.5" : "py-3"
                  }`}
                >
                  ${item.budgetUsd.toLocaleString("en-US")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Stacked Status Rollup Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-2.5"
        style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
      >
        <div className="flex min-w-[180px] flex-1 items-center gap-2">
          <div
            className="flex h-2.5 w-full max-w-xs overflow-hidden"
            style={{
              borderRadius: "var(--radius-pill)",
              backgroundColor: "var(--border)",
            }}
            role="img"
            aria-label={`${groupTitle} status rollup: ${pctDone}% done`}
          >
            {STATUS_KEYS.map((key) => {
              const count = items.filter((i) => i.status === key).length;
              if (count === 0 || items.length === 0) return null;
              return (
                <div
                  key={key}
                  className="wg-progress-fill h-full"
                  style={{
                    width: `${(count / items.length) * 100}%`,
                    backgroundColor: STATUS_BG_VAR[key],
                    borderRight: "1px solid var(--card)",
                  }}
                />
              );
            })}
          </div>
          <span className="wg-mono text-[11px]" style={{ color: "var(--muted-foreground)" }}>
            {totalPoints.toLocaleString("en-US")} pts
          </span>
        </div>

        {onAddItem ? (
          <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={draftTitle}
              onChange={(e) => {
                setDraftTitle(e.target.value);
                if (errorText) setErrorText("");
              }}
              placeholder="+ Add deliverable to group..."
              aria-label={`Add new item to ${groupTitle}`}
              className="border px-2.5 py-1 text-xs"
              style={{
                borderRadius: "var(--radius-xs)",
                borderColor: errorText ? "var(--destructive)" : "var(--input)",
                backgroundColor: "var(--card)",
                color: "var(--foreground)",
              }}
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold"
              style={{
                borderRadius: "var(--radius-xs)",
                backgroundColor: "var(--primary)",
                color: "var(--primary-foreground)",
              }}
            >
              <Plus size={12} weight="bold" aria-hidden="true" />
              <span>Add</span>
            </button>
            {errorText ? (
              <span
                role="alert"
                className="text-[11px] font-semibold"
                style={{ color: "var(--destructive)" }}
              >
                {errorText}
              </span>
            ) : null}
          </form>
        ) : null}
      </div>
    </section>
  );
}
