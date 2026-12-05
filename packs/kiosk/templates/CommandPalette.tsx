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
 * Kiosk ⌘K merchant command palette bound to semantic CSS variables
 * with capture-phase nested Escape dismissal.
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

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    }
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, onClose]);

  if (!open) return null;

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-24 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-3.5 py-2.5">
          <MagnifyingGlass
            className="h-4 w-4 text-[var(--muted-foreground)]"
            aria-hidden="true"
          />
          <input
            type="text"
            aria-label="Search commands"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search..."
            className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-[var(--radius-sm)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-64 overflow-y-auto p-1.5 space-y-0.5">
          {filtered.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => {
                a.onSelect();
                onClose();
              }}
              className="flex w-full items-center justify-between rounded-[var(--radius)] px-3 py-2 text-left text-xs text-[var(--foreground)] hover:bg-[var(--background)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
            >
              <span className="inline-flex items-center gap-2">
                <TerminalWindow
                  className="h-3.5 w-3.5 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>{a.label}</span>
              </span>
              {a.shortcut && (
                <kbd className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                  {a.shortcut}
                </kbd>
              )}
            </button>
          ))}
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
