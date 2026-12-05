"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowRight,
  Command,
  Cube,
  MagnifyingGlass,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type CatalogBadgeTone } from "./StatusBadge";

export type PaletteCategory = "All" | "Components" | "Viewports" | "Addons" | "Tokens";

export interface WorkshopCommandItem {
  id: string;
  label: string;
  description: string;
  category: Exclude<PaletteCategory, "All">;
  shortcut?: string[];
  badgeTone?: CatalogBadgeTone;
  badgeLabel?: string;
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items?: WorkshopCommandItem[];
  onSelectItem?: (item: WorkshopCommandItem) => void;
  enableHotkey?: boolean;
}

const DEFAULT_COMMANDS: WorkshopCommandItem[] = [
  {
    id: "story-action-button",
    label: "Primitives / ActionButton / Primary",
    description: "Inspect AA coral-pink fill, icon slots, and loading prop states",
    category: "Components",
    shortcut: ["G", "B"],
    badgeTone: "passed",
    badgeLabel: "AA Pass",
  },
  {
    id: "story-device-deck",
    label: "Patterns / ViewportDeck / Cross-Platform",
    description: "Preview responsive mobile 390px and tablet 768px stage frames",
    category: "Components",
    shortcut: ["G", "V"],
    badgeTone: "cyan",
    badgeLabel: "6 stories",
  },
  {
    id: "viewport-mobile-390",
    label: "Switch Viewport -> Mobile Portrait (390px)",
    description: "Resizes stage bezel smoothly to 390x720 with touch rulers",
    category: "Viewports",
    shortcut: ["1"],
  },
  {
    id: "viewport-tablet-768",
    label: "Switch Viewport -> Tablet Deck (768px)",
    description: "Applies 768px split container frame and breakpoint ruler",
    category: "Viewports",
    shortcut: ["2"],
  },
  {
    id: "addon-a11y-audit",
    label: "Run Accessibility Contrast & Focus Check",
    description: "Verifies WCAG 2.2 AA contrast and focus rings on active story",
    category: "Addons",
    shortcut: ["A"],
    badgeTone: "coral",
    badgeLabel: "Pinned",
  },
  {
    id: "tokens-export-dtcg",
    label: "Inspect W3C DTCG Token Registry",
    description: "Jump to dual-mode Light/Dark color, radius, and motion tokens",
    category: "Tokens",
    shortcut: ["T"],
    badgeTone: "neutral",
    badgeLabel: "v2.2.0",
  },
];

const CATEGORIES: PaletteCategory[] = ["All", "Components", "Viewports", "Addons", "Tokens"];

/**
 * Keyboard-first workshop command palette (Cmd+K / Ctrl+K) with instant story jump,
 * category tabs, ArrowUp/ArrowDown navigation, and two-stage nested Escape dismissal.
 */
export function CommandPalette({
  open,
  onOpenChange,
  items = DEFAULT_COMMANDS,
  onSelectItem,
  enableHotkey = true,
}: CommandPaletteProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const listId = useId();
  const titleId = useId();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<PaletteCategory>("All");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!enableHotkey) return;
    function onGlobalKey(event: globalThis.KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    }
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [enableHotkey, open, onOpenChange]);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      window.requestAnimationFrame(() => inputRef.current?.focus());
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (!needle) return true;
      return (
        item.label.toLowerCase().includes(needle) ||
        item.description.toLowerCase().includes(needle) ||
        item.category.toLowerCase().includes(needle)
      );
    });
  }, [items, query, category]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, category, open]);

  if (!open) return null;

  const activeItem = filtered[activeIndex];

  function handleSelect(item: WorkshopCommandItem) {
    onSelectItem?.(item);
    onOpenChange(false);
  }

  function handleDialogKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      if (query.length > 0 || category !== "All") {
        setQuery("");
        setCategory("All");
        return;
      }
      onOpenChange(false);
      return;
    }

    if (event.key === "ArrowDown" && filtered.length > 0) {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === "ArrowUp" && filtered.length > 0) {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter" && activeItem) {
      event.preventDefault();
      handleSelect(activeItem);
    }
  }

  return (
    <div
      role="presentation"
      onClick={() => onOpenChange(false)}
      style={{
        backgroundColor: "color-mix(in srgb, var(--app-bg) 72%, transparent)",
      }}
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[11vh] backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={handleDialogKeyDown}
        className="ct-chrome ct-stage-glide w-full max-w-[640px] overflow-hidden rounded-[12px] text-[var(--foreground)]"
      >
        <h2 id={titleId} className="sr-only">
          Catalog component workshop command palette
        </h2>

        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass
            className="h-4 w-4 shrink-0 text-[var(--ct-cyan)]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={filtered.length > 0}
            aria-controls={listId}
            aria-activedescendant={activeItem ? `${listId}-${activeItem.id}` : undefined}
            aria-label="Jump to components, viewports, addons, or tokens"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Jump to story, viewport preset, or addon check..."
            className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--ct-ink-faint)] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--ct-surface-hover)] hover:text-[var(--foreground)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Workshop command categories"
          className="flex flex-wrap items-center gap-1.5 border-b border-[var(--border)] px-4 py-2"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                style={
                  active
                    ? {
                        backgroundColor: "var(--ct-pin-cyan-bg)",
                        borderColor: "var(--ct-pin-cyan-border)",
                        color: "var(--ct-pin-cyan-ink)",
                      }
                    : undefined
                }
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] transition-colors duration-150 ${
                  active
                    ? "font-medium"
                    : "border-transparent text-[var(--muted-foreground)] hover:bg-[var(--ct-surface-hover)] hover:text-[var(--foreground)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div
          id={listId}
          role="listbox"
          aria-label="Matching workshop items"
          className="max-h-[320px] overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
              <Cube className="h-6 w-6 text-[var(--muted-foreground)]" aria-hidden="true" />
              <p className="mt-2 text-sm font-medium text-[var(--foreground)]">
                No matching stories or controls
              </p>
              <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                Clear the query or press Esc to show all workshop entries.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
                className="mt-3 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 font-mono text-xs text-[var(--foreground)] hover:border-[var(--ct-border-strong)]"
              >
                Clear Filters (Esc)
              </button>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  id={`${listId}-${item.id}`}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(item)}
                  style={
                    selected
                      ? { backgroundColor: "var(--ct-surface-active)" }
                      : undefined
                  }
                  className="flex w-full items-center justify-between gap-3 rounded-[8px] px-3 py-2.5 text-left transition-colors duration-150 hover:bg-[var(--ct-surface-hover)]"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="truncate text-sm font-medium text-[var(--foreground)]">
                        {item.label}
                      </span>
                      {item.badgeTone && item.badgeLabel && (
                        <StatusBadge tone={item.badgeTone} label={item.badgeLabel} />
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[var(--muted-foreground)]">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {item.shortcut?.map((keyCap) => (
                      <kbd key={keyCap} className="ct-kbd">
                        {keyCap}
                      </kbd>
                    ))}
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[var(--muted-foreground)]"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--ct-panel-inset)] px-4 py-2 font-mono text-[10.5px] text-[var(--muted-foreground)]">
          <span className="inline-flex items-center gap-1.5">
            <Command className="h-3 w-3" aria-hidden="true" />
            Arrows navigate · Enter open story
          </span>
          <span>Esc clears filter, then closes</span>
        </div>
      </div>
    </div>
  );
}
