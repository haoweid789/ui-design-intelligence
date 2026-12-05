"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Database,
  GearSix,
  GitBranch,
  HardDrives,
  MagnifyingGlass,
  TerminalWindow,
} from "@phosphor-icons/react";

export interface ManualCommandItem {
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
  items?: ManualCommandItem[];
  placeholder?: string;
}

const DEFAULT_COMMANDS: ManualCommandItem[] = [
  {
    id: "topology-failover",
    label: "Inspect primary/replica cluster topology",
    group: "Manual",
    shortcut: "G H",
    metaText: "northstar-prod-us · 48,240 QPS",
  },
  {
    id: "branch-diff",
    label: "Open schema diff for feat/billing-index",
    group: "Branches",
    shortcut: "G B",
    metaText: "ONLINE DDL · 0 ms table lock",
  },
  {
    id: "revisions-log",
    label: "Filter branch revision audit history",
    group: "Revisions",
    shortcut: "G R",
    metaText: "8 recorded migrations",
  },
  {
    id: "settings-theme",
    label: "Switch Light Manual / Dark Terminal theme",
    group: "Settings",
    shortcut: "G S",
    metaText: "Instant CSS token swap",
  },
  {
    id: "docs-cli",
    label: "Copy monograph CLI branch deploy snippets",
    group: "CLI Docs",
    shortcut: "G D",
    metaText: "monograph deploy-request create",
  },
];

/**
 * Monograph global Cmd/Ctrl+K plain-text command palette with keyboard cycling
 * and capture-phase nested Escape (clears query first, then closes & restores focus).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Filter manual chapters, schema branches, or CLI commands...",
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
        e.stopImmediatePropagation();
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
    if (id.includes("branch")) return GitBranch;
    if (id.includes("rev")) return HardDrives;
    if (id.includes("topo")) return Database;
    if (id.includes("set")) return GearSix;
    if (id.includes("doc")) return BookOpen;
    return TerminalWindow;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Monograph command palette"
      className="mg-mono fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      style={{ backgroundColor: "var(--backdrop)" }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[600px] rounded-none border border-[var(--mg-rule-strong)] bg-[var(--popover)] text-[var(--popover-foreground)]"
        style={{ boxShadow: "var(--mg-shadow-drawer)" }}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--mg-rule)] bg-[var(--surface)] px-3.5 py-2.5">
          <MagnifyingGlass size={15} weight="bold" className="shrink-0 text-[var(--primary)]" aria-hidden="true" />
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded={true}
            aria-controls="monograph-command-listbox"
            aria-label="Search Monograph manual and branches"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-transparent text-[13px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none"
          />
          <kbd className="rounded-none border border-[var(--mg-rule)] bg-[var(--background)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
            ESC
          </kbd>
        </div>

        <div
          id="monograph-command-listbox"
          role="listbox"
          aria-label="Matching Monograph commands"
          className="max-h-[340px] divide-y divide-[var(--border)] overflow-y-auto"
        >
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-[12px]">
              <p className="font-bold text-[var(--foreground)]">
                No entries matching &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-[var(--muted-foreground)]">
                Press Escape to clear query or search &ldquo;branch&rdquo;, &ldquo;topology&rdquo;, or &ldquo;CLI&rdquo;.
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
                  className={`flex w-full items-center justify-between gap-3 rounded-none px-3.5 py-2.5 text-left text-[12.5px] transition-colors ${
                    isSelected
                      ? "bg-[var(--highlight)] text-[var(--highlight-foreground)]"
                      : "bg-[var(--popover)] text-[var(--foreground)] hover:bg-[var(--surface)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon size={14} weight="regular" className="shrink-0" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{item.label}</span>
                      {item.metaText && (
                        <span className="block truncate text-[11px] opacity-80">
                          {item.metaText}
                        </span>
                      )}
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    <span className="hidden text-[10px] uppercase opacity-75 sm:inline">
                      {item.group}
                    </span>
                    {item.shortcut && (
                      <kbd className="rounded-none border border-current px-1.5 py-0.5 text-[10px]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--mg-rule)] bg-[var(--surface)] px-3.5 py-1.5 text-[10px] text-[var(--muted-foreground)]">
          <span>↑↓ Navigate | ↵ Execute | Esc Clear / Close</span>
          <span>{filtered.length} entries</span>
        </div>
      </div>
    </div>
  );
}
