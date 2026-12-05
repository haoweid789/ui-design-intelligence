"use client";

import { useEffect, useRef, useState } from "react";
import {
  Database,
  GitBranch,
  Lightning,
  MagnifyingGlass,
  Table,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";

export interface OrmCommandItem {
  id: string;
  label: string;
  detail?: string;
  shortcut?: string;
  group: "Models" | "Queries" | "Migrations" | "Pool";
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: OrmCommandItem[];
  onSelect?: (id: string) => void;
}

const DEFAULT_COMMANDS: OrmCommandItem[] = [
  {
    id: "model-organization",
    label: "Inspect model Organization",
    detail: "schema.pmdb · 6 fields · 2 relations",
    shortcut: "M",
    group: "Models",
  },
  {
    id: "model-invoice",
    label: "Inspect model Invoice",
    detail: "schema.pmdb · indexed on workspaceId",
    shortcut: "I",
    group: "Models",
  },
  {
    id: "query-find-many",
    label: "Run db.workspace.findMany()",
    detail: "Typed nested include + keyset pagination",
    shortcut: "Q",
    group: "Queries",
  },
  {
    id: "migration-deploy",
    label: "Preview pending migration diff",
    detail: "20261204_add_billing_ledger.sql",
    shortcut: "D",
    group: "Migrations",
  },
  {
    id: "pool-accelerate",
    label: "Inspect Connection Accelerator pool",
    detail: "us-east-1 · 98.4% edge cache hit",
    shortcut: "P",
    group: "Pool",
  },
];

/**
 * Keyboard-navigable Prismadb ⌘K command launcher supporting ArrowUp/ArrowDown/Enter
 * and nested Escape (clears search filter first, closes modal and restores trigger focus second).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  onSelect,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const filtered = items.filter((item) =>
    `${item.label} ${item.detail ?? ""} ${item.group}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  const clampedIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      requestAnimationFrame(() => inputRef.current?.focus());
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
        if (query.trim().length > 0) {
          setQuery("");
          setActiveIdx(0);
          return;
        }
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => Math.min(Math.max(0, filtered.length - 1), i + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter" && filtered[clampedIdx]) {
        e.preventDefault();
        onSelect?.(filtered[clampedIdx].id);
        setQuery("");
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, query, onClose, filtered, clampedIdx, onSelect]);

  if (!open) return null;

  const groupIcon = (group: OrmCommandItem["group"]) => {
    if (group === "Models") return Table;
    if (group === "Queries") return TerminalWindow;
    if (group === "Migrations") return GitBranch;
    if (group === "Pool") return Lightning;
    return Database;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Prismadb schema and query command palette"
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-24 backdrop-blur-xs"
      style={{ backgroundColor: "var(--backdrop)" }}
      onClick={onClose}
    >
      <div
        className="pm-card-settle w-full max-w-lg overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)]"
        style={{ boxShadow: "var(--pm-shadow-diagram)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass
            className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]"
            weight="regular"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            aria-label="Jump to model, typed query, migration, or connection pool"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Jump to model, typed query, migration, or pool..."
            className="w-full bg-transparent text-[13px] text-[var(--foreground)] placeholder:text-[var(--pm-faint)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close command palette"
            onClick={onClose}
            className="rounded-[var(--radius-sm)] border border-[var(--border)] p-1 text-[var(--muted-foreground)] transition-colors hover:bg-[var(--pm-surface-hover)] hover:text-[var(--foreground)]"
          >
            <X className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-1.5 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <p className="pm-mono text-[12px] text-[var(--muted-foreground)]">
                No schema models or ORM actions match &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="pm-btn-outline mt-3 px-3 py-1 text-[11px]"
              >
                Reset search
              </button>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = groupIcon(item.group);
              const selected = idx === clampedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    onSelect?.(item.id);
                    setQuery("");
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius-sm)] px-3 py-2 text-left transition-colors ${
                    selected
                      ? "bg-[var(--pm-teal-wash)] text-[var(--foreground)]"
                      : "text-[var(--foreground)] hover:bg-[var(--pm-surface-hover)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border ${
                        item.group === "Pool" || item.group === "Migrations"
                          ? "border-[var(--pm-indigo-border)] bg-[var(--pm-indigo-wash)] text-[var(--highlight)]"
                          : "border-[var(--pm-teal-border)] bg-[var(--pm-teal-wash)] text-[var(--primary)]"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-medium">
                        {item.label}
                      </span>
                      {item.detail && (
                        <span className="pm-mono block truncate text-[11px] text-[var(--muted-foreground)]">
                          {item.detail}
                        </span>
                      )}
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    <span className="pm-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                      {item.group}
                    </span>
                    {item.shortcut && (
                      <kbd className="pm-mono rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--pm-surface-subtle)] px-4 py-2 pm-mono text-[10.5px] text-[var(--muted-foreground)]">
          <span>↑↓ navigate · Enter run</span>
          <span>Esc {query.trim().length > 0 ? "clear filter" : "close"}</span>
        </div>
      </div>
    </div>
  );
}
