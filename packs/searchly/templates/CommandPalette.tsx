"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChartLineUp,
  Database,
  GearSix,
  Key,
  Lightning,
  MagnifyingGlass,
  SlidersHorizontal,
  Sparkle,
  TerminalWindow,
} from "@phosphor-icons/react";

export interface SearchCommandItem {
  id: string;
  label: string;
  group: string;
  shortcut?: string;
  metaText?: string;
  latencyMs?: number;
  onSelect?: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: SearchCommandItem[];
  placeholder?: string;
}

const DEFAULT_COMMANDS: SearchCommandItem[] = [
  {
    id: "open-playground",
    label: "Run instant hybrid query on northstar_catalog_prod",
    group: "Playground",
    shortcut: "G P",
    metaText: "4.1 ms · 1.48M records",
    latencyMs: 4.1,
  },
  {
    id: "tune-ranking",
    label: "Adjust semantic vector & typo tolerance weights",
    group: "Ranking",
    shortcut: "G R",
    metaText: "5 active tie-breakers",
    latencyMs: 2.6,
  },
  {
    id: "switch-index-kestrel",
    label: "Switch active index to kestrel_docs_v4",
    group: "Indices",
    shortcut: "I K",
    metaText: "218k chunks · eu-central",
    latencyMs: 3.4,
  },
  {
    id: "inspect-analytics",
    label: "Inspect zero-result queries & click-through lift",
    group: "Analytics",
    shortcut: "G A",
    metaText: "0.42% zero-hit rate",
    latencyMs: 5.0,
  },
  {
    id: "rotate-search-key",
    label: "Generate scoped search-only API key",
    group: "API Keys",
    shortcut: "K N",
    metaText: "rate-limit 5000 req/min",
    latencyMs: 1.9,
  },
  {
    id: "open-settings",
    label: "Configure edge region routing & SLA thresholds",
    group: "Settings",
    shortcut: "G S",
    metaText: "us-east · eu-west · ap-south",
    latencyMs: 2.2,
  },
];

/**
 * Searchly global Cmd/Ctrl+K instant discovery & console command palette.
 * Supports ArrowUp/ArrowDown wrap navigation, Enter execution, and nested Escape
 * (first press clears active query via stopPropagation; second press closes & restores focus).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Search indices, ranking rules, API keys, or ask AI...",
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const normalized = query.trim().toLowerCase();
  const filtered = items.filter((item) => {
    if (!normalized) return true;
    return (
      item.label.toLowerCase().includes(normalized) ||
      item.group.toLowerCase().includes(normalized) ||
      (item.metaText?.toLowerCase().includes(normalized) ?? false)
    );
  });

  const lookupMs = normalized.length === 0 ? 1.8 : Math.min(8.4, 2.1 + normalized.length * 0.25);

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
        e.stopPropagation();
        if (query.trim().length > 0) {
          setQuery("");
        } else {
          onClose();
        }
      } else if (e.key === "ArrowDown" && filtered.length > 0) {
        e.preventDefault();
        setActiveIdx((i) => (i + 1) % filtered.length);
      } else if (e.key === "ArrowUp" && filtered.length > 0) {
        e.preventDefault();
        setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
      } else if (e.key === "Enter" && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].onSelect?.();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, query, filtered, activeIdx, onClose]);

  if (!open) return null;

  const iconFor = (id: string) => {
    if (id.includes("playground")) return Sparkle;
    if (id.includes("ranking")) return SlidersHorizontal;
    if (id.includes("index")) return Database;
    if (id.includes("analytics")) return ChartLineUp;
    if (id.includes("key")) return Key;
    if (id.includes("settings")) return GearSix;
    return TerminalWindow;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Searchly command palette"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      style={{ backgroundColor: "var(--backdrop)" }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="sr-stage-fade w-full max-w-[600px] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--input)] bg-[var(--popover)] text-[var(--popover-foreground)]"
        style={{ boxShadow: "var(--sr-shadow-drawer)" }}
      >
        <div className="border-b border-[var(--border)] p-3">
          <div className="sr-search-pill flex items-center gap-2.5 px-3.5 py-2">
            <MagnifyingGlass
              className="h-4 w-4 shrink-0 text-[var(--highlight)]"
              weight="bold"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              role="combobox"
              aria-expanded={true}
              aria-controls="searchly-command-listbox"
              aria-label="Search Searchly commands and indices"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-transparent text-[14px] text-[var(--foreground)] placeholder:text-[var(--sr-faint)] outline-none"
            />
            <span className="sr-mono hidden shrink-0 items-center gap-1 rounded-[var(--radius-xs)] bg-[var(--sr-cyan-wash)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--highlight)] sm:inline-flex">
              <Lightning className="h-3 w-3" weight="fill" aria-hidden="true" />
              {lookupMs.toFixed(1)} ms
            </span>
            <kbd className="sr-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
              ESC
            </kbd>
          </div>
        </div>

        <div
          id="searchly-command-listbox"
          role="listbox"
          aria-label="Matching Searchly commands"
          className="max-h-[340px] space-y-0.5 overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <div className="px-4 py-9 text-center">
              <p className="text-[13px] font-medium text-[var(--foreground)]">
                No commands matching &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-[12px] text-[var(--muted-foreground)]">
                Press Escape to clear your filter or try &ldquo;ranking&rdquo; or &ldquo;index&rdquo;.
              </p>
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
                  className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius)] border px-3 py-2.5 text-left text-[13px] transition-colors ${
                    isSelected
                      ? "border-[var(--sr-blue-border)] bg-[var(--sr-surface-active)] text-[var(--foreground)]"
                      : "border-transparent text-[var(--muted-foreground)] hover:bg-[var(--sr-surface-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? "text-[var(--highlight)]" : "text-[var(--muted-foreground)]"
                      }`}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{item.label}</span>
                      {item.metaText && (
                        <span className="sr-mono block truncate text-[11px] text-[var(--muted-foreground)]">
                          {item.metaText}
                        </span>
                      )}
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    <span className="sr-mono hidden text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)] sm:inline">
                      {item.group}
                    </span>
                    {item.shortcut && (
                      <kbd className="sr-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--sr-panel-inset)] px-1.5 py-0.5 text-[10px] text-[var(--foreground)]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--sr-panel-inset)] px-3.5 py-2 sr-mono text-[10px] text-[var(--muted-foreground)]">
          <span>↑↓ Navigate · ↵ Select · Esc Clear / Close</span>
          <span>{filtered.length} actions</span>
        </div>
      </div>
    </div>
  );
}
