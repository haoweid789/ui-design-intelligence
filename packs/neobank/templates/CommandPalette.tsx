"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowsLeftRight,
  BookOpen,
  CreditCard,
  GearSix,
  Globe,
  Lock,
  MagnifyingGlass,
  TerminalWindow,
  Vault,
} from "@phosphor-icons/react";

export interface NeobankCommandItem {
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
  items?: NeobankCommandItem[];
  placeholder?: string;
}

const DEFAULT_COMMANDS: NeobankCommandItem[] = [
  {
    id: "convert-fx",
    label: "Convert USD to EUR at live interbank rate",
    group: "Vaults",
    shortcut: "G V",
    detail: "0 bps weekday spread · instant settlement",
  },
  {
    id: "freeze-card",
    label: "Toggle instant freeze on Metal card •••• 8419",
    group: "Cards",
    shortcut: "C F",
    detail: "Blocks contactless & online authorizations",
  },
  {
    id: "inspect-transfers",
    label: "Search cross-border SWIFT & SEPA settlements",
    group: "Transfers",
    shortcut: "G T",
    detail: "USD · EUR · GBP · JPY rails",
  },
  {
    id: "metal-plans",
    label: "Compare Standard, Plus, Metal & Ultra tiers",
    group: "Plans",
    shortcut: "G P",
    detail: "Up to 4.75% APY + lounge access",
  },
  {
    id: "cockpit-settings",
    label: "Change home currency or toggle spread breakdown",
    group: "Settings",
    shortcut: "G S",
    detail: "Live propagation across Vaults & Transfers",
  },
  {
    id: "treasury-docs",
    label: "Open Neobank CLI quickstart & token reference",
    group: "Docs",
    shortcut: "G D",
    detail: "27 UTF-8 files · WCAG 2.2 AA",
  },
];

/**
 * Neobank global Cmd/Ctrl+K banking command palette.
 * Supports ArrowUp/ArrowDown wrap navigation, Enter selection, and nested Escape
 * (first press clears active query via stopPropagation; second press closes & restores focus).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Search vaults, FX corridors, cards, or settings...",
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
    if (id.includes("fx") || id.includes("vault")) return Vault;
    if (id.includes("freeze")) return Lock;
    if (id.includes("card")) return CreditCard;
    if (id.includes("transfer")) return ArrowsLeftRight;
    if (id.includes("setting")) return GearSix;
    if (id.includes("doc")) return BookOpen;
    if (id.includes("plan")) return Globe;
    return TerminalWindow;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Neobank command palette"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      style={{ backgroundColor: "var(--backdrop)" }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="nb-sheet-rise w-full max-w-[580px] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--input)] bg-[var(--popover)] text-[var(--popover-foreground)]"
        style={{ boxShadow: "var(--nb-shadow-drawer)" }}
      >
        <div className="border-b border-[var(--border)] p-3">
          <div className="flex items-center gap-2.5 rounded-full border border-[var(--input)] bg-[var(--nb-panel-inset)] px-4 py-2">
            <MagnifyingGlass
              className="h-4 w-4 shrink-0 text-[var(--accent)]"
              weight="bold"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              role="combobox"
              aria-expanded={true}
              aria-controls="neobank-command-listbox"
              aria-label="Search Neobank commands"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-transparent text-[14px] text-[var(--foreground)] placeholder:text-[var(--nb-faint)] outline-none"
            />
            <kbd className="nb-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
              ESC
            </kbd>
          </div>
        </div>

        <div
          id="neobank-command-listbox"
          role="listbox"
          aria-label="Matching Neobank actions"
          className="max-h-[340px] space-y-1 overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <div className="px-4 py-9 text-center">
              <p className="text-[13px] font-semibold text-[var(--foreground)]">
                No banking actions matching &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-[12px] text-[var(--muted-foreground)]">
                Press Escape to clear search or try &ldquo;EUR&rdquo;, &ldquo;card&rdquo;, or &ldquo;transfer&rdquo;.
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
                      ? "border-[var(--nb-blue-border)] bg-[var(--nb-surface-active)] text-[var(--foreground)]"
                      : "border-transparent text-[var(--muted-foreground)] hover:bg-[var(--nb-surface-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? "text-[var(--highlight)]" : "text-[var(--muted-foreground)]"
                      }`}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{item.label}</span>
                      {item.detail && (
                        <span className="nb-mono block truncate text-[11px] text-[var(--muted-foreground)]">
                          {item.detail}
                        </span>
                      )}
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    <span className="nb-mono hidden text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)] sm:inline">
                      {item.group}
                    </span>
                    {item.shortcut && (
                      <kbd className="nb-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--nb-panel-inset)] px-1.5 py-0.5 text-[10px] text-[var(--foreground)]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="nb-mono flex items-center justify-between border-t border-[var(--border)] bg-[var(--nb-panel-inset)] px-3.5 py-2 text-[10px] text-[var(--muted-foreground)]">
          <span>↑↓ Navigate · ↵ Run · Esc Clear / Close</span>
          <span>{filtered.length} commands</span>
        </div>
      </div>
    </div>
  );
}
