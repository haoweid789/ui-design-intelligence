"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MagnifyingGlass, X } from "@phosphor-icons/react";

export interface EditorialCommand {
  id: string;
  label: string;
  section: string;
  shortcut?: string;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  commands: readonly EditorialCommand[];
}

/**
 * 0px chiaroscuro editorial command index supporting keyboard navigation and Escape dismissal.
 */
export function CommandPalette({ open, onClose, commands }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.section.toLowerCase().includes(q),
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  function closeAndReset() {
    setQuery("");
    setActiveIndex(0);
    onClose();
  }

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1 < filtered.length ? prev + 1 : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 >= 0 ? prev - 1 : Math.max(0, filtered.length - 1)));
    } else if (event.key === "Enter" && filtered[activeIndex]) {
      event.preventDefault();
      filtered[activeIndex].onSelect();
      closeAndReset();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--sd-scrim)] px-4 pt-20"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeAndReset();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Editorial index"
        className="w-full max-w-lg rounded-none border border-[var(--sd-hairline-strong)] bg-[var(--popover)] text-[var(--popover-foreground)]"
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Jump to chapter, heritage era, or paddock dossier..."
            aria-label="Search editorial index"
            className="w-full bg-transparent font-mono text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            onClick={closeAndReset}
            aria-label="Close editorial index"
            className="inline-flex h-8 w-8 items-center justify-center rounded-none border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <ul role="listbox" className="max-h-72 overflow-y-auto divide-y divide-[var(--border)]">
          {filtered.length === 0 ? (
            <li className="px-4 py-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No matching editorial destinations.
            </li>
          ) : (
            filtered.map((cmd, idx) => {
              const active = idx === activeIndex;
              return (
                <li key={cmd.id} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      cmd.onSelect();
                      closeAndReset();
                    }}
                    className={
                      active
                        ? "flex w-full items-center justify-between bg-[var(--sd-crimson-wash)] px-4 py-3 text-left"
                        : "flex w-full items-center justify-between px-4 py-3 text-left hover:bg-[var(--secondary)]"
                    }
                  >
                    <div>
                      <div className="font-mono text-xs font-medium text-[var(--foreground)]">
                        {cmd.label}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                        {cmd.section}
                      </div>
                    </div>
                    {cmd.shortcut && (
                      <kbd className="border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                        {cmd.shortcut}
                      </kbd>
                    )}
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
