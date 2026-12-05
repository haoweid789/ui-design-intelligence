"use client";

import { useEffect, useRef, useState } from "react";
import {
  Article,
  BookOpen,
  CreditCard,
  GearSix,
  House,
  MagnifyingGlass,
  Users,
} from "@phosphor-icons/react";

export interface PublisherCommandItem {
  id: string;
  label: string;
  group: string;
  shortcut?: string;
  detail?: string;
  onSelect?: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: PublisherCommandItem[];
  placeholder?: string;
}

const DEFAULT_COMMANDS: PublisherCommandItem[] = [
  {
    id: "go-home",
    label: "Open Revenue & Audience Telemetry Overview",
    group: "Navigate",
    shortcut: "G H",
    detail: "Live 0%-fee annual forecast & alternating studio bands",
  },
  {
    id: "go-issues",
    label: "Compose New Paid Member Newsletter Issue",
    group: "Issues",
    shortcut: "G I",
    detail: "Edit headline, toggle Free/Paid paywall, estimate MRR impact",
  },
  {
    id: "go-members",
    label: "Search Subscriber Directory & Open-Rate Cohorts",
    group: "Members",
    shortcut: "G M",
    detail: "Filter Paid Annual, Monthly, Comp, and Free tiers",
  },
  {
    id: "go-plans",
    label: "Compare Audience-Tier Creator Plans",
    group: "Plans",
    shortcut: "G P",
    detail: "Transparent subscriber scaling with 0% transaction fees",
  },
  {
    id: "go-settings",
    label: "Configure Sparklines, Default Access & Dark Studio",
    group: "Settings",
    shortcut: "G S",
    detail: "Live draft preferences propagated across Issues and Members",
  },
  {
    id: "go-docs",
    label: "Copy Publisher Pack CLI & Registry Install Commands",
    group: "Docs",
    shortcut: "G D",
    detail: "27 UTF-8 files · WCAG 2.2 AA · Dual theme tokens",
  },
];

function iconForCommand(id: string) {
  if (id.includes("home")) return House;
  if (id.includes("issue")) return Article;
  if (id.includes("member")) return Users;
  if (id.includes("plan")) return CreditCard;
  if (id.includes("setting")) return GearSix;
  return BookOpen;
}

/**
 * Publisher Studio Cmd/Ctrl+K modal command palette with keyboard navigation,
 * ARIA modal semantics, and nested Escape (clears query first, then closes).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Jump to issues, subscribers, creator plans, or studio settings...",
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const normalized = query.trim().toLowerCase();
  const filtered = items.filter((item) => {
    if (!normalized) return true;
    return (
      item.label.toLowerCase().includes(normalized) ||
      item.group.toLowerCase().includes(normalized) ||
      (item.detail?.toLowerCase().includes(normalized) ?? false)
    );
  });

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      inputRef.current?.focus();
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        if (query.trim().length > 0) {
          setQuery("");
        } else {
          onClose();
        }
      } else if (event.key === "ArrowDown" && filtered.length > 0) {
        event.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      } else if (event.key === "ArrowUp" && filtered.length > 0) {
        event.preventDefault();
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      } else if (event.key === "Enter" && filtered[activeIndex]) {
        event.preventDefault();
        filtered[activeIndex].onSelect?.();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, query, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Studio command palette"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] px-4 pt-20"
    >
      <div className="pb-metric-fade w-full max-w-xl overflow-hidden rounded-[var(--radius-md)] border border-[var(--pb-border-strong)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--pb-shadow-drawer)]">
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass
            size={16}
            weight="bold"
            className="shrink-0 text-[var(--muted-foreground)]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
            aria-label="Filter studio commands"
            className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--pb-faint)] focus:outline-none"
          />
          <kbd className="pb-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
            ESC
          </kbd>
        </div>

        <ul role="listbox" className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <li className="px-3 py-8 text-center text-sm text-[var(--muted-foreground)]">
              No matching studio actions for &ldquo;{query}&rdquo;.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const Icon = iconForCommand(item.id);
              const isSelected = idx === activeIndex;
              return (
                <li key={item.id} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      item.onSelect?.();
                      onClose();
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius)] px-3 py-2.5 text-left transition-colors ${
                      isSelected
                        ? "bg-[var(--pb-surface-active)] text-[var(--foreground)]"
                        : "text-[var(--foreground)] hover:bg-[var(--pb-surface-hover)]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]">
                        <Icon size={14} weight="bold" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="block truncate text-sm font-semibold">
                          {item.label}
                        </span>
                        {item.detail && (
                          <span className="block truncate text-xs text-[var(--muted-foreground)]">
                            {item.detail}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] font-medium text-[var(--muted-foreground)]">
                        {item.group}
                      </span>
                      {item.shortcut && (
                        <kbd className="pb-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
                          {item.shortcut}
                        </kbd>
                      )}
                    </div>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
