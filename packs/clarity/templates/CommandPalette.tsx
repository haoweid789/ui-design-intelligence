"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import {
  BookOpen,
  Command,
  Compass,
  FolderSimple,
  KeyReturn,
  MagnifyingGlass,
  SlidersHorizontal,
  X,
} from "@phosphor-icons/react";

export type ClarityCommandGroup =
  | "Recent Briefs"
  | "Source Collections"
  | "Workspace Actions";

export interface CommandPaletteItem {
  id: string;
  label: string;
  description: string;
  group: ClarityCommandGroup;
  shortcut?: string;
}

const DEFAULT_ITEMS: readonly CommandPaletteItem[] = [
  {
    id: "brief-grid-storage",
    label: "Utility-scale LFP vs. sodium-ion levelized costs",
    description: "Open 6-source grounded brief updated 14m ago",
    group: "Recent Briefs",
    shortcut: "1",
  },
  {
    id: "brief-water-reuse",
    label: "Municipal potable water reuse permitting standards",
    description: "Inspect 9 regulatory filings and engineering briefs",
    group: "Recent Briefs",
    shortcut: "2",
  },
  {
    id: "col-regulatory",
    label: "Arbor Grid & Regulatory Archive",
    description: "Scope queries to verified filings on arbor.example.com",
    group: "Source Collections",
  },
  {
    id: "col-academic",
    label: "Kestrel Peer-Reviewed Energy Corpus",
    description: "Prioritize academic preprints and primary lab measurements",
    group: "Source Collections",
  },
  {
    id: "action-citation-style",
    label: "Switch citation label style (Numeric / Domain)",
    description: "Toggle inline [1] chips vs. publisher domain tags",
    group: "Workspace Actions",
    shortcut: "C",
  },
  {
    id: "action-preferences",
    label: "Open Retrieval & Citation Preferences",
    description: "Configure default depth mode, primary-only lock, and theme",
    group: "Workspace Actions",
    shortcut: ",",
  },
];

function GroupIcon({ group }: { group: ClarityCommandGroup }) {
  if (group === "Recent Briefs") {
    return <BookOpen className="h-4 w-4 shrink-0 text-[var(--cl-accent-ink)]" aria-hidden="true" />;
  }
  if (group === "Source Collections") {
    return <FolderSimple className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />;
  }
  return <SlidersHorizontal className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />;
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
 * Keyboard-first Clarity Cmd/Ctrl+K command palette for jumping across grounded briefs,
 * source collections, and retrieval settings with nested Escape isolation and focus restoration.
 */
export function CommandPalette({
  open: controlledOpen,
  onOpenChange,
  items = DEFAULT_ITEMS,
  onSelectItem,
  placeholder = "Search research briefs, source collections, or workspace actions...",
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
        item.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  const grouped = useMemo(() => {
    const order: readonly ClarityCommandGroup[] = [
      "Recent Briefs",
      "Source Collections",
      "Workspace Actions",
    ];
    return order
      .map((group) => ({
        group,
        entries: filtered.filter((item) => item.group === group),
      }))
      .filter((section) => section.entries.length > 0);
  }, [filtered]);

  useEffect(() => {
    function handleGlobalShortcut(event: globalThis.KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        const next = !isOpen;
        if (controlledOpen === undefined) {
          setInternalOpen(next);
        }
        onOpenChange?.(next);
      }
    }
    window.addEventListener("keydown", handleGlobalShortcut);
    return () => window.removeEventListener("keydown", handleGlobalShortcut);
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

  function selectItem(item: CommandPaletteItem) {
    onSelectItem?.(item);
    setOpen(false);
  }

  function handleDialogKeyDown(event: KeyboardEvent<HTMLDivElement>) {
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
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
      return;
    }
    if (event.key === "Enter" && filtered[clampedIndex]) {
      event.preventDefault();
      selectItem(filtered[clampedIndex]);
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
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs text-[var(--muted-foreground)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
        >
          <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Search research...</span>
          <kbd className="ml-1 inline-flex items-center gap-0.5 rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
            <Command className="h-2.5 w-2.5" aria-hidden="true" />K
          </kbd>
        </button>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--cl-backdrop)] px-4 pt-[12vh] backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onKeyDown={handleDialogKeyDown}
            onClick={(event) => event.stopPropagation()}
            className="cl-focus-settle w-full max-w-xl overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--cl-shadow-elevated)]"
          >
            <h2 id={titleId} className="sr-only">
              Clarity Research Command Palette
            </h2>

            <div className="flex items-center gap-2.5 border-b border-[var(--border)] bg-[var(--background)] px-4 py-3">
              <MagnifyingGlass
                className="h-4 w-4 shrink-0 text-[var(--cl-accent-ink)]"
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
                className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div
              id={listboxId}
              role="listbox"
              aria-label="Research workspace commands"
              className="max-h-[340px] overflow-y-auto p-2"
            >
              {grouped.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2 px-4 py-10 text-center">
                  <Compass className="h-6 w-6 text-[var(--muted-foreground)]" aria-hidden="true" />
                  <p className="cl-display text-base text-[var(--foreground)]">
                    No matching briefs or collections
                  </p>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Try another topic keyword or press Escape to return to your workspace.
                  </p>
                </div>
              ) : (
                grouped.map((section) => (
                  <div key={section.group} className="mb-2 last:mb-0">
                    <div className="px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                      {section.group}
                    </div>
                    <div className="space-y-0.5">
                      {section.entries.map((item) => {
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
                            onClick={() => selectItem(item)}
                            className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-left transition-colors ${
                              isSelected
                                ? "border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]"
                                : "border border-transparent text-[var(--cl-ink-secondary)] hover:bg-[var(--surface)]/60"
                            }`}
                          >
                            <div className="flex min-w-0 items-start gap-2.5">
                              <span className="mt-0.5">
                                <GroupIcon group={item.group} />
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
                              <kbd className="shrink-0 rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)] cl-tabular">
                                {item.shortcut}
                              </kbd>
                            ) : isSelected ? (
                              <KeyReturn
                                className="h-3.5 w-3.5 shrink-0 text-[var(--cl-accent-ink)]"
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

            <footer className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-[10px] text-[var(--muted-foreground)]">
              <span>↑↓ Navigate · Enter Open</span>
              <span>Esc Close</span>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}
