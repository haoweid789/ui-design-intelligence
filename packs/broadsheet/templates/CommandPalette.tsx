"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Code,
  Lightning,
  MagnifyingGlass,
  Star,
  X,
} from "@phosphor-icons/react";

export interface EditorialCommandItem {
  id: string;
  label: string;
  shortcut?: string;
  group: string;
}

const DEFAULT_COMMANDS: EditorialCommandItem[] = [
  { id: "wire-latest", label: "Jump to Live StoryStream Wire", shortcut: "W", group: "DISPATCHES" },
  { id: "review-kestrel", label: "Kestrel M4 Thermal Lab Review (9.2)", shortcut: "R", group: "REVIEWS" },
  { id: "cms-schema", label: "Open Headless CMS Schema Studio", shortcut: "C", group: "CMS DESK" },
  { id: "saved-reading", label: "View Bookmarked Reading Queue", shortcut: "S", group: "SAVED" },
];

/**
 * Keyboard-navigable Broadsheet ⌘K editorial desk & StoryStream command palette.
 * Strictly flat 1px hairline border frame with ArrowUp/ArrowDown/Enter and nested Escape support.
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  items?: EditorialCommandItem[];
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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => Math.min(Math.max(0, filtered.length - 1), i + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter" && filtered[clampedIdx]) {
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
      aria-label="Search Broadsheet dispatches, desks, or CMS tools"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4 pt-20 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-[var(--radius)] border border-[var(--bs-border-strong)] bg-[var(--popover)] text-[var(--popover-foreground)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            aria-label="Search dispatches, beats, or CMS views"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Search dispatches, reviews, or CMS desk..."
            className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close command palette"
            onClick={onClose}
            className="rounded-full border border-[var(--border)] p-1 text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-6 text-center bs-mono-caps text-xs text-[var(--muted-foreground)]">
              No matching dispatches or editorial views.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isActive = idx === clampedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelect?.(item.id);
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius-btn)] border px-3.5 py-2.5 text-left text-xs cursor-pointer transition-colors ${
                    isActive
                      ? "border-[var(--primary)] bg-[var(--accent-wash)] text-[var(--foreground)] font-semibold"
                      : "border-transparent text-[var(--foreground)] hover:border-[var(--border)] hover:bg-[var(--background)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    {item.group === "CMS DESK" ? (
                      <Code className="h-4 w-4 shrink-0 text-[var(--bs-violet-text)]" aria-hidden="true" />
                    ) : item.group === "REVIEWS" ? (
                      <BookOpen className="h-4 w-4 shrink-0 text-[var(--warning)]" aria-hidden="true" />
                    ) : item.group === "SAVED" ? (
                      <Star className="h-4 w-4 shrink-0 text-[var(--primary)]" weight="fill" aria-hidden="true" />
                    ) : (
                      <Lightning className="h-4 w-4 shrink-0 text-[var(--primary)]" weight="fill" aria-hidden="true" />
                    )}
                    <span className="min-w-0">
                      <span className="block bs-mono-caps text-[9.5px] font-semibold text-[var(--muted-foreground)]">
                        {item.group}
                      </span>
                      <span className="block truncate text-xs sm:text-sm">{item.label}</span>
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    {item.shortcut && (
                      <kbd className="rounded-[var(--radius-sm)] border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                        {item.shortcut}
                      </kbd>
                    )}
                    {isActive && (
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                    )}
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
