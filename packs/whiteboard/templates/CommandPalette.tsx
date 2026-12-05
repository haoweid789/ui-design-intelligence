"use client";

import { useEffect, useState } from "react";
import {
  FlowArrow,
  GearSix,
  GridFour,
  MagnifyingGlass,
  NoteBlank,
  X,
} from "@phosphor-icons/react";

export interface BoardCommandItem {
  id: string;
  label: string;
  shortcut?: string;
  group: "Canvas" | "Templates" | "Tools" | "Settings";
}

const DEFAULT_COMMANDS: BoardCommandItem[] = [
  { id: "add-sticky", label: "Add Sunlit Yellow Sticky Note", shortcut: "N", group: "Canvas" },
  { id: "tool-connector", label: "Activate Studio Cobalt Connector Tool", shortcut: "L", group: "Tools" },
  { id: "open-boards", label: "Browse Workshop Templates Directory", shortcut: "B", group: "Templates" },
  { id: "toggle-grid", label: "Toggle 20px Spatial Dot Grid", shortcut: "G", group: "Settings" },
];

/**
 * Keyboard-navigable Whiteboard ⌘K command dialog supporting ArrowUp/Down, Enter, and Escape.
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  items?: BoardCommandItem[];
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
      aria-label="Whiteboard command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--wb-backdrop)] backdrop-blur-xs p-4 pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--wb-shadow-stage)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-3.5 py-2.5">
          <MagnifyingGlass size={16} className="text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            aria-label="Search tools, templates, or boards"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Jump to tool, board template, or setting..."
            className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close command palette"
            onClick={onClose}
            className="rounded p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <X size={14} aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-64 overflow-y-auto p-1.5 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No matching canvas commands.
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
                    ? "bg-[var(--wb-surface-active)] font-semibold text-[var(--foreground)]"
                    : "text-[var(--foreground)] hover:bg-[var(--wb-surface-hover)]"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  {item.group === "Tools" ? (
                    <FlowArrow size={14} className="text-[var(--primary)]" aria-hidden="true" />
                  ) : item.group === "Canvas" ? (
                    <NoteBlank size={14} className="text-[var(--primary)]" aria-hidden="true" />
                  ) : item.group === "Settings" ? (
                    <GearSix size={14} className="text-[var(--muted-foreground)]" aria-hidden="true" />
                  ) : (
                    <GridFour size={14} className="text-[var(--primary)]" aria-hidden="true" />
                  )}
                  <span>{item.label}</span>
                </span>
                {item.shortcut && (
                  <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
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
