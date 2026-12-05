"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChartBar,
  Coin,
  LockSimple,
  MagnifyingGlass,
  Swap,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";

export interface ExchangeCommandItem {
  id: string;
  label: string;
  meta?: string;
  shortcut?: string;
  category: "Markets" | "Execution" | "Custody";
  onSelect?: () => void;
}

const DEFAULT_COMMANDS: ExchangeCommandItem[] = [
  {
    id: "pair-btc",
    label: "BTC/USDT · Spot",
    meta: "94,280.50 (+2.48%)",
    shortcut: "1",
    category: "Markets",
  },
  {
    id: "pair-eth",
    label: "ETH/USDT · Spot",
    meta: "3,418.25 (+1.92%)",
    shortcut: "2",
    category: "Markets",
  },
  {
    id: "pair-sol",
    label: "SOL/USDT · Perpetual",
    meta: "184.62 (-0.64%)",
    shortcut: "3",
    category: "Markets",
  },
  {
    id: "exec-cancel-all",
    label: "Cancel all open limit orders",
    shortcut: "⇧ X",
    category: "Execution",
  },
  {
    id: "custody-reserves",
    label: "Inspect Merkle proof-of-reserves",
    shortcut: "G R",
    category: "Custody",
  },
  {
    id: "custody-api",
    label: "Manage FIX / WebSocket API keys",
    shortcut: "G K",
    category: "Custody",
  },
];

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: ExchangeCommandItem[];
}

/**
 * Vault keyboard-first market & command switcher with ArrowUp/ArrowDown/Enter navigation,
 * nested Escape stopPropagation, and automatic focus restoration.
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const filtered = items.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.label.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.meta?.toLowerCase().includes(q) ?? false)
    );
  });

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => Math.min(i + 1, Math.max(0, filtered.length - 1)));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter" && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].onSelect?.();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, filtered, activeIdx, onClose]);

  if (!open) return null;

  function iconFor(item: ExchangeCommandItem) {
    if (item.category === "Markets") return Coin;
    if (item.id.includes("cancel")) return Swap;
    if (item.id.includes("reserves")) return LockSimple;
    if (item.id.includes("api")) return TerminalWindow;
    return ChartBar;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Exchange market and command switcher"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] pt-[12vh] px-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="vt-fill-toast vt-panel-overlay w-full max-w-[540px] overflow-hidden"
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-3.5 py-2.5">
          <MagnifyingGlass
            className="h-4 w-4 text-[var(--muted-foreground)]"
            aria-hidden="true"
          />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to trading pair, custody vault, or command..."
            aria-label="Search markets and commands"
            className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command switcher"
            className="rounded-[var(--radius-btn)] p-1 text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div
          className="max-h-[320px] overflow-y-auto p-1.5"
          role="listbox"
          aria-label="Available markets and commands"
        >
          {filtered.length === 0 ? (
            <div className="px-3 py-6 text-center text-xs text-[var(--muted-foreground)]">
              No markets or commands match &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = iconFor(item);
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
                  className={`flex w-full items-center justify-between gap-2 rounded-[var(--radius-btn)] px-2.5 py-2 text-left text-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                    isSelected
                      ? "bg-[var(--accent-wash)] text-[var(--foreground)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--vt-surface-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isSelected
                          ? "text-[var(--vt-gold-ink)]"
                          : "text-[var(--muted-foreground)]"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-medium truncate">{item.label}</span>
                  </span>

                  <span className="flex items-center gap-2 shrink-0">
                    {item.meta && (
                      <span className="vt-tabular text-[11px] text-[var(--muted-foreground)]">
                        {item.meta}
                      </span>
                    )}
                    {item.shortcut && (
                      <kbd className="rounded-[2px] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--foreground)]">
                        {item.shortcut}
                      </kbd>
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
