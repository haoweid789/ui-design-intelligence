"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CaretRight, MagnifyingGlass, X } from "@phosphor-icons/react";

export interface PaletteCommand {
  id: string;
  label: string;
  group: string;
  detail?: string;
  shortcut?: string;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  commands: readonly PaletteCommand[];
  onExecute: (commandId: string) => void;
  placeholder?: string;
}

export function CommandPalette({
  open,
  onClose,
  commands,
  onExecute,
  placeholder = "Jump to hardware, fleet order, or setting...",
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
        (cmd.detail?.toLowerCase().includes(q) ?? false)
    );
  }, [commands, query]);

  const safeIndex = filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Workstation quick command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--ws-backdrop)] p-4 pt-16 sm:pt-24"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--ws-shadow-elevated)]">
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass size={16} weight="bold" className="text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                setActiveIndex((prev) =>
                  filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
                );
              } else if (event.key === "Enter" && filtered[safeIndex]) {
                event.preventDefault();
                onExecute(filtered[safeIndex].id);
                setQuery("");
                onClose();
              }
            }}
            placeholder={placeholder}
            aria-label="Filter commands"
            className="flex-1 bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <X size={15} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div role="listbox" aria-label="Matching commands" className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-[var(--muted-foreground)]">
              No hardware SKUs or routes match &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((cmd, idx) => {
              const selected = idx === safeIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onExecute(cmd.id);
                    setQuery("");
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-left transition-colors cursor-pointer ${
                    selected
                      ? "bg-[var(--ws-signal-wash)] text-[var(--foreground)]"
                      : "text-[var(--foreground)] hover:bg-[var(--surface)]"
                  }`}
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">{cmd.label}</span>
                    {cmd.detail ? (
                      <span className="block text-xs text-[var(--muted-foreground)]">{cmd.detail}</span>
                    ) : null}
                  </span>
                  <span className="inline-flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                      {cmd.group}
                    </span>
                    <CaretRight size={13} weight="bold" className="text-[var(--ws-chevron)]" aria-hidden="true" />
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
