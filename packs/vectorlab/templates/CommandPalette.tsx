"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Command, MagnifyingGlass, X } from "@phosphor-icons/react";

export interface CommandAction {
  id: string;
  label: string;
  group: string;
  shortcut?: string;
  keywords?: string[];
  onSelect: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  actions: CommandAction[];
  placeholder?: string;
}

/**
 * Vectorlab Cmd/Ctrl+K studio command palette with keyboard navigation,
 * modal semantics (role="dialog" aria-modal="true"), and clean Escape dismissal.
 */
export function CommandPalette({
  open,
  onClose,
  actions,
  placeholder = "Jump to screen, inspector preset, or release...",
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((action) => {
      const hay = [action.label, action.group, ...(action.keywords ?? [])]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [actions, query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIndex(0);
      return;
    }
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

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (filtered.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = filtered[activeIndex];
      if (target) {
        target.onSelect();
        onClose();
      }
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--vl-backdrop)] px-4 pt-20 backdrop-blur-xs"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Vectorlab command palette"
        className="vl-floating-card vl-artboard-snap w-full max-w-[540px] overflow-hidden"
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass
            size={16}
            weight="regular"
            aria-hidden="true"
            className="shrink-0 text-[var(--muted-foreground)]"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder={placeholder}
            aria-label="Filter studio commands"
            className="w-full bg-transparent text-[14px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--vl-bg-soft)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <X size={13} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[320px] overflow-y-auto p-2" role="listbox" aria-label="Studio commands">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-[13px] text-[var(--muted-foreground)]">
              No matching studio commands for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((action, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={action.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    action.onSelect();
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-[10px] px-3 py-2.5 text-left text-[13.5px] transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--vl-surface-muted)] text-[var(--foreground)]"
                      : "text-[var(--vl-ink-soft)] hover:bg-[var(--vl-bg-soft)]"
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Command size={14} weight="regular" aria-hidden="true" className="shrink-0 text-[var(--muted-foreground)]" />
                    <span className="truncate font-medium">{action.label}</span>
                    <span className="text-[11.5px] text-[var(--muted-foreground)]">
                      {action.group}
                    </span>
                  </span>
                  <span className="flex items-center gap-2 shrink-0">
                    {action.shortcut && (
                      <kbd className="vl-mono rounded-[5px] border border-[var(--vl-border-strong)] bg-[var(--surface)] px-1.5 py-0.5 text-[11px] text-[var(--foreground)]">
                        {action.shortcut}
                      </kbd>
                    )}
                    <ArrowRight size={13} weight="bold" aria-hidden="true" className="text-[var(--muted-foreground)]" />
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--vl-bg-soft)] px-4 py-2 text-[11.5px] text-[var(--muted-foreground)]">
          <span>Use ↑↓ to navigate, Enter to run</span>
          <span className="vl-mono">ESC to dismiss</span>
        </div>
      </div>
    </div>
  );
}
