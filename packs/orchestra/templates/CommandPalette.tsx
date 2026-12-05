"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowsClockwise,
  Export,
  Graph,
  MagnifyingGlass,
  Play,
  PlugsConnected,
  TreeStructure,
} from "@phosphor-icons/react";

export interface CommandItem {
  id: string;
  label: string;
  section: string;
  shortcut?: string;
  hint?: string;
  onSelect?: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: CommandItem[];
  placeholder?: string;
}

const DEFAULT_COMMANDS: CommandItem[] = [
  {
    id: "run-graph",
    label: "Run active agent graph",
    section: "Execution",
    shortcut: "R",
    hint: "northstar-triage-v4",
  },
  {
    id: "inspect-trace",
    label: "Inspect trace trc_9f4a21c",
    section: "Traces",
    shortcut: "G T",
    hint: "142 ms · 6 spans",
  },
  {
    id: "attach-connector",
    label: "Attach tool connector to router",
    section: "Connectors",
    shortcut: "C T",
    hint: "8 verified tools",
  },
  {
    id: "replay-checkpoint",
    label: "Replay span from last checkpoint",
    section: "Execution",
    shortcut: "⇧ R",
    hint: "guardrail.pii_check",
  },
  {
    id: "export-otel",
    label: "Export OpenTelemetry trace JSON",
    section: "Observability",
    shortcut: "E J",
    hint: "OTLP v1.3",
  },
  {
    id: "open-topology",
    label: "Switch to agent topology view",
    section: "Navigation",
    shortcut: "G G",
  },
];

/**
 * Orchestra global Cmd/Ctrl+K orchestration command palette.
 * Supports ArrowUp/ArrowDown selection, Enter activation, and nested Escape
 * (clears active filter query first, then closes and restores previous focus).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Search agent graphs, trace IDs, or tool connectors...",
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = items.filter((item) => {
    if (!normalizedQuery) return true;
    return (
      item.label.toLowerCase().includes(normalizedQuery) ||
      item.section.toLowerCase().includes(normalizedQuery) ||
      (item.hint?.toLowerCase().includes(normalizedQuery) ?? false)
    );
  });

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      inputRef.current?.focus();
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        if (query.trim().length > 0) {
          setQuery("");
        } else {
          onClose();
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => Math.min(i + 1, Math.max(0, filtered.length - 1)));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter" && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].onSelect?.();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, query, filtered, activeIdx, onClose]);

  if (!open) return null;

  const iconFor = (id: string) => {
    if (id.includes("run")) return Play;
    if (id.includes("trace")) return TreeStructure;
    if (id.includes("connector")) return PlugsConnected;
    if (id.includes("replay")) return ArrowsClockwise;
    if (id.includes("export")) return Export;
    return Graph;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Orchestra command palette"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[13vh] backdrop-blur-xs"
      style={{ backgroundColor: "var(--backdrop)" }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="oc-drawer-slide w-full max-w-[560px] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--input)] bg-[var(--popover)] text-[var(--popover-foreground)]"
        style={{ boxShadow: "var(--oc-shadow-drawer)" }}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-3.5 py-2.5">
          <MagnifyingGlass
            className="h-4 w-4 shrink-0 text-[var(--accent)]"
            weight="regular"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            aria-label="Search Orchestra commands"
            className="w-full bg-transparent text-[13px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none"
          />
          <kbd className="oc-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
            ESC
          </kbd>
        </div>

        <div
          className="max-h-[320px] overflow-y-auto p-1.5"
          role="listbox"
          aria-label="Available Orchestra commands"
        >
          {filtered.length === 0 ? (
            <div className="px-3 py-8 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No matching graph commands for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = iconFor(item.id);
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    item.onSelect?.();
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius)] px-2.5 py-2 text-left text-[13px] transition-colors ${
                    isSelected
                      ? "bg-[var(--oc-surface-active)] text-[var(--foreground)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isSelected ? "text-[var(--accent)]" : "text-[var(--muted-foreground)]"
                      }`}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span className="truncate font-medium">{item.label}</span>
                    {item.hint && (
                      <span className="oc-mono hidden truncate text-[11px] text-[var(--muted-foreground)] sm:inline">
                        {item.hint}
                      </span>
                    )}
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    <span className="oc-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                      {item.section}
                    </span>
                    {item.shortcut && (
                      <kbd className="oc-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 text-[10px] text-[var(--foreground)]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--oc-gutter)] px-3.5 py-2 font-mono text-[10px] text-[var(--muted-foreground)]">
          <span>↑↓ Navigate · ↵ Execute · Esc Clear/Close</span>
          <span className="tabular-nums">{filtered.length} actions</span>
        </div>
      </div>
    </div>
  );
}
