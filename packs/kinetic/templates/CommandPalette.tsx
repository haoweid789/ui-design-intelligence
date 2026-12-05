"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, MagnifyingGlass, X } from "@phosphor-icons/react";

export interface StudioCommand {
  id: string;
  label: string;
  group: string;
  shortcut?: string;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  commands: StudioCommand[];
  placeholder?: string;
}

/**
 * Kinetic global Cmd/Ctrl+K studio command palette with Arrow navigation
 * and nested Escape priority (clears search query before closing modal).
 */
export function CommandPalette({
  open,
  onClose,
  commands,
  placeholder = "Jump to Canvas, switch breakpoint, inspect publishes...",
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
        cmd.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIndex(0);
      return;
    }
    const raf = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(raf);
  }, [open]);

  if (!open) return null;

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      if (query.trim().length > 0) setQuery("");
      else onClose();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
      );
      return;
    }
    if (event.key === "Enter" && filtered[activeIndex]) {
      event.preventDefault();
      filtered[activeIndex].onSelect();
      onClose();
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Kinetic studio command palette"
      onClick={onClose}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] px-4 pt-20"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="kn-canvas-pan w-full max-w-[540px] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--kn-border-strong)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--kn-shadow-modal)]"
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass
            size={16}
            weight="bold"
            className="shrink-0 text-[var(--highlight)]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder={placeholder}
            aria-label="Filter studio commands"
            className="w-full bg-transparent text-[14px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          >
            <X size={13} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[320px] overflow-y-auto p-2" role="listbox">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-[13px] text-[var(--muted-foreground)]">
              No studio actions found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((cmd, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    cmd.onSelect();
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-left transition-colors ${
                    active
                      ? "bg-[var(--kn-surface-hover)] text-[var(--foreground)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--kn-surface-hover)]"
                  }`}
                >
                  <div>
                    <span className="block text-[13px] font-medium text-[var(--foreground)]">
                      {cmd.label}
                    </span>
                    <span className="kn-mono text-[11px] text-[var(--muted-foreground)]">
                      {cmd.group}
                    </span>
                  </div>
                  <ArrowRight size={13} weight="bold" aria-hidden="true" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
