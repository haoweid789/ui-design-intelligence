"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowsLeftRight,
  Bank,
  BookOpen,
  GearSix,
  LockSimple,
  MagnifyingGlass,
  PiggyBank,
  Receipt,
  ShieldCheck,
} from "@phosphor-icons/react";

export interface BankingCommandItem {
  id: string;
  label: string;
  group: string;
  shortcut?: string;
  metaText?: string;
  onSelect?: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: BankingCommandItem[];
  placeholder?: string;
}

const DEFAULT_COMMANDS: BankingCommandItem[] = [
  {
    id: "jump-accounts",
    label: "View checking, savings & rewards card balances",
    group: "Accounts",
    shortcut: "G H",
    metaText: "3 active accounts",
  },
  {
    id: "jump-transfer",
    label: "Send instant domestic transfer from Total Checking",
    group: "Transfer",
    shortcut: "G T",
    metaText: "Same-day zero fee",
  },
  {
    id: "jump-statements",
    label: "Search monthly statements & export receipts",
    group: "Statements",
    shortcut: "G S",
    metaText: "12 recent entries",
  },
  {
    id: "open-savings",
    label: "Compare Premier Savings & 4.35% APY tiers",
    group: "Account Tiers",
    shortcut: "G P",
    metaText: "Open green commit flow",
  },
  {
    id: "toggle-mask",
    label: "Manage account digit masking & display currency",
    group: "Settings",
    shortcut: "G C",
    metaText: "USD / GBP · Privacy",
  },
  {
    id: "open-docs",
    label: "Inspect Bankline tokens, disclosures & CLI commands",
    group: "Docs",
    shortcut: "G D",
    metaText: "v2.2.0 specs",
  },
];

function GroupIcon({ group }: { group: string }) {
  const cls = "h-4 w-4 shrink-0";
  switch (group) {
    case "Accounts":
      return <Bank className={cls} aria-hidden="true" />;
    case "Transfer":
      return <ArrowsLeftRight className={cls} aria-hidden="true" />;
    case "Statements":
      return <Receipt className={cls} aria-hidden="true" />;
    case "Account Tiers":
      return <PiggyBank className={cls} aria-hidden="true" />;
    case "Settings":
      return <GearSix className={cls} aria-hidden="true" />;
    case "Security":
      return <LockSimple className={cls} aria-hidden="true" />;
    case "Docs":
      return <BookOpen className={cls} aria-hidden="true" />;
    default:
      return <ShieldCheck className={cls} aria-hidden="true" />;
  }
}

/**
 * Bankline global Cmd/Ctrl+K banking command palette.
 * Supports ArrowUp/ArrowDown wrap navigation, Enter selection, and nested Escape
 * (first press clears query via stopPropagation; second press closes & restores focus).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Search accounts, transfers, statements, or settings...",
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
      (item.metaText?.toLowerCase().includes(normalized) ?? false)
    );
  });

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const frame = window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }
    if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        if (query.trim().length > 0) {
          setQuery("");
        } else {
          onClose();
        }
        return;
      }

      if (filtered.length === 0) return;

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIdx((prev) => (prev + 1) % filtered.length);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
      } else if (event.key === "Enter") {
        event.preventDefault();
        const selected = filtered[activeIdx];
        if (selected) {
          selected.onSelect?.();
          setQuery("");
          onClose();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [open, query, filtered, activeIdx, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Bankline command palette"
    >
      <div
        className="fixed inset-0"
        style={{ backgroundColor: "var(--backdrop)" }}
        onClick={onClose}
      />

      <div
        className="relative z-10 w-full max-w-xl overflow-hidden border"
        style={{
          backgroundColor: "var(--card)",
          borderColor: "var(--border-strong)",
          borderRadius: "var(--radius-lg)",
          boxShadow: "var(--bk-shadow-drawer)",
        }}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3"
          style={{ borderColor: "var(--border)" }}
        >
          <MagnifyingGlass
            className="h-4 w-4 shrink-0"
            style={{ color: "var(--bk-blue-link)" }}
            weight="bold"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
            aria-label="Filter banking commands"
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: "var(--foreground)" }}
          />
          <kbd
            className="bk-mono border px-1.5 py-0.5 text-[10px]"
            style={{
              borderColor: "var(--border)",
              color: "var(--muted-foreground)",
              borderRadius: "var(--radius-xs)",
            }}
          >
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2" role="listbox" aria-label="Banking actions">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm" style={{ color: "var(--muted-foreground)" }}>
              No banking actions match &ldquo;{query}&rdquo;. Press Escape to clear.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    item.onSelect?.();
                    setQuery("");
                    onClose();
                  }}
                  className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors"
                  style={{
                    borderRadius: "var(--radius-xs)",
                    backgroundColor: active ? "var(--bk-surface-hover)" : "transparent",
                    color: "var(--foreground)",
                  }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span style={{ color: active ? "var(--bk-blue-link)" : "var(--muted-foreground)" }}>
                      <GroupIcon group={item.group} />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium">{item.label}</div>
                      {item.metaText && (
                        <div className="bk-mono text-[11px]" style={{ color: "var(--muted-foreground)" }}>
                          {item.group} · {item.metaText}
                        </div>
                      )}
                    </div>
                  </div>
                  {item.shortcut && (
                    <kbd
                      className="bk-mono shrink-0 border px-1.5 py-0.5 text-[10px]"
                      style={{
                        borderColor: "var(--border)",
                        color: "var(--muted-foreground)",
                        borderRadius: "var(--radius-xs)",
                      }}
                    >
                      {item.shortcut}
                    </kbd>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
