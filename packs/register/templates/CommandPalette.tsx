"use client";

import { useEffect, useRef, useState } from "react";
import {
  CashRegister,
  CreditCard,
  DeviceTablet,
  GearSix,
  MagnifyingGlass,
  Receipt,
  Tag,
} from "@phosphor-icons/react";

export interface RegisterCommandItem {
  id: string;
  label: string;
  group: string;
  shortcut?: string;
  detailText?: string;
  onSelect?: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: RegisterCommandItem[];
  placeholder?: string;
}

const DEFAULT_COMMANDS: RegisterCommandItem[] = [
  {
    id: "open-terminal",
    label: "Open Quick-Tap Checkout Terminal",
    group: "Terminal",
    shortcut: "G T",
    detailText: "Northstar Flagship · REG-02",
  },
  {
    id: "new-custom-charge",
    label: "Key in custom contactless charge amount",
    group: "Terminal",
    shortcut: "N C",
    detailText: "Tap & Chip Reader Ready",
  },
  {
    id: "view-sales",
    label: "Inspect today's settled sales & digital receipts",
    group: "Sales",
    shortcut: "G S",
    detailText: "42 tickets · $1,846.40 gross",
  },
  {
    id: "compare-hardware",
    label: "Compare countertop hardware kits & card rates",
    group: "Hardware",
    shortcut: "G H",
    detailText: "From 2.5% + 10¢ in person",
  },
  {
    id: "adjust-tax",
    label: "Update default local sales tax & SKU display",
    group: "Settings",
    shortcut: "G P",
    detailText: "Applies live to Terminal & Sales",
  },
  {
    id: "export-closeout",
    label: "Generate end-of-shift closeout report",
    group: "Reports",
    shortcut: "E R",
    detailText: "CSV & thermal printer summary",
  },
];

/**
 * Register global Cmd/Ctrl+K merchant command modal.
 * Supports ArrowUp/ArrowDown wrap navigation, Enter execution, and nested Escape
 * (first press clears active query via stopPropagation; second press closes & restores focus).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Jump to terminal, receipts, hardware kits, or tax settings...",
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
      (item.detailText?.toLowerCase().includes(normalized) ?? false)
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
        setActiveIdx((i) => (i + 1) % filtered.length);
      } else if (event.key === "ArrowUp" && filtered.length > 0) {
        event.preventDefault();
        setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
      } else if (event.key === "Enter" && filtered[activeIdx]) {
        event.preventDefault();
        filtered[activeIdx].onSelect?.();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, query, filtered, activeIdx, onClose]);

  if (!open) return null;

  const iconFor = (id: string) => {
    if (id.includes("terminal")) return CashRegister;
    if (id.includes("charge")) return CreditCard;
    if (id.includes("sales")) return Receipt;
    if (id.includes("hardware")) return DeviceTablet;
    if (id.includes("tax")) return GearSix;
    return Tag;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Register command palette"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      style={{ backgroundColor: "var(--backdrop)" }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="rg-receipt-rise w-full max-w-[580px] overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)]"
        style={{ boxShadow: "var(--rg-shadow-drawer)" }}
      >
        <div className="border-b border-[var(--border)] p-3.5">
          <div className="flex items-center gap-2.5 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 focus-within:border-[var(--accent)]">
            <MagnifyingGlass
              className="h-4 w-4 shrink-0 text-[var(--primary)]"
              weight="bold"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              role="combobox"
              aria-expanded={true}
              aria-controls="register-command-listbox"
              aria-label="Search merchant commands and receipts"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-transparent text-[14px] text-[var(--foreground)] placeholder:text-[var(--rg-faint)] outline-none"
            />
            <kbd className="rg-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--muted-foreground)]">
              ESC
            </kbd>
          </div>
        </div>

        <div
          id="register-command-listbox"
          role="listbox"
          aria-label="Matching merchant commands"
          className="max-h-[340px] space-y-1 overflow-y-auto p-2.5"
        >
          {filtered.length === 0 ? (
            <div className="px-4 py-9 text-center">
              <p className="text-[13.5px] font-semibold text-[var(--foreground)]">
                No actions matching &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-[12px] text-[var(--muted-foreground)]">
                Press Escape to clear your search or try &ldquo;terminal&rdquo; or &ldquo;hardware&rdquo;.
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
                  className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius-md)] border px-3 py-2.5 text-left text-[13.5px] transition-colors ${
                    isSelected
                      ? "border-[var(--rg-cobalt-border)] bg-[var(--rg-surface-active)] text-[var(--foreground)]"
                      : "border-transparent text-[var(--rg-ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? "text-[var(--primary)]" : "text-[var(--muted-foreground)]"
                      }`}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{item.label}</span>
                      {item.detailText && (
                        <span className="rg-mono block truncate text-[11px] text-[var(--muted-foreground)]">
                          {item.detailText}
                        </span>
                      )}
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    <span className="rg-mono hidden text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)] sm:inline">
                      {item.group}
                    </span>
                    {item.shortcut && (
                      <kbd className="rg-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--foreground)]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="rg-mono flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[10.5px] text-[var(--muted-foreground)]">
          <span>↑↓ Navigate · ↵ Select · Esc Clear / Close</span>
          <span>{filtered.length} commands</span>
        </div>
      </div>
    </div>
  );
}
