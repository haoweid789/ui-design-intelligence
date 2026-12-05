"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  CreditCard,
  GearSix,
  Globe,
  MagnifyingGlass,
  PaperPlaneTilt,
  Receipt,
  UsersThree,
  Wallet,
} from "@phosphor-icons/react";

export interface PaymentsCommandItem {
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
  items?: PaymentsCommandItem[];
  placeholder?: string;
}

const DEFAULT_COMMANDS: PaymentsCommandItem[] = [
  {
    id: "cmd-home",
    label: "Open Orbital Card Wallet & Global Corridor",
    group: "Home",
    shortcut: "G H",
    metaText: "3 virtual cards",
  },
  {
    id: "cmd-send",
    label: "Start instant peer-to-peer send or group bill split",
    group: "Send & Split",
    shortcut: "G S",
    metaText: "0% balance rail",
  },
  {
    id: "cmd-wallet",
    label: "Search payment receipts & filter by transaction type",
    group: "Wallet",
    shortcut: "G W",
    metaText: "Instant receipts",
  },
  {
    id: "cmd-fees",
    label: "Compare merchant checkout fees & volume calculator",
    group: "Merchant Fees",
    shortcut: "G F",
    metaText: "2.4% + $0.30",
  },
  {
    id: "cmd-settings",
    label: "Switch USD/EUR currency & instant fee preview",
    group: "Settings",
    shortcut: "G C",
    metaText: "Live propagation",
  },
  {
    id: "cmd-docs",
    label: "Read Payflow token specs & CLI install commands",
    group: "Docs",
    shortcut: "G D",
    metaText: "v2.2.0 pack",
  },
];

function GroupIcon({ group }: { group: string }) {
  const cls = "h-4 w-4 shrink-0";
  switch (group) {
    case "Home":
      return <Globe className={cls} weight="bold" aria-hidden="true" />;
    case "Send & Split":
      return <PaperPlaneTilt className={cls} weight="bold" aria-hidden="true" />;
    case "Wallet":
      return <Wallet className={cls} weight="bold" aria-hidden="true" />;
    case "Merchant Fees":
      return <CreditCard className={cls} weight="bold" aria-hidden="true" />;
    case "Settings":
      return <GearSix className={cls} weight="bold" aria-hidden="true" />;
    case "Docs":
      return <BookOpen className={cls} weight="bold" aria-hidden="true" />;
    case "Contacts":
      return <UsersThree className={cls} weight="bold" aria-hidden="true" />;
    default:
      return <Receipt className={cls} weight="bold" aria-hidden="true" />;
  }
}

/**
 * Payflow global Cmd/Ctrl+K wallet command palette with ArrowUp/ArrowDown wrap
 * navigation and nested Escape (clears search query first via stopPropagation;
 * closes modal and restores trigger focus second).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Jump to Send & Split, receipts, merchant fees, or settings...",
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
      const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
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
      aria-label="Payflow command palette"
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
          boxShadow: "var(--pf-shadow-drawer)",
        }}
      >
        <div className="flex items-center gap-3 border-b px-5 py-3.5" style={{ borderColor: "var(--border)" }}>
          <MagnifyingGlass
            className="h-4 w-4 shrink-0"
            style={{ color: "var(--pf-signal-text)" }}
            weight="bold"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
            aria-label="Filter payments commands"
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: "var(--foreground)" }}
          />
          <kbd
            className="pf-mono border px-1.5 py-0.5 text-[10px]"
            style={{
              borderColor: "var(--border)",
              color: "var(--muted-foreground)",
              borderRadius: "var(--radius-xs)",
            }}
          >
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2.5" role="listbox" aria-label="Payments commands">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm" style={{ color: "var(--muted-foreground)" }}>
              No payment actions match &ldquo;{query}&rdquo;. Press Escape to clear.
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
                  className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors"
                  style={{
                    borderRadius: "var(--radius-sm)",
                    backgroundColor: active ? "var(--pf-surface-hover)" : "transparent",
                    color: "var(--foreground)",
                  }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span style={{ color: active ? "var(--pf-signal-text)" : "var(--muted-foreground)" }}>
                      <GroupIcon group={item.group} />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">{item.label}</div>
                      {item.metaText && (
                        <div className="pf-mono text-[11px]" style={{ color: "var(--muted-foreground)" }}>
                          {item.group} · {item.metaText}
                        </div>
                      )}
                    </div>
                  </div>
                  {item.shortcut && (
                    <kbd
                      className="pf-mono shrink-0 border px-1.5 py-0.5 text-[10px]"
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
