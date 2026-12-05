"use client";

import { useEffect, useState } from "react";
import { MagnifyingGlass, TerminalWindow, X } from "@phosphor-icons/react";

export interface CommandAction {
  id: string;
  label: string;
  shortcut?: string;
  onSelect: () => void;
}

/**
 * Neo-brutalist Arcade command palette (⌘K / Ctrl+K) with 2px borders,
 * hard offset shadow, keyboard ArrowUp/Down/Enter navigation, and nested Escape close.
 */
export function CommandPalette({
  open,
  onClose,
  actions,
}: {
  open: boolean;
  onClose: () => void;
  actions: CommandAction[];
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key === "ArrowDown" && filtered.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filtered.length);
        return;
      }
      if (e.key === "ArrowUp" && filtered.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
        return;
      }
      if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].onSelect();
        onClose();
      }
    }
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, onClose, filtered, activeIndex]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-[var(--radius-card)] border-2 border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--ar-shadow-card)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b-2 border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
          <MagnifyingGlass
            aria-hidden="true"
            className="h-4 w-4 text-[var(--muted-foreground)]"
            weight="bold"
          />
          <input
            type="text"
            autoFocus
            aria-label="Search store commands"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search drops..."
            className="w-full bg-transparent text-xs font-medium text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-[var(--radius)] border-2 border-[var(--border)] bg-[var(--background)] p-1 text-[var(--foreground)] hover:bg-[var(--highlight)] hover:text-[var(--highlight-foreground)] cursor-pointer"
          >
            <X aria-hidden="true" className="h-3.5 w-3.5" weight="bold" />
          </button>
        </div>

        <div className="max-h-64 overflow-y-auto p-1.5 space-y-1" role="listbox" aria-label="Available commands">
          {filtered.map((a, idx) => {
            const highlighted = idx === activeIndex;
            return (
              <button
                key={a.id}
                type="button"
                role="option"
                aria-selected={highlighted}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  a.onSelect();
                  onClose();
                }}
                className={`flex w-full items-center justify-between rounded-[var(--radius)] border-2 px-3 py-2 text-left text-xs font-bold transition-colors cursor-pointer ${
                  highlighted
                    ? "border-[var(--border)] bg-[var(--accent)] text-[var(--accent-foreground)] shadow-[var(--ar-shadow-pill)]"
                    : "border-transparent text-[var(--popover-foreground)] hover:border-[var(--border)] hover:bg-[var(--surface)]"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <TerminalWindow aria-hidden="true" className="h-3.5 w-3.5" weight="bold" />
                  <span>{a.label}</span>
                </span>
                {a.shortcut && (
                  <kbd
                    className={`rounded-[var(--radius)] border px-1.5 py-0.5 font-mono text-[10px] tabular-nums ${
                      highlighted
                        ? "border-[var(--accent-foreground)] bg-[var(--ar-pop-surface)] text-[var(--accent-foreground)]"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]"
                    }`}
                  >
                    {a.shortcut}
                  </kbd>
                )}
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="px-3 py-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No matching commands
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
