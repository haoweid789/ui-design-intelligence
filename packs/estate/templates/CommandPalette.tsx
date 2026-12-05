"use client";

import { useEffect, useState } from "react";
import { Buildings, Calculator, HouseLine, MagnifyingGlass, MapPin, X } from "@phosphor-icons/react";

export interface CommandItem {
  id: string;
  label: string;
  shortcut?: string;
  group: string;
}

const DEFAULT_COMMANDS: CommandItem[] = [
  { id: "p1", label: "North Hill District · Homes for Sale", shortcut: "B", group: "Buy" },
  { id: "p2", label: "Harbor Quays · Riverfront Rentals", shortcut: "R", group: "Rent" },
  { id: "p3", label: "Open Monthly Mortgage Estimator", shortcut: "M", group: "Tools" },
  { id: "p4", label: "View Saved Property Shortlist", shortcut: "S", group: "Saved" },
];

/**
 * Keyboard-navigable Estate ⌘K property & neighborhood search dialog supporting ↑/↓/Enter/Esc.
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  items?: CommandItem[];
  onSelect?: (id: string) => void;
}) {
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
      aria-label="Search neighborhoods, listings, or tools"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4 pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--es-shadow-card)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-3.5 py-2.5">
          <MagnifyingGlass className="h-4 w-4 text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            aria-label="Search area, postcode, or tool"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Search area, postcode, or tool..."
            className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close palette"
            onClick={onClose}
            className="rounded p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-64 overflow-y-auto p-1.5 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No matching neighborhoods or views.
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
                className={`flex w-full items-center justify-between rounded-[var(--radius-btn)] px-3 py-2 text-left text-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                  idx === clampedIdx
                    ? "bg-[var(--accent-wash)] text-[var(--foreground)] font-medium"
                    : "text-[var(--foreground)] hover:bg-[var(--surface)]"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  {item.group === "Tools" ? (
                    <Calculator className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                  ) : item.group === "Rent" ? (
                    <Buildings className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                  ) : item.group === "Saved" ? (
                    <MapPin className="h-3.5 w-3.5 text-[var(--es-coral)]" aria-hidden="true" />
                  ) : (
                    <HouseLine className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                  )}
                  <span>{item.label}</span>
                </span>
                {item.shortcut && (
                  <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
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
