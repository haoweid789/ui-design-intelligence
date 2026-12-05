"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, MagnifyingGlass, X } from "@phosphor-icons/react";

export interface NewsroomCommandItem {
  id: string;
  label: string;
  section: string;
  meta?: string;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: NewsroomCommandItem[];
  placeholder?: string;
}

/**
 * Keyboard-first Cmd/Ctrl+K Newsroom Command Search modal with
 * capture-phase Escape handling, arrow navigation, and strict ARIA dialog semantics.
 */
export function CommandPalette({
  open,
  onClose,
  items,
  placeholder = "Search dispatches, desks, or editions...",
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q) ||
        (item.meta?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }
    }

    window.addEventListener("keydown", onKeyDown, true);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown, true);
    };
  }, [open, onClose]);

  if (!open) return null;

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length === 0 ? 0 : (prev + 1) % filtered.length));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length === 0 ? 0 : (prev - 1 + filtered.length) % filtered.length
      );
    } else if (event.key === "Enter" && filtered[activeIndex]) {
      event.preventDefault();
      filtered[activeIndex].onSelect();
      onClose();
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Newsroom command search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--nw-scrim)] px-4 pt-20"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="nw-drawer-enter w-full max-w-lg overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--nw-shadow-popover)]">
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass size={16} weight="bold" className="text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder={placeholder}
            aria-label="Filter newsroom commands"
            className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--nw-faint)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command search"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--radius)] text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
          >
            <X size={14} weight="bold" />
          </button>
        </div>

        <ul role="listbox" className="max-h-80 overflow-y-auto divide-y divide-[var(--border)]">
          {filtered.length === 0 ? (
            <li className="px-4 py-8 text-center text-xs text-[var(--muted-foreground)]">
              No matching dispatches or desks found.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <li key={item.id} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      item.onSelect();
                      onClose();
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left text-xs transition-colors ${
                      active
                        ? "bg-[var(--surface)] text-[var(--foreground)]"
                        : "bg-transparent text-[var(--nw-ink-body)]"
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block truncate font-semibold text-[var(--foreground)]">
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
                        {item.section}
                        {item.meta ? ` · ${item.meta}` : ""}
                      </span>
                    </div>
                    <ArrowRight size={13} weight="bold" className="shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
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
