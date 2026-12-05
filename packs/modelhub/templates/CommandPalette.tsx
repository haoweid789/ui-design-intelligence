"use client";

import { useEffect, useRef, useState } from "react";
import {
  Cube,
  Database,
  MagnifyingGlass,
  SlidersHorizontal,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";

export interface ModelhubCommandItem {
  id: string;
  label: string;
  group: "Models" | "Datasets" | "CLI Pull" | "Hub";
  shortcut?: string;
}

const DEFAULT_COMMANDS: ModelhubCommandItem[] = [
  { id: "model-kestrel", label: "northstar/kestrel-7b-instruct (Q4_K_M)", group: "Models", shortcut: "↵" },
  { id: "model-helios", label: "vesper/helios-14b-code (FP8)", group: "Models" },
  { id: "dataset-cinder", label: "arbor/cinder-eval-corpus-v2 (48.2 GB)", group: "Datasets" },
  { id: "cli-pull-kestrel", label: "Copy: modelhub pull northstar/kestrel-7b-instruct", group: "CLI Pull", shortcut: "⌘ C" },
  { id: "toggle-theme", label: "Switch Pure White / Deep Graphite theme", group: "Hub", shortcut: "⌘ \\" },
];

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: ModelhubCommandItem[];
  onSelect?: (id: string) => void;
}

/**
 * Keyboard-first Modelhub ⌘K quick switcher supporting ArrowUp/ArrowDown/Enter,
 * focus restoration to the triggering control, and nested Escape (clears filter
 * query first before closing the modal).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  onSelect,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const filtered = items.filter((item) =>
    `${item.label} ${item.group}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const clampedIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        if (query.trim().length > 0) {
          setQuery("");
          setActiveIdx(0);
        } else {
          onClose();
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((idx) => Math.min(Math.max(0, filtered.length - 1), idx + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((idx) => Math.max(0, idx - 1));
      } else if (e.key === "Enter" && filtered[clampedIdx]) {
        e.preventDefault();
        onSelect?.(filtered[clampedIdx].id);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, filtered, clampedIdx, onSelect, query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Modelhub registry command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-20 backdrop-blur-xs sm:pt-24"
      onClick={onClose}
    >
      <div
        className="mh-badge-snap w-full max-w-[540px] overflow-hidden rounded-[var(--radius-md)] border border-[var(--mh-border-strong)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--mh-shadow-palette)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-3.5 py-2.5">
          <MagnifyingGlass className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Search models, datasets, SHA digests, or CLI pulls..."
            aria-label="Search registry models and commands"
            className="w-full bg-transparent font-mono text-[12.5px] text-[var(--foreground)] placeholder:text-[var(--mh-faint)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-[var(--radius-xs)] p-1 text-[var(--muted-foreground)] hover:bg-[var(--mh-surface-hover)] hover:text-[var(--foreground)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-72 space-y-0.5 overflow-y-auto p-1.5" role="listbox" aria-label="Registry search matches">
          {filtered.length === 0 ? (
            <div className="px-4 py-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No repositories or CLI commands match &quot;{query}&quot;. Press Esc to clear.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === clampedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    onSelect?.(item.id);
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-[var(--radius)] px-2.5 py-2 text-left text-[12.5px] transition-colors ${
                    selected
                      ? "bg-[var(--accent-wash)] font-semibold text-[var(--foreground)]"
                      : "text-[var(--foreground)] hover:bg-[var(--mh-surface-hover)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    {item.group === "Models" ? (
                      <Cube className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" weight="bold" aria-hidden="true" />
                    ) : item.group === "Datasets" ? (
                      <Database className="h-3.5 w-3.5 shrink-0 text-[var(--mh-blue)]" aria-hidden="true" />
                    ) : item.group === "CLI Pull" ? (
                      <TerminalWindow className="h-3.5 w-3.5 shrink-0 text-[var(--success)]" aria-hidden="true" />
                    ) : (
                      <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
                    )}
                    <span className="mh-mono truncate">{item.label}</span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    <span className="hidden font-mono text-[10px] text-[var(--muted-foreground)] sm:inline">
                      {item.group}
                    </span>
                    {item.shortcut && (
                      <kbd className="rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[10.5px] text-[var(--muted-foreground)]">
          <span>↑↓ Navigate · ↵ Open</span>
          <span>Esc {query ? "Clear query" : "Close"}</span>
        </div>
      </div>
    </div>
  );
}
