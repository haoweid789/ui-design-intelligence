"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  Archive,
  BookOpen,
  Command,
  Highlighter,
  KeyReturn,
  MagnifyingGlass,
  SlidersHorizontal,
  X,
} from "@phosphor-icons/react";

export type LetterCommandCategory = "Letters" | "Editorial Actions" | "Navigation";

export interface CommandPaletteItem {
  id: string;
  label: string;
  description: string;
  category: LetterCommandCategory;
  shortcut?: string;
}

const DEFAULT_ITEMS: readonly CommandPaletteItem[] = [
  {
    id: "letter-autumn",
    label: "Autumn Product Letter (Issue 042)",
    description: "Read the single-page manifesto with highlighted decisions",
    category: "Letters",
    shortcut: "L",
  },
  {
    id: "letter-handbook",
    label: "Calm Writing Handbook",
    description: "64ch measure guidelines and plain-spoken microcopy rules",
    category: "Letters",
  },
  {
    id: "action-toggle-highlights",
    label: "Toggle yellow marker highlights",
    description: "Show or hide inline highlighter strokes across the studio",
    category: "Editorial Actions",
    shortcut: "H",
  },
  {
    id: "action-new-checkin",
    label: "Compose pastel team check-in",
    description: "Start a dated note on mint, lilac, peach, or sky stationery",
    category: "Editorial Actions",
    shortcut: "N",
  },
  {
    id: "nav-archive",
    label: "Open Published Archive",
    description: "Filter past memos and release notes by topic",
    category: "Navigation",
    shortcut: "A",
  },
  {
    id: "nav-settings",
    label: "Reading & Paper Preferences",
    description: "Adjust reading measure, default topic, and evening dark mode",
    category: "Navigation",
    shortcut: ",",
  },
];

function CategoryIcon({ category }: { category: LetterCommandCategory }) {
  if (category === "Letters") {
    return <BookOpen className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />;
  }
  if (category === "Editorial Actions") {
    return <Highlighter className="h-4 w-4 shrink-0 text-[var(--warning)]" aria-hidden="true" />;
  }
  return <Archive className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />;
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
 * Keyboard-first Cmd/Ctrl+K Letterpress command palette with Escape focus restore.
 */
export function CommandPalette({
  open: controlledOpen,
  onOpenChange,
  items = DEFAULT_ITEMS,
  onSelectItem,
  placeholder = "Jump to a letter, toggle highlights, or search archive...",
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
        item.category.toLowerCase().includes(q),
    );
  }, [items, query]);

  const safeIndex = filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : 0;

  useEffect(() => {
    function handleGlobalKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(!isOpen);
      }
    }
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const frame = window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }
    setQuery("");
    setSelectedIndex(0);
    previousFocusRef.current?.focus();
    return undefined;
  }, [isOpen]);

  function handleSelect(item: CommandPaletteItem) {
    onSelectItem?.(item);
    setOpen(false);
  }

  return (
    <>
      {showTrigger && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs font-medium text-[var(--muted-foreground)] transition-colors hover:border-[var(--input)] hover:text-[var(--foreground)] cursor-pointer"
        >
          <Command className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Quick jump</span>
          <kbd className="rounded-[4px] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--foreground)]">
            ⌘K
          </kbd>
        </button>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--lp-backdrop)] px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setOpen(false);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              event.stopPropagation();
              setOpen(false);
            } else if (event.key === "ArrowDown") {
              event.preventDefault();
              setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setSelectedIndex((prev) =>
                filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
              );
            } else if (event.key === "Enter" && filtered[safeIndex]) {
              event.preventDefault();
              handleSelect(filtered[safeIndex]);
            }
          }}
        >
          <div className="lp-page-settle w-full max-w-[560px] overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--card)] shadow-[var(--lp-shadow-popover)]">
            <h2 id={titleId} className="sr-only">
              Letterpress command palette
            </h2>

            <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
              <MagnifyingGlass className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls={listboxId}
                aria-activedescendant={
                  filtered[safeIndex] ? `${listboxId}-${filtered[safeIndex].id}` : undefined
                }
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSelectedIndex(0);
                }}
                placeholder={placeholder}
                className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div
              id={listboxId}
              role="listbox"
              aria-label="Matching commands"
              className="max-h-[340px] overflow-y-auto p-2"
            >
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <SlidersHorizontal className="h-5 w-5 text-[var(--muted-foreground)]" aria-hidden="true" />
                  <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                    No letters or actions match &ldquo;{query}&rdquo;.
                  </p>
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      id={`${listboxId}-${item.id}`}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => handleSelect(item)}
                      className={`flex w-full items-center justify-between gap-3 rounded-[8px] px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-[var(--lp-surface-selected)] text-[var(--foreground)]"
                          : "text-[var(--foreground)] hover:bg-[var(--muted)]/50"
                      }`}
                    >
                      <span className="flex min-w-0 items-start gap-2.5">
                        <span className="mt-0.5">
                          <CategoryIcon category={item.category} />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium text-[var(--foreground)]">
                            {item.label}
                          </span>
                          <span className="block truncate text-xs text-[var(--muted-foreground)]">
                            {item.description}
                          </span>
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5">
                        {item.shortcut && (
                          <kbd className="rounded-[4px] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--foreground)]">
                            {item.shortcut}
                          </kbd>
                        )}
                        {active && (
                          <KeyReturn className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--app-bg)] px-4 py-2 font-mono text-[11px] text-[var(--muted-foreground)]">
              <span>↑↓ navigate · Enter open</span>
              <span>Esc close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
