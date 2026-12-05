"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, MagnifyingGlass, X } from "@phosphor-icons/react";

export interface WorkPaletteCommand {
  id: string;
  label: string;
  group: string;
  hint?: string;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  commands: readonly WorkPaletteCommand[];
  placeholder?: string;
}

/**
 * Global Cmd/Ctrl+K Work OS command palette with arrow-key wrap navigation
 * and nested Escape (clears search query first, closes modal second).
 */
export function CommandPalette({
  open,
  onClose,
  commands,
  placeholder = "Search boards, views, items, or settings...",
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
        cmd.group.toLowerCase().includes(q) ||
        (cmd.hint?.toLowerCase().includes(q) ?? false),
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

  useEffect(() => {
    if (activeIndex >= filtered.length) {
      setActiveIndex(0);
    }
  }, [filtered.length, activeIndex]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        if (query.length > 0) {
          setQuery("");
        } else {
          onClose();
        }
        return;
      }
      if (e.key === "ArrowDown" && filtered.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      } else if (e.key === "ArrowUp" && filtered.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].onSelect();
        onClose();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, query, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20"
      style={{ backgroundColor: "var(--backdrop)" }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Workgrid command palette"
        className="wg-row-insert w-full max-w-lg overflow-hidden border"
        style={{
          backgroundColor: "var(--popover)",
          color: "var(--popover-foreground)",
          borderColor: "var(--border-strong)",
          borderRadius: "var(--radius-lg)",
          boxShadow: "var(--wg-shadow-elevated)",
        }}
      >
        <div
          className="flex items-center gap-2.5 border-b px-4 py-3"
          style={{ borderColor: "var(--border)" }}
        >
          <MagnifyingGlass
            size={16}
            aria-hidden="true"
            style={{ color: "var(--muted-foreground)" }}
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            aria-label="Search Workgrid commands"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            style={{ color: "var(--foreground)" }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 items-center justify-center border"
            style={{
              borderRadius: "var(--radius-xs)",
              borderColor: "var(--border)",
              color: "var(--muted-foreground)",
            }}
          >
            <X size={14} aria-hidden="true" />
          </button>
        </div>

        <ul className="max-h-72 overflow-y-auto p-2" role="listbox">
          {filtered.length === 0 ? (
            <li
              className="px-3 py-8 text-center text-xs"
              style={{ color: "var(--muted-foreground)" }}
            >
              No matching commands for &ldquo;{query}&rdquo;.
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
                      onClose();
                    }}
                    className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left text-sm transition-colors"
                    style={{
                      borderRadius: "var(--radius-sm)",
                      backgroundColor: active
                        ? "var(--wg-indigo-wash)"
                        : "transparent",
                      color: active ? "var(--primary)" : "var(--foreground)",
                    }}
                  >
                    <div className="min-w-0">
                      <div className="truncate font-semibold">{cmd.label}</div>
                      <div
                        className="text-xs"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        {cmd.group}
                        {cmd.hint ? ` · ${cmd.hint}` : ""}
                      </div>
                    </div>
                    <ArrowRight size={14} aria-hidden="true" />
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
