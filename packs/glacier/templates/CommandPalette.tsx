"use client";

import { useEffect, useRef, useState } from "react";
import {
  Cpu,
  Database,
  FileSql,
  Gauge,
  GearSix,
  HardDrives,
  MagnifyingGlass,
  Play,
  ShieldCheck,
} from "@phosphor-icons/react";

export interface CommandItem {
  id: string;
  label: string;
  section: string;
  shortcut?: string;
  hint?: string;
  onSelect?: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: CommandItem[];
  placeholder?: string;
}

const DEFAULT_COMMANDS: CommandItem[] = [
  {
    id: "run-sql-worksheet",
    label: "Run active SQL worksheet",
    section: "Worksheets",
    shortcut: "⌘↵",
    hint: "daily_credit_burn.sql",
  },
  {
    id: "scale-analytics-wh",
    label: "Scale ANALYTICS_WH to LARGE",
    section: "Warehouses",
    shortcut: "W S",
    hint: "8.0 cr/hr · us-east-1",
  },
  {
    id: "inspect-credit-monitor",
    label: "Inspect monthly credit monitors",
    section: "FinOps",
    shortcut: "G C",
    hint: "4,820 / 6,000 cr",
  },
  {
    id: "browse-marts-schema",
    label: "Browse ANALYTICS_DB.MARTS schema",
    section: "Databases",
    shortcut: "G D",
    hint: "18.4 TB columnar",
  },
  {
    id: "review-role-grants",
    label: "Audit ACCOUNTADMIN role grants",
    section: "Governance",
    shortcut: "G R",
    hint: "Northstar Cloud",
  },
  {
    id: "open-settings",
    label: "Open auto-suspend & credit settings",
    section: "Settings",
    shortcut: "G S",
  },
];

/**
 * Glacier global Cmd/Ctrl+K Data Cloud command palette.
 * Supports ArrowUp/ArrowDown selection, Enter execution, and nested Escape
 * (first press clears non-empty query text, second press closes and restores focus).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Jump to virtual warehouses, SQL worksheets, schemas, or credit monitors...",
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
      item.section.toLowerCase().includes(normalized) ||
      (item.hint?.toLowerCase().includes(normalized) ?? false)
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
  }, [open, query, filtered, activeIdx, onClose]);

  if (!open) return null;

  const iconFor = (id: string) => {
    if (id.includes("run")) return Play;
    if (id.includes("sql")) return FileSql;
    if (id.includes("scale") || id.includes("wh")) return Cpu;
    if (id.includes("credit") || id.includes("monitor")) return Gauge;
    if (id.includes("schema") || id.includes("db")) return Database;
    if (id.includes("role") || id.includes("grant")) return ShieldCheck;
    if (id.includes("settings")) return GearSix;
    return HardDrives;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Glacier data cloud command palette"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[13vh]"
      style={{ backgroundColor: "var(--backdrop)" }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="gl-row-fade w-full max-w-[580px] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--input)] bg-[var(--popover)] text-[var(--popover-foreground)]"
        style={{ boxShadow: "var(--gl-shadow-elevated)" }}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass
            className="h-4 w-4 shrink-0 text-[var(--gl-sky-ink)]"
            weight="regular"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            aria-label="Search Glacier data cloud commands"
            className="w-full bg-transparent text-[13px] text-[var(--foreground)] placeholder:text-[var(--gl-faint)] outline-none"
          />
          <kbd className="gl-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--gl-gutter)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
            ESC
          </kbd>
        </div>

        <div
          className="max-h-[320px] overflow-y-auto p-1.5"
          role="listbox"
          aria-label="Available Glacier commands"
        >
          {filtered.length === 0 ? (
            <div className="px-3 py-8 text-center gl-mono text-xs text-[var(--muted-foreground)]">
              No data cloud actions matching &ldquo;{query}&rdquo;.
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
                  className={`relative flex w-full items-center justify-between gap-3 rounded-[var(--radius)] px-3 py-2 text-left text-[13px] transition-colors ${
                    isSelected
                      ? "bg-[var(--gl-surface-active)] text-[var(--foreground)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {isSelected && (
                    <span
                      className="gl-tab-snap absolute inset-y-1.5 left-0 w-0.5 rounded-[var(--radius-xs)] bg-[var(--primary)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="flex min-w-0 items-center gap-2.5 pl-1">
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isSelected ? "text-[var(--gl-sky-ink)]" : "text-[var(--muted-foreground)]"
                      }`}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span className="truncate font-medium">{item.label}</span>
                    {item.hint && (
                      <span className="gl-mono hidden truncate text-[11px] text-[var(--muted-foreground)] sm:inline">
                        {item.hint}
                      </span>
                    )}
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    <span className="gl-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                      {item.section}
                    </span>
                    {item.shortcut && (
                      <kbd className="gl-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5 text-[10px] text-[var(--foreground)]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--gl-gutter)] px-4 py-2 gl-mono text-[10px] text-[var(--muted-foreground)]">
          <span>↑↓ Navigate · ↵ Execute · Esc Clear/Close</span>
          <span className="tabular-nums">{filtered.length} actions</span>
        </div>
      </div>
    </div>
  );
}
