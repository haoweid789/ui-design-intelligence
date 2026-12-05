"use client";

import { useEffect, useState } from "react";
import {
  ChartBar,
  Cpu,
  Key,
  MagnifyingGlass,
  SlidersHorizontal,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";

export interface InferenceCommandItem {
  id: string;
  label: string;
  group: "Clusters" | "Benchmarks" | "Endpoints" | "Control";
  shortcut?: string;
  metric?: string;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: InferenceCommandItem[];
  onSelect?: (id: string) => void;
}

const DEFAULT_COMMANDS: InferenceCommandItem[] = [
  {
    id: "cmd-cluster-usw2",
    label: "Inspect Bare-Metal Cluster · KESTREL-US-W2",
    group: "Clusters",
    shortcut: "G C",
    metric: "16x Z900",
  },
  {
    id: "cmd-bench-fp8",
    label: "Filter API Benchmarks to FP8 Speculative Decode",
    group: "Benchmarks",
    shortcut: "F 8",
    metric: "412.8 tok/s",
  },
  {
    id: "cmd-deploy-northstar",
    label: "Provision Dedicated Endpoint · northstar-72b-instruct",
    group: "Endpoints",
    shortcut: "N E",
    metric: "64 ms TTFT",
  },
  {
    id: "cmd-rotate-key",
    label: "Rotate Production Bearer Token · Northstar Labs",
    group: "Control",
    shortcut: "K R",
    metric: "API KEY",
  },
  {
    id: "cmd-toggle-theme",
    label: "Switch Dark Blueprint / Light Drafting Sheet Polarity",
    group: "Control",
    shortcut: "T M",
    metric: "THEME",
  },
];

function CommandGroupIcon({ group }: { group: InferenceCommandItem["group"] }) {
  if (group === "Clusters") {
    return <Cpu className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />;
  }
  if (group === "Benchmarks") {
    return <ChartBar className="h-3.5 w-3.5 shrink-0 text-[var(--highlight)]" aria-hidden="true" />;
  }
  if (group === "Endpoints") {
    return <TerminalWindow className="h-3.5 w-3.5 shrink-0 text-[var(--highlight)]" aria-hidden="true" />;
  }
  return <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />;
}

/**
 * Keyboard-first Zephyr Cmd/Ctrl+K inference command palette supporting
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
    `${item.label} ${item.group} ${item.metric ?? ""}`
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
      aria-label="Inference cloud command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4 pt-20"
      onClick={onClose}
    >
      <div
        className="zp-cell-snap zp-crosshair w-full max-w-lg overflow-hidden rounded-[var(--radius-overlay)] border border-[var(--zp-border-strong)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--zp-shadow-overlay)]"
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
            aria-label="Search clusters, models, benchmarks, or commands"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Jump to Z900 node, model slug, FP8 filter, or CLI command..."
            className="w-full bg-transparent font-mono text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close command palette"
            onClick={onClose}
            className="rounded-[var(--radius)] border border-[var(--border)] p-1 text-[var(--muted-foreground)] hover:border-[var(--zp-border-strong)] hover:text-[var(--foreground)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-1.5 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              <Key className="mx-auto mb-2 h-4 w-4 text-[var(--muted-foreground)]" aria-hidden="true" />
              No inference targets match &ldquo;{query}&rdquo;.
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
                    <CommandGroupIcon group={item.group} />
                    <span className="truncate">{item.label}</span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    {item.metric && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)] tabular-nums">
                        {item.metric}
                      </span>
                    )}
                    {item.shortcut && (
                      <kbd className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--zp-surface-hover)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--foreground)]">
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
