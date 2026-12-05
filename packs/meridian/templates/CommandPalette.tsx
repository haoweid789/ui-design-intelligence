"use client";

import { useEffect, useState } from "react";
import {
  GitBranch,
  MagnifyingGlass,
  Pulse,
  ShieldCheck,
  SlidersHorizontal,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";

export interface CommandAction {
  id: string;
  label: string;
  group: "Telemetry" | "Ontology" | "Incidents" | "Control";
  shortcut?: string;
  detail?: string;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: CommandAction[];
  onSelect?: (id: string) => void;
}

const DEFAULT_COMMANDS: CommandAction[] = [
  {
    id: "cmd-telemetry",
    label: "Open OLAP Telemetry Stream · Kestrel-US-East-01",
    group: "Telemetry",
    shortcut: "G T",
    detail: "1.42M/s",
  },
  {
    id: "cmd-ontology",
    label: "Inspect Supply-Chain Ontology · Northstar Logistics",
    group: "Ontology",
    shortcut: "G O",
    detail: "480 nodes",
  },
  {
    id: "cmd-incident-sev1",
    label: "Jump to INC-4821 · Arbor Relay Partition Lag",
    group: "Incidents",
    shortcut: "G I",
    detail: "SEV-1",
  },
  {
    id: "cmd-query",
    label: "Execute Cold-Tier Latency Scan · Vesper Telemetry",
    group: "Control",
    shortcut: "R Q",
    detail: "SQL",
  },
  {
    id: "cmd-density",
    label: "Toggle Compact NOC Table Density",
    group: "Control",
    shortcut: "D C",
    detail: "UI",
  },
];

function CommandIcon({ group }: { group: CommandAction["group"] }) {
  const iconClass = "h-3.5 w-3.5 shrink-0 text-[var(--highlight)]";
  if (group === "Ontology") return <GitBranch className={iconClass} aria-hidden="true" />;
  if (group === "Incidents") {
    return <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />;
  }
  if (group === "Control") return <SlidersHorizontal className={iconClass} aria-hidden="true" />;
  return <Pulse className={iconClass} aria-hidden="true" />;
}

/**
 * Keyboard-first Meridian ⌘K / Ctrl+K operations command palette with
 * ArrowUp/ArrowDown/Enter traversal and nested-safe Escape dismissal.
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  onSelect,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);

  const filtered = items.filter((item) =>
    `${item.label} ${item.group} ${item.detail ?? ""}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  const clampedIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((idx) => (filtered.length > 0 ? (idx + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((idx) =>
          filtered.length > 0 ? (idx - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === "Enter" && filtered[clampedIdx]) {
        e.preventDefault();
        onSelect?.(filtered[clampedIdx].id);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, onClose, filtered, clampedIdx, onSelect]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Operations command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4 pt-20"
      onClick={onClose}
    >
      <div
        className="mr-panel-snap mr-corner-ticks w-full max-w-lg overflow-hidden rounded-[var(--radius-overlay)] border border-[var(--mr-border-strong)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--mr-shadow-drawer)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
          <MagnifyingGlass
            className="h-4 w-4 shrink-0 text-[var(--primary)]"
            aria-hidden="true"
          />
          <input
            type="text"
            autoFocus
            aria-label="Search nodes, incidents, or console commands"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Jump to node, INC-ID, SQL scan, or setting..."
            className="w-full bg-transparent font-mono text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close command palette"
            onClick={onClose}
            className="rounded-[var(--radius)] border border-[var(--border)] p-1 text-[var(--muted-foreground)] hover:border-[var(--mr-border-strong)] hover:text-[var(--foreground)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-1.5 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              <TerminalWindow
                className="mx-auto mb-2 h-4 w-4 text-[var(--muted-foreground)]"
                aria-hidden="true"
              />
              No matching operational targets for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === clampedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    onSelect?.(item.id);
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius-btn)] px-3 py-2 text-left text-xs transition-colors ${
                    selected
                      ? "border-l-2 border-[var(--primary)] bg-[var(--accent-wash)] text-[var(--foreground)] font-medium"
                      : "border-l-2 border-transparent text-[var(--foreground)] hover:bg-[var(--surface)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <CommandIcon group={item.group} />
                    <span className="truncate">{item.label}</span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    {item.detail && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)] tabular-nums">
                        {item.detail}
                      </span>
                    )}
                    {item.shortcut && (
                      <kbd className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--mr-surface-3)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--foreground)]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--app-bg)] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
          <span>↑↓ Navigate · Enter Execute</span>
          <span>ESC Close</span>
        </div>
      </div>
    </div>
  );
}
