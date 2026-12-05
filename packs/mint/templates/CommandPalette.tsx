"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  Code,
  Lightning,
  MagnifyingGlass,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";

export interface MintCommandItem {
  id: string;
  label: string;
  group: "Guide" | "Endpoint" | "SDK" | "Action";
  shortcut?: string;
}

const DEFAULT_COMMANDS: MintCommandItem[] = [
  { id: "quickstart", label: "Quickstart · Authenticate with Bearer Tokens", group: "Guide", shortcut: "G" },
  { id: "post-webhooks", label: "POST /v2/workspaces/{id}/webhooks", group: "Endpoint", shortcut: "W" },
  { id: "get-events", label: "GET /v2/events · Keyset Token Pagination", group: "Endpoint", shortcut: "E" },
  { id: "ts-sdk", label: "TypeScript SDK · Typed Webhook Verification", group: "SDK", shortcut: "T" },
  { id: "toggle-theme", label: "Toggle Light Drafting Sheet / Dark Pine-Slate", group: "Action", shortcut: "D" },
];

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: MintCommandItem[];
  onSelect?: (id: string) => void;
}

/**
 * Keyboard-navigable Mint Developer Docs Cmd/Ctrl+K command palette supporting
 * ArrowUp/ArrowDown/Enter and nested Escape (clears search query before closing dialog).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  onSelect,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);

  const filtered = items.filter((item) =>
    `${item.label} ${item.group}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const clampedIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        if (query.trim().length > 0) {
          setQuery("");
          setActiveIdx(0);
        } else {
          onClose();
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => Math.min(Math.max(0, filtered.length - 1), i + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter" && filtered[clampedIdx]) {
        e.preventDefault();
        onSelect?.(filtered[clampedIdx].id);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, filtered, clampedIdx, onSelect, query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search documentation, API endpoints, and SDK references"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4 pt-20 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="mt-callout-enter w-full max-w-lg overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--mt-shadow-dialog)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-3.5 py-3">
          <MagnifyingGlass className="h-4 w-4 text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            aria-label="Search guides, REST endpoints, or SDK commands"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Search guides, REST endpoints, or SDK commands..."
            className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close documentation search"
            onClick={onClose}
            className="rounded-[var(--radius-btn)] p-1 text-[var(--muted-foreground)] hover:bg-[var(--mt-surface-hover)] hover:text-[var(--foreground)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div
          className="max-h-72 overflow-y-auto p-1.5 space-y-0.5"
          role="listbox"
          aria-label="Matching documentation results"
        >
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No matching guides, schemas, or endpoints.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === clampedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    onSelect?.(item.id);
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-[var(--radius-btn)] px-3 py-2 text-left text-xs transition-colors ${
                    selected
                      ? "bg-[var(--mt-surface-active)] text-[var(--mt-emerald-deep)] font-semibold"
                      : "text-[var(--foreground)] hover:bg-[var(--mt-surface-hover)]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5 min-w-0">
                    {item.group === "Guide" ? (
                      <BookOpen className="h-3.5 w-3.5 shrink-0 text-[var(--mt-emerald-deep)]" aria-hidden="true" />
                    ) : item.group === "Endpoint" ? (
                      <TerminalWindow className="h-3.5 w-3.5 shrink-0 text-[var(--mt-sky-deep)]" aria-hidden="true" />
                    ) : item.group === "SDK" ? (
                      <Code className="h-3.5 w-3.5 shrink-0 text-[var(--patch-color)]" aria-hidden="true" />
                    ) : (
                      <Lightning className="h-3.5 w-3.5 shrink-0 text-[var(--warning)]" aria-hidden="true" />
                    )}
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.shortcut && (
                    <kbd className="mt-mono shrink-0 rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
                      {item.shortcut}
                    </kbd>
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[10px] text-[var(--muted-foreground)]">
          <span>↑↓ Navigate · ↵ Open</span>
          <span>Esc {query ? "Clear" : "Close"}</span>
        </div>
      </div>
    </div>
  );
}
