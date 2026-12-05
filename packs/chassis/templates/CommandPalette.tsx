"use client";

import { useEffect, useRef, useState } from "react";
import { MagnifyingGlass, TerminalWindow, X } from "@phosphor-icons/react";

export interface CommandAction {
  id: string;
  label: string;
  shortcut?: string;
  onSelect: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CommandPalette({
  open,
  onClose,
  actions,
}: {
  open: boolean;
  onClose: () => void;
  actions: CommandAction[];
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const safeIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIndex(0);
      return;
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key === "ArrowDown" && filtered.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filtered.length);
        return;
      }
      if (e.key === "ArrowUp" && filtered.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
        return;
      }
      if (e.key === "Enter" && filtered[safeIndex]) {
        e.preventDefault();
        filtered[safeIndex].onSelect();
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, filtered, safeIndex]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-24 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-md overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--ch-overlay-shadow)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--border)] bg-[var(--bay-bg)] text-[var(--bay-foreground)] px-3.5 py-2.5">
          <MagnifyingGlass className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Type a hardware command or module..."
            className="w-full bg-transparent font-mono text-xs text-[var(--bay-foreground)] placeholder:text-[var(--bay-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="text-[var(--bay-muted)] hover:text-[var(--bay-foreground)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-64 overflow-y-auto p-1.5 space-y-0.5">
          {filtered.map((a, idx) => {
            const isHighlighted = idx === safeIndex;
            return (
              <button
                key={a.id}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  a.onSelect();
                  onClose();
                }}
                className={`flex w-full items-center justify-between rounded-[var(--radius)] px-3 py-2 text-left font-mono text-xs transition-colors cursor-pointer ${
                  isHighlighted
                    ? "bg-[var(--accent-wash)] text-[var(--foreground)] border-l-2 border-[var(--accent)]"
                    : "text-[var(--popover-foreground)] hover:bg-[var(--surface)]"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <TerminalWindow className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>{a.label}</span>
                </span>
                {a.shortcut && (
                  <kbd className="font-mono text-[10px] text-[var(--muted-foreground)]">
                    {a.shortcut}
                  </kbd>
                )}
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="px-3 py-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              NO MATCHING COMMANDS
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
