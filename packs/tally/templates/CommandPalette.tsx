"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Coin,
  CreditCard,
  MagnifyingGlass,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "@phosphor-icons/react";

export interface TallyCommandItem {
  id: string;
  label: string;
  group: "Cards" | "Approvals" | "Treasury" | "Settings";
  shortcut?: string;
}

const DEFAULT_COMMANDS: TallyCommandItem[] = [
  { id: "issue-card", label: "Issue merchant-locked virtual card", group: "Cards", shortcut: "C" },
  { id: "review-queue", label: "Review pending expense approvals (3)", group: "Approvals", shortcut: "A" },
  { id: "treasury-yield", label: "Inspect 4.85% APY treasury cash sweep", group: "Treasury", shortcut: "T" },
  { id: "policy-limits", label: "Edit receipt & auto-approve thresholds", group: "Settings", shortcut: "P" },
];

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: TallyCommandItem[];
  onSelect?: (id: string) => void;
}

/**
 * Keyboard-navigable Tally ⌘K spend & treasury command dialog supporting
 * ArrowUp/ArrowDown, Enter selection, and nested Escape dismissal.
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
      aria-label="Search treasury actions, cards, or spend policies"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4 pt-24"
      onClick={onClose}
    >
      <div
        className="tl-sheet-enter w-full max-w-md overflow-hidden rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--tl-shadow-sheet)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-3.5 py-3">
          <MagnifyingGlass className="h-4 w-4 text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            aria-label="Search cards, approvals, or treasury commands"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Jump to card, policy, or approval..."
            className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close command palette"
            onClick={onClose}
            className="rounded-[var(--radius-btn)] p-1 text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-64 overflow-y-auto p-1.5 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No matching spend commands.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === clampedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    onSelect?.(item.id);
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-[var(--radius-btn)] px-3 py-2 text-left text-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                    isSelected
                      ? "bg-[var(--accent-wash)] text-[var(--foreground)] font-medium"
                      : "text-[var(--foreground)] hover:bg-[var(--surface)]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    {item.group === "Cards" ? (
                      <CreditCard className="h-3.5 w-3.5 shrink-0 text-[var(--tl-olive-ink)]" aria-hidden="true" />
                    ) : item.group === "Approvals" ? (
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--success)]" aria-hidden="true" />
                    ) : item.group === "Treasury" ? (
                      <Coin className="h-3.5 w-3.5 shrink-0 text-[var(--tl-olive-ink)]" aria-hidden="true" />
                    ) : (
                      <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
                    )}
                    <span className="truncate">{item.label}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 shrink-0">
                    {item.shortcut && (
                      <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                        {item.shortcut}
                      </kbd>
                    )}
                    {isSelected && (
                      <ArrowRight className="h-3 w-3 text-[var(--foreground)]" aria-hidden="true" />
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
