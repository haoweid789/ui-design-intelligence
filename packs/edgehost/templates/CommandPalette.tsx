"use client";

import { useEffect, useState } from "react";
import {
  CloudArrowUp,
  Gear,
  GlobeHemisphereWest,
  Lightning,
  MagnifyingGlass,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";

export interface EdgeCommandItem {
  id: string;
  label: string;
  shortcut?: string;
  group: "Deploy" | "Edge" | "Region" | "Logs" | "Settings";
}

const DEFAULT_COMMANDS: EdgeCommandItem[] = [
  { id: "trigger-deploy", label: "Trigger Atomic Deploy on main", shortcut: "D", group: "Deploy" },
  { id: "invoke-geo", label: "Inspect /api/geo-route Edge Function", shortcut: "F", group: "Edge" },
  { id: "switch-fra1", label: "Route Preview Telemetry to fra1 (Frankfurt)", shortcut: "R", group: "Region" },
  { id: "tail-logs", label: "Open Live Edge Runtime Log Stream", shortcut: "L", group: "Logs" },
  { id: "env-vars", label: "Manage Production Environment Variables", shortcut: "E", group: "Settings" },
];

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: EdgeCommandItem[];
  onSelect?: (id: string) => void;
}

/**
 * Keyboard-navigable Edgehost Cmd/Ctrl+K command palette supporting ArrowUp/ArrowDown/Enter
 * and nested Escape dismissal (stopPropagation) with 100% semantic CSS variable styling.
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
    `${item.label} ${item.group}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const clampedIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => Math.min(Math.max(0, filtered.length - 1), i + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter" && filtered[clampedIdx]) {
        e.preventDefault();
        onSelect?.(filtered[clampedIdx].id);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, filtered, clampedIdx, onSelect]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edgehost command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4 pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--eh-shadow-float)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass className="h-4 w-4 text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            aria-label="Search deployments, edge functions, or PoP regions"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Search deploys, edge routes, or PoP regions..."
            className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close command palette"
            onClick={onClose}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No matching edge commands or regions.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelect?.(item.id);
                  onClose();
                }}
                className={`flex w-full items-center justify-between rounded-[var(--radius-sm)] px-3 py-2.5 text-left text-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                  idx === clampedIdx
                    ? "bg-[var(--accent-wash)] text-[var(--foreground)] font-semibold"
                    : "text-[var(--foreground)] hover:bg-[var(--secondary)]"
                }`}
              >
                <span className="inline-flex items-center gap-2.5 min-w-0">
                  {item.group === "Deploy" ? (
                    <CloudArrowUp className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  ) : item.group === "Edge" ? (
                    <Lightning className="h-4 w-4 shrink-0 text-[var(--highlight)]" weight="fill" aria-hidden="true" />
                  ) : item.group === "Region" ? (
                    <GlobeHemisphereWest className="h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  ) : item.group === "Logs" ? (
                    <TerminalWindow className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
                  ) : (
                    <Gear className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
                  )}
                  <span className="truncate">{item.label}</span>
                </span>

                <span className="inline-flex items-center gap-2 shrink-0 ml-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
                    {item.group}
                  </span>
                  {item.shortcut && (
                    <kbd className="rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                      {item.shortcut}
                    </kbd>
                  )}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
