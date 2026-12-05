"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  ChatCircleText,
  MagnifyingGlass,
  SlidersHorizontal,
  Sparkle,
  X,
} from "@phosphor-icons/react";

export interface SkylightCommandItem {
  id: string;
  label: string;
  group: "Conversations" | "Personas" | "Modes" | "Workspace";
  shortcut?: string;
}

const DEFAULT_COMMANDS: SkylightCommandItem[] = [
  { id: "new-chat", label: "Start New Pale-Sky Conversation", group: "Conversations", shortcut: "N" },
  { id: "persona-northstar", label: "Switch Persona · Northstar Analyst", group: "Personas", shortcut: "1" },
  { id: "persona-vesper", label: "Switch Persona · Vesper Architect", group: "Personas", shortcut: "2" },
  { id: "toggle-reason", label: "Toggle Deep Reason Step-by-Step Mode", group: "Modes", shortcut: "R" },
  { id: "open-docs", label: "Open Prompt & API Reference Guide", group: "Workspace", shortcut: "D" },
];

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: SkylightCommandItem[];
  onSelect?: (id: string) => void;
}

/**
 * Keyboard-navigable Skylight ⌘K command launcher supporting ↑/↓/Enter
 * and nested Escape (clears search query first, then closes dialog cleanly).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  onSelect,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);

  const filtered = items.filter((item) =>
    `${item.label} ${item.group}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const clampedIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        if (query.trim().length > 0) {
          setQuery("");
          setActiveIdx(0);
        } else {
          onClose();
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => Math.min(Math.max(0, filtered.length - 1), i + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter" && filtered[clampedIdx]) {
        e.preventDefault();
        onSelect?.(filtered[clampedIdx].id);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, filtered, clampedIdx, onSelect, query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search conversations, personas, and workspace actions"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4 pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--sk-shadow-composer)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-3.5 py-2.5">
          <MagnifyingGlass className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            aria-label="Type a command or persona name"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Search conversations, personas, or modes..."
            className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close command palette"
            onClick={onClose}
            className="rounded-[var(--radius-sm)] p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-64 overflow-y-auto p-1.5 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No matching conversations or commands.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelect?.(item.id);
                  onClose();
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-[var(--radius-btn)] px-3 py-2 text-left text-xs transition-colors focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                  idx === clampedIdx
                    ? "bg-[var(--accent-wash)] text-[var(--foreground)] font-medium"
                    : "text-[var(--foreground)] hover:bg-[var(--background)]"
                }`}
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  {item.group === "Personas" ? (
                    <Sparkle className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" weight="fill" aria-hidden="true" />
                  ) : item.group === "Modes" ? (
                    <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  ) : item.group === "Workspace" ? (
                    <BookOpen className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  ) : (
                    <ChatCircleText className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  )}
                  <span className="truncate">{item.label}</span>
                </span>
                {item.shortcut && (
                  <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)] shrink-0">
                    {item.shortcut}
                  </kbd>
                )}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
