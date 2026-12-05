"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowBendDownLeft,
  Briefcase,
  CalendarCheck,
  ListChecks,
  MagnifyingGlass,
  PlusCircle,
  SlidersHorizontal,
  Sparkle,
  X,
} from "@phosphor-icons/react";

export interface CareerCommandItem {
  id: string;
  label: string;
  group: "Tasks" | "Hiring" | "Views" | "Actions";
  shortcut?: string;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: readonly CareerCommandItem[];
  onSelect?: (id: string) => void;
}

const DEFAULT_COMMANDS: readonly CareerCommandItem[] = [
  { id: "cmd-add-task", label: "Quick capture new priority task", group: "Actions", shortcut: "N" },
  { id: "cmd-view-today", label: "Jump to Today checklist", group: "Views", shortcut: "T" },
  { id: "cmd-view-hiring", label: "Open Hiring Match Tracker (90%+ fit)", group: "Hiring", shortcut: "H" },
  { id: "cmd-prep-kestrel", label: "Prep Kestrel Labs Staff Frontend loop", group: "Tasks", shortcut: "P" },
  { id: "cmd-open-schedule", label: "Review upcoming interviews this week", group: "Views", shortcut: "U" },
  { id: "cmd-open-settings", label: "Adjust match-score threshold & daily cap", group: "Actions", shortcut: "S" },
];

function GroupGlyph({ group }: { group: CareerCommandItem["group"] }) {
  if (group === "Hiring") {
    return <Briefcase className="h-3.5 w-3.5 text-[var(--cr-highlight-ink)]" aria-hidden="true" />;
  }
  if (group === "Actions") {
    return <PlusCircle className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />;
  }
  if (group === "Views") {
    return <CalendarCheck className="h-3.5 w-3.5 text-[var(--muted-foreground)]" aria-hidden="true" />;
  }
  return <ListChecks className="h-3.5 w-3.5 text-[var(--foreground)]" aria-hidden="true" />;
}

/**
 * Keyboard-first Career Cmd/Ctrl+K command launcher supporting instant task & role
 * filtering, ArrowUp/ArrowDown/Enter execution, nested Escape stopPropagation,
 * and automatic focus restoration to the invoking control.
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  onSelect,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const filtered = items.filter((item) =>
    `${item.label} ${item.group}`.toLowerCase().includes(query.toLowerCase()),
  );
  const clampedIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));

  useEffect(() => {
    if (open) {
      returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      inputRef.current?.focus();
    } else if (returnFocusRef.current) {
      returnFocusRef.current.focus();
      returnFocusRef.current = null;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIdx((index) => Math.min(Math.max(0, filtered.length - 1), index + 1));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIdx((index) => Math.max(0, index - 1));
      } else if (event.key === "Enter" && filtered[clampedIdx]) {
        event.preventDefault();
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
      aria-label="Search tasks, roles, and workspace commands"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-20 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="cr-card-lift w-full max-w-lg overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--cr-shadow-dialog)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            aria-label="Type a task, role, or command"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIdx(0);
            }}
            placeholder="Search tasks, role matches, or workspace actions..."
            className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close command palette"
            onClick={onClose}
            className="rounded-[var(--radius-xs)] p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-1.5">
          {filtered.length === 0 ? (
            <div className="space-y-1 p-6 text-center">
              <p className="text-xs font-semibold text-[var(--foreground)]">
                No matching tasks or hiring actions.
              </p>
              <p className="font-mono text-[11px] text-[var(--muted-foreground)]">
                Try searching &quot;Today&quot;, &quot;Hiring&quot;, or &quot;Settings&quot;.
              </p>
            </div>
          ) : (
            <div className="space-y-0.5" role="listbox" aria-label="Command results">
              {filtered.map((item, idx) => {
                const isSelected = idx === clampedIdx;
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
                    className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius-sm)] px-3 py-2 text-left text-xs transition-colors ${
                      isSelected
                        ? "bg-[var(--cr-highlight-wash)] font-semibold text-[var(--foreground)]"
                        : "font-medium text-[var(--foreground)] hover:bg-[var(--secondary)]"
                    }`}
                  >
                    <span className="inline-flex min-w-0 items-center gap-2.5">
                      <GroupGlyph group={item.group} />
                      <span className="truncate">{item.label}</span>
                      <span className="rounded-full bg-[var(--secondary)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                        {item.group}
                      </span>
                    </span>
                    {item.shortcut && (
                      <kbd className="shrink-0 rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5 font-mono text-[10px] cr-tabular text-[var(--muted-foreground)]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--secondary)] px-4 py-2 font-mono text-[10.5px] text-[var(--muted-foreground)]">
          <span className="inline-flex items-center gap-1.5">
            <Sparkle className="h-3 w-3 text-[var(--cr-highlight-ink)]" aria-hidden="true" />
            <span>Career Command Hub</span>
          </span>
          <span className="inline-flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <ArrowBendDownLeft className="h-3 w-3" aria-hidden="true" />
              Run
            </span>
            <span className="inline-flex items-center gap-1">
              <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
              Esc Close
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
