"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowRight,
  Command,
  MagnifyingGlass,
  Sparkle,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type ApertureBadgeTone } from "./StatusBadge";

export type CommandCategory = "All" | "Models" | "Presets" | "Timeline" | "Workspace";

export interface StudioCommandItem {
  id: string;
  label: string;
  description: string;
  category: Exclude<CommandCategory, "All">;
  shortcut?: string[];
  badgeTone?: ApertureBadgeTone;
  badgeLabel?: string;
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items?: StudioCommandItem[];
  onSelectItem?: (item: StudioCommandItem) => void;
  enableHotkey?: boolean;
}

const DEFAULT_ITEMS: StudioCommandItem[] = [
  {
    id: "model-kestrel-motion",
    label: "Switch to Kestrel-Motion 2.4",
    description: "21:9 anamorphic temporal diffusion at 24 fps",
    category: "Models",
    shortcut: ["M", "1"],
    badgeTone: "motion",
    badgeLabel: "24 fps",
  },
  {
    id: "model-vesper-still",
    label: "Switch to Vesper Still Photoreal",
    description: "High-detail 35mm cinema still synthesis",
    category: "Models",
    shortcut: ["M", "2"],
    badgeTone: "rendered",
    badgeLabel: "4K",
  },
  {
    id: "preset-anamorphic",
    label: "Apply 21:9 Anamorphic Preset",
    description: "Locks aspect 21:9, CFG 7.5, and Slow Push dolly",
    category: "Presets",
    shortcut: ["P", "A"],
  },
  {
    id: "timeline-extend",
    label: "Extend Active Shot (+4s)",
    description: "Appends motion continuation pass to current timeline selection",
    category: "Timeline",
    shortcut: ["E"],
    badgeTone: "synthesizing",
    badgeLabel: "+4s",
  },
  {
    id: "workspace-export",
    label: "Export Reel 04 Master Package",
    description: "Downloads MP4 master and JetBrains Mono seed manifest",
    category: "Workspace",
    shortcut: ["⇧", "E"],
  },
  {
    id: "workspace-settings",
    label: "Open Studio Defaults & Theme Settings",
    description: "Configure default aspect ratio, FPS, seed lock, and paper mode",
    category: "Workspace",
    shortcut: ["⌘", ","],
  },
];

const CATEGORIES: CommandCategory[] = ["All", "Models", "Presets", "Timeline", "Workspace"];

/**
 * Keyboard-first cinema command palette (Cmd+K / Ctrl+K) with synchronous filtering,
 * ArrowUp/ArrowDown navigation, and two-stage nested Escape (clears filters before closing).
 */
export function CommandPalette({
  open,
  onOpenChange,
  items = DEFAULT_ITEMS,
  onSelectItem,
  enableHotkey = true,
}: CommandPaletteProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const listId = useId();
  const titleId = useId();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CommandCategory>("All");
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
      const matchesCat = category === "All" || item.category === category;
      if (!matchesCat) return false;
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

  function handleSelect(item: StudioCommandItem) {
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
      style={{ backgroundColor: "rgba(5, 7, 14, 0.64)" }}
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleDialogKeyDown}
        className="ap-glass ap-shutter-reveal w-full max-w-[620px] overflow-hidden rounded-[12px] text-[var(--foreground)]"
      >
        <h2 id={titleId} className="sr-only">
          Aperture studio command palette
        </h2>

        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass
            className="h-4 w-4 shrink-0 text-[var(--primary)]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={activeItem ? `${listId}-${activeItem.id}` : undefined}
            aria-label="Filter models, aspect presets, and studio actions"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter models, aspect presets, or timeline actions..."
            className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--ap-ink-faint)] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] text-[var(--muted-foreground)] hover:bg-[var(--ap-surface-hover)] hover:text-[var(--foreground)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Command categories"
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
                        backgroundColor: "var(--ap-pill-indigo-bg)",
                        borderColor: "var(--ap-pill-indigo-border)",
                        color: "var(--ap-pill-indigo-ink)",
                      }
                    : undefined
                }
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] transition-colors duration-150 ${
                  active
                    ? "font-medium"
                    : "border-transparent text-[var(--muted-foreground)] hover:bg-[var(--ap-surface-hover)] hover:text-[var(--foreground)]"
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
          aria-label="Matching studio commands"
          className="max-h-[320px] overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
              <Sparkle className="h-6 w-6 text-[var(--muted-foreground)]" aria-hidden="true" />
              <p className="mt-2 text-sm font-medium text-[var(--foreground)]">
                No matching studio commands
              </p>
              <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                Clear the query or press Esc to return to all cinema actions.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
                className="mt-3 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 font-mono text-xs text-[var(--foreground)] hover:border-[var(--ap-border-strong)]"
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
                      ? { backgroundColor: "var(--ap-surface-active)" }
                      : undefined
                  }
                  className="flex w-full items-center justify-between gap-3 rounded-[8px] px-3 py-2.5 text-left transition-colors duration-150 hover:bg-[var(--ap-surface-hover)]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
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
                      <kbd key={keyCap} className="ap-kbd">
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

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--ap-panel-inset)] px-4 py-2 font-mono text-[10.5px] text-[var(--muted-foreground)]">
          <span className="inline-flex items-center gap-1.5">
            <Command className="h-3 w-3" aria-hidden="true" />
            Arrows navigate · Enter run
          </span>
          <span>Esc clears filter, then closes</span>
        </div>
      </div>
    </div>
  );
}
