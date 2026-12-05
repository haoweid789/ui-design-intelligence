"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Command,
  Compass,
  MagnifyingGlass,
  Pulse,
  SlidersHorizontal,
  Sparkle,
  X,
} from "@phosphor-icons/react";

export type WellnessCommandCategory = "Biometrics" | "Daily Logs" | "Navigation";

export interface CommandPaletteItem {
  id: string;
  label: string;
  description: string;
  category: WellnessCommandCategory;
  shortcut?: string;
}

const DEFAULT_ITEMS: readonly CommandPaletteItem[] = [
  {
    id: "metric-hrv",
    label: "Inspect overnight HRV trend",
    description: "Compare 68 ms average against your 14-day autonomic baseline",
    category: "Biometrics",
    shortcut: "H",
  },
  {
    id: "metric-sleep",
    label: "Open Nocturnal Sleep Architecture",
    description: "Review Deep, REM, and Light hypnogram cycles for Dec 04",
    category: "Biometrics",
    shortcut: "S",
  },
  {
    id: "log-checkin",
    label: "Log morning recovery check-in",
    description: "Record subjective clarity, hydration, and breathwork minutes",
    category: "Daily Logs",
    shortcut: "L",
  },
  {
    id: "log-tag",
    label: "Add Evening Sauna & Magnesium tag",
    description: "Annotate tonight's routine to track tomorrow's deep-sleep delta",
    category: "Daily Logs",
  },
  {
    id: "nav-export",
    label: "Export 30-day biometric CSV",
    description: "Download tabular readiness, HRV, and temperature summaries",
    category: "Navigation",
  },
  {
    id: "nav-settings",
    label: "Calibration & Unit Preferences",
    description: "Switch °C/°F display, baseline window, and bedtime goal",
    category: "Navigation",
    shortcut: ",",
  },
];

function CategoryIcon({ category }: { category: WellnessCommandCategory }) {
  if (category === "Biometrics") {
    return <Pulse className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />;
  }
  if (category === "Daily Logs") {
    return <Sparkle className="h-4 w-4 shrink-0 text-[var(--success)]" weight="fill" aria-hidden="true" />;
  }
  return <Compass className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />;
}

export interface CommandPaletteProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  items?: readonly CommandPaletteItem[];
  onSelectItem?: (item: CommandPaletteItem) => void;
  placeholder?: string;
  showTrigger?: boolean;
}

/**
 * Accessible Solis Cmd/Ctrl+K biometric command palette supporting grouped search,
 * ArrowUp/ArrowDown traversal, nested Escape isolation, and trigger focus restoration.
 */
export function CommandPalette({
  open: controlledOpen,
  onOpenChange,
  items = DEFAULT_ITEMS,
  onSelectItem,
  placeholder = "Search metrics, habit tags, or workspace settings...",
  showTrigger = true,
}: CommandPaletteProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const listboxId = useId();
  const titleId = useId();

  const isOpen = controlledOpen ?? internalOpen;

  function setOpen(next: boolean) {
    if (controlledOpen === undefined) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  const grouped = useMemo(() => {
    const order: WellnessCommandCategory[] = [
      "Biometrics",
      "Daily Logs",
      "Navigation",
    ];
    return order
      .map((category) => ({
        category,
        entries: filtered.filter((item) => item.category === category),
      }))
      .filter((group) => group.entries.length > 0);
  }, [filtered]);

  useEffect(() => {
    function handleGlobalKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        const next = !isOpen;
        if (controlledOpen === undefined) {
          setInternalOpen(next);
        }
        onOpenChange?.(next);
      }
    }
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [isOpen, controlledOpen, onOpenChange]);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setSelectedIndex(0);
      window.requestAnimationFrame(() => inputRef.current?.focus());
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
      setQuery("");
    }
  }, [isOpen]);

  const clampedIndex =
    filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : 0;

  function handleSelect(item: CommandPaletteItem) {
    onSelectItem?.(item);
    setOpen(false);
  }

  function handleDialogKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filtered.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % filtered.length);
      }
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length > 0) {
        setSelectedIndex(
          (prev) => (prev - 1 + filtered.length) % filtered.length
        );
      }
      return;
    }
    if (event.key === "Enter" && filtered[clampedIndex]) {
      event.preventDefault();
      handleSelect(filtered[clampedIndex]);
    }
  }

  return (
    <>
      {showTrigger && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 text-xs text-[var(--muted-foreground)] shadow-[var(--sl-shadow-pill)] transition-colors hover:border-[var(--sl-border-strong)] hover:text-[var(--foreground)] active:scale-95"
        >
          <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Search wellness...</span>
          <kbd className="ml-1.5 inline-flex items-center gap-0.5 rounded-full border border-[var(--border)] bg-[var(--background)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
            <Command className="h-2.5 w-2.5" aria-hidden="true" />K
          </kbd>
        </button>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] px-4 pt-[12vh] backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onKeyDown={handleDialogKeyDown}
            onClick={(event) => event.stopPropagation()}
            className="sl-card-settle w-full max-w-xl overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] shadow-[var(--sl-shadow-float)]"
          >
            <h2 id={titleId} className="sr-only">
              Solis Biometric Command Palette
            </h2>

            <div className="flex items-center gap-2.5 border-b border-[var(--border)] bg-[var(--background)] px-4 py-3">
              <MagnifyingGlass
                className="h-4 w-4 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls={listboxId}
                aria-activedescendant={
                  filtered[clampedIndex]
                    ? `${listboxId}-${filtered[clampedIndex].id}`
                    : undefined
                }
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSelectedIndex(0);
                }}
                placeholder={placeholder}
                className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none"
              />
              <button
                type="button"
                aria-label="Close command palette"
                onClick={() => setOpen(false)}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div
              id={listboxId}
              role="listbox"
              aria-label="Biometric workspace actions"
              className="max-h-[340px] overflow-y-auto p-2"
            >
              {grouped.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2 px-4 py-10 text-center">
                  <Pulse className="h-6 w-6 text-[var(--muted-foreground)]" aria-hidden="true" />
                  <p className="sl-display text-lg text-[var(--foreground)]">
                    No matching metrics or logs
                  </p>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Try another keyword or press Escape to return to your dashboard.
                  </p>
                </div>
              ) : (
                grouped.map((group) => (
                  <div key={group.category} className="mb-2 last:mb-0">
                    <div className="px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
                      {group.category}
                    </div>
                    <div className="space-y-0.5">
                      {group.entries.map((item) => {
                        const flatIdx = filtered.findIndex(
                          (entry) => entry.id === item.id
                        );
                        const isSelected = flatIdx === clampedIndex;
                        return (
                          <button
                            key={item.id}
                            id={`${listboxId}-${item.id}`}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onMouseEnter={() => setSelectedIndex(flatIdx)}
                            onClick={() => handleSelect(item)}
                            className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius-md)] border px-3 py-2.5 text-left transition-colors ${
                              isSelected
                                ? "border-[var(--border)] bg-[var(--app-bg)] text-[var(--foreground)]"
                                : "border-transparent text-[var(--sl-ink-soft)] hover:bg-[var(--background)]"
                            }`}
                          >
                            <div className="flex min-w-0 items-start gap-2.5">
                              <span className="mt-0.5">
                                <CategoryIcon category={item.category} />
                              </span>
                              <div className="min-w-0">
                                <div className="truncate text-xs font-medium text-[var(--foreground)]">
                                  {item.label}
                                </div>
                                <div className="truncate text-[11px] text-[var(--muted-foreground)]">
                                  {item.description}
                                </div>
                              </div>
                            </div>
                            {item.shortcut ? (
                              <kbd className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--card)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                                {item.shortcut}
                              </kbd>
                            ) : isSelected ? (
                              <ArrowRight
                                className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                                aria-hidden="true"
                              />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            <footer className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--app-bg)] px-4 py-2 font-mono text-[10px] text-[var(--muted-foreground)]">
              <span className="inline-flex items-center gap-1.5">
                <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
                ↑↓ Navigate · Enter Select
              </span>
              <span>Esc Close</span>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}
