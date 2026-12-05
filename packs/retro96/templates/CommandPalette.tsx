"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, MagnifyingGlass, X } from "@phosphor-icons/react";

export interface CatalogCommandItem {
  id: string;
  label: string;
  section: string;
  meta?: string;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: readonly CatalogCommandItem[];
  placeholder?: string;
}

/**
 * Keyboard-first 1996 Quick Catalog Finder (`Cmd/Ctrl+K`) with strict 0px borders,
 * ArrowUp/ArrowDown navigation, Enter execution, and Escape dismissal.
 */
export function CommandPalette({
  open,
  onClose,
  items,
  placeholder = "Jump to screen, chassis line, or SKU...",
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
        (item.meta && item.meta.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => {
      setQuery("");
      setActiveIndex(0);
      inputRef.current?.focus();
    });

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].onSelect();
      onClose();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--r9-backdrop)] p-4 pt-16"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick Catalog Finder"
        className="r9-bevel-box w-full max-w-lg rounded-none border-2 border-[var(--border)] bg-[var(--background)]"
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--r9-frame)] px-3 py-2 text-[var(--r9-canvas)]">
          <span className="font-display text-xs font-extrabold uppercase tracking-[0.06em]">
            QUICK CATALOG FINDER
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close finder"
            className="inline-flex h-6 w-6 items-center justify-center rounded-none border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]"
          >
            <X size={13} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-3 py-2">
          <MagnifyingGlass size={15} weight="bold" className="text-[var(--muted-foreground)]" aria-hidden="true" />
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
            aria-label="Filter catalog commands"
            className="w-full bg-transparent font-sans text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--muted-foreground)]"
          />
          <kbd className="shrink-0 border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[var(--muted-foreground)]">
            ESC
          </kbd>
        </div>

        <div className="max-h-72 overflow-y-auto p-1.5" role="listbox" aria-label="Catalog results">
          {filtered.length === 0 ? (
            <div className="p-4 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No catalog entries match &ldquo;{query}&rdquo;.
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
                    item.onSelect();
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-none border px-3 py-2 text-left text-xs ${
                    isActive
                      ? "border-[var(--border)] bg-[var(--r9-sticker-yellow)] font-bold text-[var(--r9-sticker-ink)]"
                      : "border-transparent bg-transparent text-[var(--foreground)] hover:bg-[var(--muted)]"
                  }`}
                >
                  <div className="flex flex-col">
                    <span className="font-sans text-xs font-bold">{item.label}</span>
                    <span className="font-mono text-[10px] uppercase opacity-80">
                      {item.section}
                      {item.meta ? ` · ${item.meta}` : ""}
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
