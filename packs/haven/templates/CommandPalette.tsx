"use client";

import { useEffect, useState } from "react";
import {
  Bed,
  Compass,
  Heart,
  MagnifyingGlass,
  MapPin,
  Sparkle,
  X,
} from "@phosphor-icons/react";

export interface CommandItem {
  id: string;
  label: string;
  shortcut?: string;
  group: string;
}

const DEFAULT_COMMANDS: CommandItem[] = [
  { id: "dest-coast", label: "Northstar Coast · Oceanfront Cottages", shortcut: "C", group: "Destinations" },
  { id: "dest-ridge", label: "Arbor Ridge · Timber Cabins & Saunas", shortcut: "A", group: "Destinations" },
  { id: "col-retreats", label: "Wellness Retreats · Curated Stays", shortcut: "R", group: "Collections" },
  { id: "saved-wishlist", label: "Open Saved Stays Wishlist", shortcut: "W", group: "Saved" },
  { id: "host-pricing", label: "Host Seasonal Rate Calendar", shortcut: "H", group: "Host Tools" },
];

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: CommandItem[];
  onSelect?: (id: string) => void;
}

/**
 * Keyboard-navigable Haven ⌘K destination, collection, and host-tool command palette
 * supporting ↑/↓/Enter traversal and nested Escape dismissal.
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
    `${item.label} ${item.group}`.toLowerCase().includes(query.toLowerCase()),
  );
  const clampedIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => Math.min(Math.max(0, filtered.length - 1), i + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter" && filtered[clampedIdx]) {
        onSelect?.(filtered[clampedIdx].id);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, filtered, clampedIdx, onSelect]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search destinations, stay collections, or host tools"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4 pt-24"
      onClick={onClose}
    >
      <div
        className="hv-sheet-glide w-full max-w-md overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--hv-shadow-float)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-3.5 py-2.5">
          <MagnifyingGlass
            className="h-4 w-4 text-[var(--muted-foreground)]"
            aria-hidden="true"
          />
          <input
            type="text"
            autoFocus
            aria-label="Search destination, collection, or shortcut"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Search destination, retreat, or tool..."
            className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close palette"
            onClick={onClose}
            className="rounded-full p-1 text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-64 overflow-y-auto p-1.5 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No matching destinations or views.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelect?.(item.id);
                  onClose();
                }}
                className={`flex w-full items-center justify-between rounded-[var(--radius-btn)] px-3 py-2 text-left text-xs transition-colors ${
                  idx === clampedIdx
                    ? "bg-[var(--accent-wash)] text-[var(--foreground)] font-medium"
                    : "text-[var(--foreground)] hover:bg-[var(--surface)]"
                }`}
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  {item.group === "Saved" ? (
                    <Heart
                      className="h-3.5 w-3.5 shrink-0 text-[var(--hv-coral)]"
                      weight="fill"
                      aria-hidden="true"
                    />
                  ) : item.group === "Collections" ? (
                    <Sparkle
                      className="h-3.5 w-3.5 shrink-0 text-[var(--hv-coral)]"
                      aria-hidden="true"
                    />
                  ) : item.group === "Host Tools" ? (
                    <Bed
                      className="h-3.5 w-3.5 shrink-0 text-[var(--foreground)]"
                      aria-hidden="true"
                    />
                  ) : item.group === "Destinations" ? (
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-[var(--hv-coral)]"
                      aria-hidden="true"
                    />
                  ) : (
                    <Compass
                      className="h-3.5 w-3.5 shrink-0 text-[var(--foreground)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="truncate">{item.label}</span>
                </span>
                {item.shortcut && (
                  <kbd className="ml-2 shrink-0 rounded border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                    {item.shortcut}
                  </kbd>
                )}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
