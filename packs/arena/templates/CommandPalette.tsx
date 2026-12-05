"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Command, MagnifyingGlass, X } from "@phosphor-icons/react";

export interface ArenaCommandItem {
  id: string;
  label: string;
  group: string;
  detail?: string;
  shortcut?: string;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: readonly ArenaCommandItem[];
  onSelect: (item: ArenaCommandItem) => void;
  placeholder?: string;
}

/**
 * Arena Storefront quick-jump command palette (Cmd/Ctrl+K).
 * Implements nested Escape (clears search query before closing), Arrow navigation,
 * and WCAG-compliant aria-modal dialog semantics.
 */
export function CommandPalette({
  open,
  onClose,
  items,
  onSelect,
  placeholder = "Jump to screens, titles, or hardware specs...",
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
        item.group.toLowerCase().includes(q) ||
        (item.detail && item.detail.toLowerCase().includes(q)),
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        if (query.trim().length > 0) {
          setQuery("");
          return;
        }
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (event.key === "Enter" && filtered[activeIndex]) {
        event.preventDefault();
        onSelect(filtered[activeIndex]);
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, query, filtered, activeIndex, onClose, onSelect]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 backdrop-blur-sm"
      style={{ backgroundColor: "color-mix(in srgb, var(--background) 72%, transparent)" }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Arena storefront command palette"
        style={{ boxShadow: "var(--ar-tile-shadow)" }}
        className="w-full max-w-xl overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)]"
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass size={18} className="shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] text-[var(--muted-foreground)] transition-colors hover:border-[var(--ring)] hover:text-[var(--foreground)]"
          >
            <X size={14} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div role="listbox" aria-label="Matching storefront commands" className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-8 text-center">
              <p className="text-sm text-[var(--muted-foreground)]">
                No commands match &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="rounded-full border border-[var(--border)] px-3 py-1 text-xs font-medium text-[var(--foreground)] hover:border-[var(--ring)]"
              >
                Clear search
              </button>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onSelect(item);
                    onClose();
                  }}
                  style={
                    isActive
                      ? {
                          backgroundColor: "var(--ar-surface-active)",
                          borderColor: "var(--ring)",
                        }
                      : undefined
                  }
                  className="flex w-full items-center justify-between gap-3 rounded-lg border border-transparent px-3 py-2.5 text-left transition-colors"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-[var(--foreground)]">
                      {item.label}
                    </div>
                    <div className="font-mono text-[11px] text-[var(--muted-foreground)]">
                      {item.group}
                      {item.detail ? ` · ${item.detail}` : ""}
                    </div>
                  </div>
                  {item.shortcut && <kbd className="ar-kbd shrink-0">{item.shortcut}</kbd>}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2 font-mono text-[11px] text-[var(--muted-foreground)]">
          <span className="inline-flex items-center gap-1.5">
            <Command size={13} aria-hidden="true" />
            <span>↑↓ Navigate · ↵ Select</span>
          </span>
          <span>Esc {query ? "clears filter" : "closes"}</span>
        </div>
      </div>
    </div>
  );
}
