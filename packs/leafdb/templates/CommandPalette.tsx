"use client";

import { useEffect, useRef, useState } from "react";
import {
  BracketsCurly,
  Database,
  FlowArrow,
  GearSix,
  HardDrives,
  MagnifyingGlass,
  ShieldCheck,
  Sparkle,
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
    id: "run-pipeline",
    label: "Run active JSON aggregation pipeline",
    section: "Pipelines",
    shortcut: "⌘↵",
    hint: "semantic_catalog_rank",
  },
  {
    id: "create-vector-index",
    label: "Create HNSW vector search index",
    section: "Vector AI",
    shortcut: "V I",
    hint: "1536 dims · cosine",
  },
  {
    id: "inspect-shard-eu",
    label: "Inspect shard-eu-02 replica lag",
    section: "Topology",
    shortcut: "G T",
    hint: "eu-west-1 · 3-node RS",
  },
  {
    id: "browse-collection",
    label: "Browse northstar_prod.catalog_vectors",
    section: "Collections",
    shortcut: "G C",
    hint: "2.4M docs",
  },
  {
    id: "vpc-peering",
    label: "Review IP allowlist & VPC peering",
    section: "Security",
    shortcut: "G V",
    hint: "TLS 1.3 enforced",
  },
  {
    id: "cluster-settings",
    label: "Open cluster tier & snapshot settings",
    section: "Settings",
    shortcut: "G S",
  },
];

/**
 * Leafdb global Cmd/Ctrl+K document studio command palette.
 * Supports ArrowUp/ArrowDown navigation, Enter execution, and nested Escape
 * (clears non-empty query first, then closes dialog and restores focus).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Jump to collections, aggregation stages, shards, vector indexes, or settings...",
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
    if (id.includes("pipeline")) return FlowArrow;
    if (id.includes("vector")) return Sparkle;
    if (id.includes("shard")) return HardDrives;
    if (id.includes("collection")) return BracketsCurly;
    if (id.includes("vpc")) return ShieldCheck;
    if (id.includes("settings")) return GearSix;
    return Database;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Leafdb command palette"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[13vh]"
      style={{ backgroundColor: "var(--backdrop)" }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="lf-drawer-slide w-full max-w-[580px] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--input)] bg-[var(--popover)] text-[var(--popover-foreground)]"
        style={{ boxShadow: "var(--lf-shadow-drawer)" }}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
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
            aria-label="Search Leafdb commands"
            className="w-full bg-transparent text-[13px] text-[var(--foreground)] placeholder:text-[var(--lf-faint)] outline-none"
          />
          <kbd className="lf-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--lf-gutter)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
            ESC
          </kbd>
        </div>

        <div
          className="max-h-[320px] overflow-y-auto p-1.5"
          role="listbox"
          aria-label="Available Leafdb commands"
        >
          {filtered.length === 0 ? (
            <div className="lf-mono px-3 py-8 text-center text-xs text-[var(--muted-foreground)]">
              No Leafdb actions matching &ldquo;{query}&rdquo;.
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
                  className={`relative flex w-full items-center justify-between gap-3 rounded-[var(--radius-sm)] px-3 py-2 text-left text-[13px] transition-colors ${
                    isSelected
                      ? "bg-[var(--lf-surface-active)] text-[var(--foreground)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {isSelected && (
                    <span
                      className="absolute inset-y-1.5 left-0 w-0.5 rounded-full bg-[var(--accent)]"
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
                      <span className="lf-mono hidden truncate text-[11px] text-[var(--muted-foreground)] sm:inline">
                        {item.hint}
                      </span>
                    )}
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    <span className="lf-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                      {item.section}
                    </span>
                    {item.shortcut && (
                      <kbd className="lf-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] text-[var(--foreground)]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="lf-mono flex items-center justify-between border-t border-[var(--border)] bg-[var(--lf-gutter)] px-4 py-2 text-[10px] text-[var(--muted-foreground)]">
          <span>↑↓ Navigate · ↵ Execute · Esc Clear/Close</span>
          <span className="tabular-nums">{filtered.length} commands</span>
        </div>
      </div>
    </div>
  );
}
