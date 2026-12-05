"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, MagnifyingGlass, X } from "@phosphor-icons/react";

export interface PaletteCommand {
  id: string;
  label: string;
  section: string;
  shortcut?: string;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  commands: readonly PaletteCommand[];
  onExecute: (commandId: string) => void;
  placeholder?: string;
}

/**
 * Keyboard-first ⌘K Compute Command Palette using pure memoized command arrays
 * (zero ref access during render), capture-phase Escape dismissal, and arrow navigation.
 */
export function CommandPalette({
  open,
  onClose,
  commands,
  onExecute,
  placeholder = "Jump to benchmarks, drivers, precision modes, or docs...",
}: CommandPaletteProps) {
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

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown, true);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [open, onClose]);

  if (!open) return null;

  const runItem = (commandId: string) => {
    setQuery("");
    setActiveIndex(0);
    onExecute(commandId);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Compute command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] px-4 pt-[12vh]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-xl overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)]">
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass
            size={16}
            className="shrink-0 text-[var(--accent)]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setActiveIndex((prev) =>
                  filtered.length === 0 ? 0 : (prev + 1) % filtered.length,
                );
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                setActiveIndex((prev) =>
                  filtered.length === 0
                    ? 0
                    : (prev - 1 + filtered.length) % filtered.length,
                );
              } else if (event.key === "Enter" && filtered[safeActiveIndex]) {
                event.preventDefault();
                runItem(filtered[safeActiveIndex].id);
              }
            }}
            placeholder={placeholder}
            className="w-full bg-transparent font-sans text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <X size={14} aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2" role="listbox">
          {filtered.length === 0 ? (
            <div className="px-3 py-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No commands match &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((cmd, idx) => {
              const active = idx === safeActiveIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => runItem(cmd.id)}
                  className={`flex w-full items-center justify-between rounded-[var(--radius)] border-l-2 px-3 py-2.5 text-left transition-colors cursor-pointer ${
                    active
                      ? "border-[var(--accent)] bg-[var(--surface)] text-[var(--foreground)]"
                      : "border-transparent text-[var(--muted-foreground)] hover:bg-[var(--surface)]"
                  }`}
                >
                  <div>
                    <div className="text-sm font-medium text-[var(--foreground)]">
                      {cmd.label}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
                      {cmd.section}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--muted-foreground)]">
                    {cmd.shortcut && (
                      <kbd className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 text-[10px]">
                        {cmd.shortcut}
                      </kbd>
                    )}
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--background)] px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
          <span>↑↓ Navigate · Enter Execute</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
