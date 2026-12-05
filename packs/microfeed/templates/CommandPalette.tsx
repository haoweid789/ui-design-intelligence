"use client";

import { useEffect, useState } from "react";
import {
  At,
  Bell,
  GearSix,
  Hash,
  House,
  MagnifyingGlass,
  PencilSimple,
  X,
} from "@phosphor-icons/react";

export interface CommandItem {
  id: string;
  label: string;
  shortcut?: string;
  group: "Stream" | "Topics" | "Actions" | "Settings";
}

const DEFAULT_COMMANDS: CommandItem[] = [
  { id: "go-home", label: "Jump to Home Conversation Rail", shortcut: "H", group: "Stream" },
  { id: "go-stream", label: "Switch to Following & Media Stream", shortcut: "S", group: "Stream" },
  { id: "go-mentions", label: "Open Mentions & Replies Inbox", shortcut: "M", group: "Stream" },
  { id: "compose", label: "Compose New Post", shortcut: "N", group: "Actions" },
  { id: "topic-design", label: "Filter Topic · Design Systems", shortcut: "1", group: "Topics" },
  { id: "go-settings", label: "Adjust Hairline Density & Dark Mode", shortcut: ",", group: "Settings" },
];

/**
 * Keyboard-navigable Microfeed ⌘K stream command palette supporting ↑/↓/Enter/Esc.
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
  const clampedIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIdx((i) => Math.min(Math.max(0, filtered.length - 1), i + 1));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (event.key === "Enter" && filtered[clampedIdx]) {
        onSelect?.(filtered[clampedIdx].id);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, filtered, clampedIdx, onSelect]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search streams, handles, or commands"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-20"
      onClick={onClose}
    >
      <div
        className="mf-sheet-rise w-full max-w-md overflow-hidden rounded-[var(--radius-lg)] border border-[var(--mf-border-column)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--mf-shadow-sheet)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass size={16} className="text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            aria-label="Filter stream commands"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Jump to stream, topic, or compose..."
            className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close command palette"
            onClick={onClose}
            className="rounded-full p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-68 overflow-y-auto p-1.5 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No matching streams or actions.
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
                className={`flex w-full items-center justify-between rounded-[var(--radius-sm)] px-3 py-2 text-left text-xs cursor-pointer ${
                  idx === clampedIdx
                    ? "bg-[var(--mf-surface-selected)] font-semibold text-[var(--foreground)]"
                    : "text-[var(--foreground)] hover:bg-[var(--surface)]"
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  {item.group === "Actions" ? (
                    <PencilSimple size={14} className="text-[var(--highlight)]" aria-hidden="true" />
                  ) : item.group === "Topics" ? (
                    <Hash size={14} className="text-[var(--highlight)]" aria-hidden="true" />
                  ) : item.group === "Settings" ? (
                    <GearSix size={14} className="text-[var(--muted-foreground)]" aria-hidden="true" />
                  ) : item.id === "go-mentions" ? (
                    <Bell size={14} className="text-[var(--foreground)]" aria-hidden="true" />
                  ) : item.id === "go-stream" ? (
                    <At size={14} className="text-[var(--foreground)]" aria-hidden="true" />
                  ) : (
                    <House size={14} className="text-[var(--foreground)]" aria-hidden="true" />
                  )}
                  <span>{item.label}</span>
                </span>
                {item.shortcut && (
                  <kbd className="rounded border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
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
