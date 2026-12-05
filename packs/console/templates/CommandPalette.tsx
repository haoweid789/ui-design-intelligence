"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowsClockwise,
  Database,
  GearSix,
  GitBranch,
  MagnifyingGlass,
  Play,
  ShieldCheck,
  TerminalWindow,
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
    id: "run-sql-query",
    label: "Run active SQL query",
    section: "Queries",
    shortcut: "⌘↵",
    hint: "get_active_deployments",
  },
  {
    id: "trigger-ci-build",
    label: "Trigger release build on main",
    section: "Pipelines",
    shortcut: "B R",
    hint: "core-billing-api · 9a4e12f",
  },
  {
    id: "inspect-runner-pool",
    label: "Inspect linux-arm64-8c runner fleet",
    section: "Pipelines",
    shortcut: "G P",
    hint: "14 / 16 active",
  },
  {
    id: "open-sql-datasource",
    label: "Switch datasource to postgres-prod-ro",
    section: "Queries",
    shortcut: "D S",
    hint: "read-only guard on",
  },
  {
    id: "audit-role-grants",
    label: "Review RBAC operator permissions",
    section: "Access",
    shortcut: "G A",
    hint: "Northstar Ops",
  },
  {
    id: "open-settings",
    label: "Open workspace & runner settings",
    section: "Workspace",
    shortcut: "G S",
  },
];

/**
 * Console global Cmd/Ctrl+K internal-ops command palette.
 * Supports ArrowUp/ArrowDown navigation, Enter execution, and nested Escape
 * (clears non-empty filter query first, then closes dialog and restores focus).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Jump to SQL queries, build pipelines, runners, or settings...",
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
    if (id.includes("sql") || id.includes("datasource")) return Database;
    if (id.includes("build")) return GitBranch;
    if (id.includes("runner")) return ArrowsClockwise;
    if (id.includes("audit") || id.includes("rbac")) return ShieldCheck;
    if (id.includes("settings")) return GearSix;
    return TerminalWindow;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Console command palette"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[13vh]"
      style={{ backgroundColor: "var(--backdrop)" }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="cn-drawer-open w-full max-w-[560px] overflow-hidden rounded-[var(--radius-md)] border border-[var(--input)] bg-[var(--popover)] text-[var(--popover-foreground)]"
        style={{ boxShadow: "var(--cn-shadow-drawer)" }}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-3.5 py-2.5">
          <MagnifyingGlass
            className="h-4 w-4 shrink-0 text-[var(--accent)]"
            weight="regular"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            aria-label="Search Console commands"
            className="w-full bg-transparent text-[13px] text-[var(--foreground)] placeholder:text-[var(--cn-faint)] outline-none"
          />
          <kbd className="cn-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--cn-gutter)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
            ESC
          </kbd>
        </div>

        <div
          className="max-h-[320px] overflow-y-auto p-1.5"
          role="listbox"
          aria-label="Available Console commands"
        >
          {filtered.length === 0 ? (
            <div className="px-3 py-8 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No console commands matching &ldquo;{query}&rdquo;.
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
                  className={`relative flex w-full items-center justify-between gap-3 rounded-[var(--radius)] px-2.5 py-2 text-left text-[13px] transition-colors ${
                    isSelected
                      ? "bg-[var(--cn-surface-active)] text-[var(--foreground)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {isSelected && (
                    <span
                      className="cn-row-snap absolute inset-y-1.5 left-0 w-0.5 rounded-[var(--radius-xs)] bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="flex min-w-0 items-center gap-2.5 pl-1">
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isSelected ? "text-[var(--accent)]" : "text-[var(--muted-foreground)]"
                      }`}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span className="truncate font-medium">{item.label}</span>
                    {item.hint && (
                      <span className="cn-mono hidden truncate text-[11px] text-[var(--muted-foreground)] sm:inline">
                        {item.hint}
                      </span>
                    )}
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    <span className="cn-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                      {item.section}
                    </span>
                    {item.shortcut && (
                      <kbd className="cn-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] text-[var(--foreground)]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--cn-gutter)] px-3.5 py-2 font-mono text-[10px] text-[var(--muted-foreground)]">
          <span>↑↓ Navigate · ↵ Execute · Esc Clear/Close</span>
          <span className="tabular-nums">{filtered.length} commands</span>
        </div>
      </div>
    </div>
  );
}
