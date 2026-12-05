"use client";

import { useEffect, useState } from "react";
import { BookOpen, ChatCircleDots, MagnifyingGlass, Robot, X } from "@phosphor-icons/react";

export interface CommandItem {
  id: string;
  label: string;
  shortcut?: string;
  group: string;
}

const DEFAULT_COMMANDS: CommandItem[] = [
  { id: "c1", label: "Jump to Unassigned Tickets", shortcut: "G I", group: "Inbox" },
  { id: "c2", label: "Run AI Draft Response", shortcut: "⌘ J", group: "Copilot" },
  { id: "c3", label: "Re-index Help Center Sources", shortcut: "R K", group: "Knowledge" },
  { id: "c4", label: "Escalate Ticket to Tier 2", shortcut: "E", group: "Workflows" },
];

/**
 * Keyboard-navigable Relay ⌘K command palette supporting ↑/↓/Enter/Esc
 * and bound exclusively to semantic CSS variables for Light/Dark parity.
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  items?: CommandItem[];
  onSelect?: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);

  const filtered = items.filter((item) =>
    `${item.label} ${item.group}`.toLowerCase().includes(query.toLowerCase()),
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => Math.min(Math.max(0, filtered.length - 1), i + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter" && filtered[activeIdx]) {
        e.preventDefault();
        onSelect?.(filtered[activeIdx].id);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, onClose, filtered, activeIdx, onSelect]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Support workspace quick actions"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-24 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="rl-pill-pop w-full max-w-md overflow-hidden rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--rl-shadow-overlay)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-3.5 py-2.5">
          <MagnifyingGlass className="h-4 w-4 text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            aria-label="Search tickets, macros, or docs"
            placeholder="Search tickets, macros, or docs..."
            className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close palette"
            onClick={onClose}
            className="rounded-[var(--radius)] p-1 text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div
          role="listbox"
          aria-label="Matching support actions"
          className="max-h-64 space-y-0.5 overflow-y-auto p-1.5"
        >
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No matching support commands.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    onSelect?.(item.id);
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between rounded-[var(--radius)] px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[var(--rl-blue-tint)] font-medium text-[var(--primary)]"
                      : "text-[var(--foreground)] hover:bg-[var(--surface)]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {item.group === "Copilot" ? (
                      <Robot className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                    ) : item.group === "Knowledge" ? (
                      <BookOpen className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                    ) : (
                      <ChatCircleDots className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                    )}
                    <span>{item.label}</span>
                  </span>
                  {item.shortcut && (
                    <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                      {item.shortcut}
                    </kbd>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
