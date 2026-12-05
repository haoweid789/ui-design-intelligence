"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Coffee, MagnifyingGlass, X } from "@phosphor-icons/react";

export interface PaletteAction {
  id: string;
  label: string;
  group: string;
  meta?: string;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  actions: readonly PaletteAction[];
  placeholder?: string;
}

export function CommandPalette({
  open,
  onClose,
  actions,
  placeholder = "Search seasonal drinks, roasts, or café screens...",
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.meta && item.meta.toLowerCase().includes(q)),
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) return;
    setActiveIndex(0);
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
          setActiveIndex(0);
        } else {
          onClose();
        }
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (event.key === "Enter" && filtered[activeIndex]) {
        event.preventDefault();
        filtered[activeIndex].onSelect();
        setQuery("");
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, filtered, onClose, open, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20"
      style={{ backgroundColor: "var(--backdrop)" }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Coffeehouse command palette"
        className="w-full max-w-lg overflow-hidden border cf-warm-enter"
        style={{
          backgroundColor: "var(--popover)",
          color: "var(--popover-foreground)",
          borderColor: "var(--border)",
          borderRadius: "var(--radius)",
          boxShadow: "var(--cf-shadow-drawer)",
        }}
      >
        <div
          className="flex items-center gap-2.5 px-4 py-3 border-b"
          style={{ borderColor: "var(--border)" }}
        >
          <MagnifyingGlass size={18} style={{ color: "var(--muted-foreground)" }} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder={placeholder}
            className="flex-1 bg-transparent text-sm outline-none"
            style={{ color: "var(--foreground)" }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex items-center justify-center w-7 h-7 rounded-full"
            style={{ backgroundColor: "var(--muted)", color: "var(--muted-foreground)" }}
          >
            <X size={14} weight="bold" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2" role="listbox" aria-label="Menu commands">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm" style={{ color: "var(--muted-foreground)" }}>
              No drinks or screens match &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => {
                    item.onSelect();
                    setQuery("");
                    onClose();
                  }}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left rounded-lg text-sm transition-colors"
                  style={{
                    backgroundColor: active ? "var(--cf-surface-active)" : "transparent",
                    color: active ? "var(--accent)" : "var(--foreground)",
                  }}
                >
                  <span className="inline-flex items-center gap-2.5 min-w-0">
                    <Coffee size={15} weight="bold" aria-hidden="true" />
                    <span className="font-medium truncate">{item.label}</span>
                  </span>
                  <span className="inline-flex items-center gap-2 shrink-0">
                    {item.meta && (
                      <span className="cf-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
                        {item.meta}
                      </span>
                    )}
                    <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
