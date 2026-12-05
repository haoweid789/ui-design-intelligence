"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Chat,
  Command,
  FileText,
  KeyReturn,
  MagnifyingGlass,
  SlidersHorizontal,
  Sparkle,
  X,
} from "@phosphor-icons/react";

export type CommandCategory = "Quick Prompts" | "Artifacts" | "Navigation";

export interface CommandPaletteItem {
  id: string;
  label: string;
  description: string;
  category: CommandCategory;
  shortcut?: string;
}

const DEFAULT_ITEMS: readonly CommandPaletteItem[] = [
  {
    id: "prompt-synthesize",
    label: "Synthesize attached research notes",
    description: "Draft an executive brief with grounded citation anchors",
    category: "Quick Prompts",
    shortcut: "P",
  },
  {
    id: "prompt-critique",
    label: "Editorial clarity pass",
    description: "Tighten prose to 65ch cadence and verify neutral tone",
    category: "Quick Prompts",
    shortcut: "E",
  },
  {
    id: "artifact-brief",
    label: "Architecture Brief.md (v2)",
    description: "Open live side-by-side specification artifact",
    category: "Artifacts",
  },
  {
    id: "artifact-evals",
    label: "Citation Benchmark Table",
    description: "Inspect 128k recall and calibration scorecard",
    category: "Artifacts",
  },
  {
    id: "nav-library",
    label: "Jump to Publication Index",
    description: "Browse dated research essays and policy memos",
    category: "Navigation",
  },
  {
    id: "nav-settings",
    label: "Workspace & Tone Preferences",
    description: "Configure default model temperature, citations, and theme",
    category: "Navigation",
    shortcut: ",",
  },
];

function CategoryIcon({ category }: { category: CommandCategory }) {
  if (category === "Quick Prompts") {
    return <Sparkle className="h-4 w-4 shrink-0 text-[var(--accent)]" />;
  }
  if (category === "Artifacts") {
    return <FileText className="h-4 w-4 shrink-0 text-[var(--al-info)]" />;
  }
  return <BookOpen className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" />;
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
 * Warm Alabaster Cmd/Ctrl+K editorial command palette for quick prompts,
 * live artifacts, and workspace navigation.
 */
export function CommandPalette({
  open: controlledOpen,
  onOpenChange,
  items = DEFAULT_ITEMS,
  onSelectItem,
  placeholder = "Search prompts, artifacts, or workspace actions...",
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
    const order: CommandCategory[] = ["Quick Prompts", "Artifacts", "Navigation"];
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
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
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
          className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs text-[var(--muted-foreground)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--foreground)] cursor-pointer"
        >
          <MagnifyingGlass className="h-3.5 w-3.5" />
          <span>Search workspace...</span>
          <kbd className="ml-2 inline-flex items-center gap-0.5 rounded-[6px] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
            <Command className="h-2.5 w-2.5" />K
          </kbd>
        </button>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--al-backdrop)] backdrop-blur-xs px-4 pt-[12vh]"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onKeyDown={handleDialogKeyDown}
            onClick={(event) => event.stopPropagation()}
            className="al-paper-rise w-full max-w-xl overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] shadow-lg"
          >
            <h2 id={titleId} className="sr-only">
              Editorial Command Palette
            </h2>

            <div className="flex items-center gap-2.5 border-b border-[var(--border)] bg-[var(--background)] px-4 py-3">
              <MagnifyingGlass className="h-4 w-4 shrink-0 text-[var(--accent)]" />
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
                className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div
              id={listboxId}
              role="listbox"
              aria-label="Workspace actions"
              className="max-h-[340px] overflow-y-auto p-2"
            >
              {grouped.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2 px-4 py-10 text-center">
                  <Chat className="h-6 w-6 text-[var(--muted-foreground)]" />
                  <p className="al-display text-sm text-[var(--foreground)]">
                    No matching prompts or artifacts
                  </p>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Try another keyword or press Escape to return to your draft.
                  </p>
                </div>
              ) : (
                grouped.map((group) => (
                  <div key={group.category} className="mb-2 last:mb-0">
                    <div className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                      {group.category}
                    </div>
                    <div className="space-y-0.5">
                      {group.entries.map((item) => {
                        const flatIdx = filtered.findIndex((entry) => entry.id === item.id);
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
                            className={`flex w-full items-center justify-between gap-3 rounded-[10px] px-3 py-2.5 text-left transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-[var(--surface)] text-[var(--foreground)] border border-[var(--border)]"
                                : "border border-transparent text-[var(--al-ink-soft)] hover:bg-[var(--surface)]/60"
                            }`}
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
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
                              <kbd className="shrink-0 rounded-[6px] border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                                {item.shortcut}
                              </kbd>
                            ) : isSelected ? (
                              <KeyReturn className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            <footer className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-[10px] text-[var(--muted-foreground)]">
              <span className="inline-flex items-center gap-1.5">
                <SlidersHorizontal className="h-3 w-3" />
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
