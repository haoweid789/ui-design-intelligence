"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Calculator,
  GearSix,
  House,
  Info,
  MagnifyingGlass,
  PiggyBank,
  Scales,
} from "@phosphor-icons/react";

export interface RatewiseCommandItem {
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
  items?: RatewiseCommandItem[];
  placeholder?: string;
}

const DEFAULT_COMMANDS: RatewiseCommandItem[] = [
  {
    id: "compare-savings",
    label: "Compare Top High-Yield Savings APYs (up to 5.15%)",
    group: "Compare",
    shortcut: "G C",
    detail: "8 verified institutions · live compound calculator",
  },
  {
    id: "compare-mortgage",
    label: "Check 30-Year Fixed Mortgage APR Benchmarks",
    group: "Mortgages",
    shortcut: "G M",
    detail: "Current top APR 6.08% vs 6.85% national avg",
  },
  {
    id: "open-guides",
    label: "Browse Financial Rate Briefs & Refinance Calculators",
    group: "Guides",
    shortcut: "G G",
    detail: "Savings, Mortgages, Credit, and CD ladders",
  },
  {
    id: "partner-disclosure",
    label: "Review Partner Disclosure & Scoring Methodology",
    group: "Disclosure",
    shortcut: "G P",
    detail: "Independent editorial weights & fee transparency",
  },
  {
    id: "open-settings",
    label: "Configure Effective APR Breakdown & Default Deposit",
    group: "Settings",
    shortcut: "G S",
    detail: "Live propagation across Compare & Guides",
  },
  {
    id: "open-docs",
    label: "Open Ratewise Skill Pack CLI & Token Reference",
    group: "Docs",
    shortcut: "G D",
    detail: "27 UTF-8 files · WCAG 2.2 AA",
  },
];

/**
 * Ratewise global Cmd/Ctrl+K financial rate & guide lookup palette.
 * Supports ArrowUp/ArrowDown wrap navigation, Enter selection, and nested Escape
 * (first press clears query via stopPropagation; second press closes & restores focus).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Search APY tables, mortgage APRs, guides, or settings...",
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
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
    setActiveIdx(0);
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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        if (query.trim().length > 0) {
          setQuery("");
        } else {
          onClose();
        }
      } else if (e.key === "ArrowDown" && filtered.length > 0) {
        e.preventDefault();
        setActiveIdx((i) => (i + 1) % filtered.length);
      } else if (e.key === "ArrowUp" && filtered.length > 0) {
        e.preventDefault();
        setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
      } else if (e.key === "Enter" && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].onSelect?.();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, query, filtered, activeIdx, onClose]);

  if (!open) return null;

  const iconFor = (id: string) => {
    if (id.includes("savings")) return PiggyBank;
    if (id.includes("mortgage")) return House;
    if (id.includes("guide")) return BookOpen;
    if (id.includes("disclosure")) return Info;
    if (id.includes("setting")) return GearSix;
    if (id.includes("doc")) return Calculator;
    return Scales;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ratewise rate lookup palette"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      style={{ backgroundColor: "var(--backdrop)" }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="rw-mint-fade w-full max-w-[580px] overflow-hidden rounded-[var(--radius-md)] border border-[var(--input)] bg-[var(--popover)] text-[var(--popover-foreground)]"
        style={{ boxShadow: "var(--rw-shadow-drawer)" }}
      >
        <div className="border-b border-[var(--border)] p-3">
          <div className="flex items-center gap-2.5 rounded-[var(--radius)] border border-[var(--input)] bg-[var(--rw-panel-inset)] px-3 py-2">
            <MagnifyingGlass
              className="h-4 w-4 shrink-0 text-[var(--primary)]"
              weight="bold"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              role="combobox"
              aria-expanded={true}
              aria-controls="ratewise-command-listbox"
              aria-label="Search Ratewise comparisons and guides"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-transparent text-[14px] text-[var(--foreground)] placeholder:text-[var(--rw-faint)] outline-none"
            />
            <kbd className="rw-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
              ESC
            </kbd>
          </div>
        </div>

        <div
          id="ratewise-command-listbox"
          role="listbox"
          aria-label="Matching Ratewise destinations"
          className="max-h-[340px] space-y-1 overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <div className="px-4 py-9 text-center">
              <p className="text-[13px] font-semibold text-[var(--foreground)]">
                No rate comparisons matching &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-[12px] text-[var(--muted-foreground)]">
                Press Escape to clear search or try &ldquo;savings&rdquo;, &ldquo;mortgage&rdquo;, or &ldquo;guide&rdquo;.
              </p>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = iconFor(item.id);
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    item.onSelect?.();
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius)] border px-3 py-2.5 text-left text-[13px] transition-colors ${
                    isSelected
                      ? "border-[var(--rw-spruce-border)] bg-[var(--rw-surface-active)] text-[var(--foreground)]"
                      : "border-transparent text-[var(--muted-foreground)] hover:bg-[var(--rw-surface-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? "text-[var(--primary)]" : "text-[var(--muted-foreground)]"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{item.label}</span>
                      {item.detail && (
                        <span className="rw-mono block truncate text-[11px] text-[var(--muted-foreground)]">
                          {item.detail}
                        </span>
                      )}
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    <span className="rw-mono hidden text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)] sm:inline">
                      {item.group}
                    </span>
                    {item.shortcut && (
                      <kbd className="rw-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--rw-panel-inset)] px-1.5 py-0.5 text-[10px] text-[var(--foreground)]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="rw-mono flex items-center justify-between border-t border-[var(--border)] bg-[var(--rw-panel-inset)] px-3.5 py-2 text-[10px] text-[var(--muted-foreground)]">
          <span>↑↓ Navigate · ↵ Open · Esc Clear / Close</span>
          <span>{filtered.length} destinations</span>
        </div>
      </div>
    </div>
  );
}
