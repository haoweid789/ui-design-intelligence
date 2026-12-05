"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, GameController, MagnifyingGlass, X } from "@phosphor-icons/react";

export interface PortalCommandItem {
  id: string;
  label: string;
  group: string;
  meta?: string;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: readonly PortalCommandItem[];
  placeholder?: string;
}

export function CommandPalette({
  open,
  onClose,
  items,
  placeholder = "Search cartridges, strategy codes, or screens...",
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.meta && item.meta.toLowerCase().includes(q)),
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    setActiveIdx(0);
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        if (query.trim().length > 0) {
          setQuery("");
          setActiveIdx(0);
        } else {
          onClose();
        }
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIdx((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (event.key === "Enter" && filtered[activeIdx]) {
        event.preventDefault();
        filtered[activeIdx].onSelect();
        setQuery("");
        onClose();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx, filtered, onClose, open, query]);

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
        aria-label="Console01 portal command palette"
        className="c1-bevel-panel w-full max-w-lg overflow-hidden c1-slot-enter"
        style={{ backgroundColor: "var(--popover)", color: "var(--popover-foreground)" }}
      >
        <div className="flex items-center gap-2.5 px-3.5 py-3 border-b" style={{ borderColor: "var(--border)" }}>
          <MagnifyingGlass size={16} weight="bold" style={{ color: "var(--c1-amber-led)" }} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIdx(0);
            }}
            placeholder={placeholder}
            className="flex-1 bg-transparent text-sm outline-none"
            style={{ color: "var(--foreground)" }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="c1-btn-bevel w-7 h-7"
            style={{ backgroundColor: "var(--surface)", color: "var(--foreground)" }}
          >
            <X size={13} weight="bold" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2" role="listbox" aria-label="Portal commands">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs c1-mono" style={{ color: "var(--muted-foreground)" }}>
              NO MATCHES FOR &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    item.onSelect();
                    setQuery("");
                    onClose();
                  }}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2 text-left rounded text-sm"
                  style={{
                    backgroundColor: active ? "var(--primary)" : "transparent",
                    color: active ? "var(--primary-foreground)" : "var(--foreground)",
                  }}
                >
                  <span className="inline-flex items-center gap-2 min-w-0 font-semibold">
                    <GameController size={14} weight="bold" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span className="inline-flex items-center gap-2 shrink-0 c1-mono text-[11px]">
                    {item.meta && <span>{item.meta}</span>}
                    <ArrowRight size={12} weight="bold" aria-hidden="true" />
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
