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
 * Keyboard-first Canvas quick command palette (⌘K / Ctrl+K) supporting
 * ArrowUp/ArrowDown selection, Enter execution, and Escape dismissal.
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
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowDown" && filtered.length > 0) {
        e.preventDefault();
        setActiveIndex((idx) => (idx + 1) % filtered.length);
        return;
      }
      if (e.key === "ArrowUp" && filtered.length > 0) {
        e.preventDefault();
        setActiveIndex((idx) => (idx - 1 + filtered.length) % filtered.length);
        return;
      }
      if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].onSelect();
        onClose();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, filtered, activeIndex]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-24 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--cv-shadow-stage)] cv-prompt-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-3.5 py-2.5">
          <MagnifyingGlass className="h-4 w-4 text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search commands"
            placeholder="Type a command or search..."
            className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-[var(--radius)] p-0.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-64 overflow-y-auto p-1.5 space-y-0.5" role="listbox" aria-label="Matching commands">
          {filtered.map((a, idx) => {
            const isHighlighted = idx === activeIndex;
            return (
              <button
                key={a.id}
                type="button"
                role="option"
                aria-selected={isHighlighted}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  a.onSelect();
                  onClose();
                }}
                className={`flex w-full items-center justify-between rounded-[var(--radius)] px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                  isHighlighted
                    ? "bg-[var(--accent-wash)] text-[var(--foreground)]"
                    : "text-[var(--foreground)] hover:bg-[var(--surface)]"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <TerminalWindow className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>{a.label}</span>
                </span>
                {a.shortcut && (
                  <kbd className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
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
