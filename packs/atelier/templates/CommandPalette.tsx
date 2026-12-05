"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Bag,
  BookOpen,
  Calendar,
  Compass,
  MagnifyingGlass,
  Sparkle,
  X,
} from "@phosphor-icons/react";

export interface CommandItem {
  id: string;
  label: string;
  group: "Collection" | "Concierge" | "Monograph" | "Bag";
  sku?: string;
  shortcut?: string;
}

const DEFAULT_COMMANDS: CommandItem[] = [
  { id: "c1", label: "Autumn Archive · Double-Faced Wool Overcoat", group: "Collection", sku: "MV-26-001", shortcut: "1" },
  { id: "c2", label: "Kestrel Objects · Brushed Bronze Table Lamp", group: "Collection", sku: "KS-26-042", shortcut: "2" },
  { id: "c3", label: "Book Private Salon Fitting Appointment", group: "Concierge", shortcut: "A" },
  { id: "c4", label: "Read Craftsmanship & Material Monograph", group: "Monograph", shortcut: "M" },
  { id: "c5", label: "Open Private Shopping Bag", group: "Bag", shortcut: "B" },
];

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: CommandItem[];
  onSelect?: (id: string) => void;
}

/**
 * Keyboard-navigable Atelier ⌘K archive & concierge command dialog with 0px sharp edges,
 * ArrowUp/ArrowDown/Enter traversal, and nested Escape dismissal.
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
    `${item.label} ${item.group} ${item.sku ?? ""}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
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
      aria-label="Search archive, editions, or salon services"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-24"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-none border border-[var(--at-underline)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--at-shadow-plinth)]"
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <MagnifyingGlass className="h-4 w-4 text-[var(--muted-foreground)]" weight="light" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            aria-label="Search archive, SKU, or concierge service"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="SEARCH ARCHIVE, SKU, OR SALON SERVICE..."
            className="w-full bg-transparent text-[11px] uppercase tracking-[0.10em] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close command palette"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-none text-[var(--muted-foreground)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <X className="h-3.5 w-3.5" weight="light" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto divide-y divide-[var(--border)]">
          {filtered.length === 0 ? (
            <div className="px-6 py-10 text-center font-mono text-[11px] uppercase tracking-[0.10em] text-[var(--muted-foreground)]">
              No matching archive entries.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === clampedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelect?.(item.id);
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-none px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                    isSelected
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "bg-[var(--popover)] text-[var(--foreground)] hover:bg-[var(--at-packshot)]"
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    {item.group === "Concierge" ? (
                      <Calendar className="h-3.5 w-3.5 shrink-0" weight="light" aria-hidden="true" />
                    ) : item.group === "Monograph" ? (
                      <BookOpen className="h-3.5 w-3.5 shrink-0" weight="light" aria-hidden="true" />
                    ) : item.group === "Bag" ? (
                      <Bag className="h-3.5 w-3.5 shrink-0" weight="light" aria-hidden="true" />
                    ) : item.sku ? (
                      <Sparkle className="h-3.5 w-3.5 shrink-0" weight="light" aria-hidden="true" />
                    ) : (
                      <Compass className="h-3.5 w-3.5 shrink-0" weight="light" aria-hidden="true" />
                    )}
                    <span className="truncate text-[11px] font-medium uppercase tracking-[0.10em]">
                      {item.label}
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    {item.sku && (
                      <span
                        className={`font-mono text-[10px] ${
                          isSelected ? "opacity-80" : "text-[var(--muted-foreground)]"
                        }`}
                      >
                        {item.sku}
                      </span>
                    )}
                    {item.shortcut ? (
                      <kbd
                        className={`rounded-none border px-1.5 py-0.5 font-mono text-[10px] ${
                          isSelected
                            ? "border-current opacity-85"
                            : "border-[var(--border)] text-[var(--muted-foreground)]"
                        }`}
                      >
                        {item.shortcut}
                      </kbd>
                    ) : (
                      <ArrowRight className="h-3 w-3" weight="light" aria-hidden="true" />
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
