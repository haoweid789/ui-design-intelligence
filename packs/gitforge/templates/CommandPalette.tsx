"use client";

import { useEffect, useRef, useState } from "react";
import {
  FileCode,
  GitBranch,
  GitPullRequest,
  MagnifyingGlass,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "@phosphor-icons/react";

export interface GitforgeCommandItem {
  id: string;
  label: string;
  group: "Pull Requests" | "Branches" | "Files" | "Pipelines" | "Workspace";
  shortcut?: string;
}

const DEFAULT_COMMANDS: GitforgeCommandItem[] = [
  { id: "pr-418", label: "#418 Atomic pool drain & lock guard", group: "Pull Requests", shortcut: "↵" },
  { id: "pr-412", label: "#412 Enforce SLSA-L3 SBOM attestation", group: "Pull Requests" },
  { id: "branch-mig", label: "feat/zero-downtime-migrations (9f4a2e1)", group: "Branches" },
  { id: "file-drain", label: "pkg/pool/drain.go", group: "Files", shortcut: "G F" },
  { id: "pipe-sast", label: "Re-run failed DevSecOps checks", group: "Pipelines", shortcut: "R" },
  { id: "toggle-theme", label: "Toggle Light / Pure-Black Dark polarity", group: "Workspace", shortcut: "⌘ \\" },
];

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: GitforgeCommandItem[];
  onSelect?: (id: string) => void;
}

/**
 * Keyboard-first Gitforge ⌘K repository switcher supporting ArrowUp/ArrowDown/Enter,
 * focus restoration to the triggering control, and nested Escape (clears non-empty
 * query first before closing the dialog).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  onSelect,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const filtered = items.filter((item) =>
    `${item.label} ${item.group}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const clampedIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));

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
        e.stopPropagation();
        if (query.trim().length > 0) {
          setQuery("");
          setActiveIdx(0);
        } else {
          onClose();
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((idx) => Math.min(Math.max(0, filtered.length - 1), idx + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((idx) => Math.max(0, idx - 1));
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
      aria-label="Gitforge repository command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-20 backdrop-blur-xs sm:pt-24"
      onClick={onClose}
    >
      <div
        className="gf-panel-fade w-full max-w-[540px] overflow-hidden rounded-[var(--radius-md)] border border-[var(--gf-border-strong)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--gf-shadow-palette)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-3.5 py-2.5">
          <MagnifyingGlass className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Jump to pull request, branch, file, or check..."
            aria-label="Search repositories, pull requests, files, and checks"
            className="w-full bg-transparent font-mono text-[12.5px] text-[var(--foreground)] placeholder:text-[var(--gf-faint)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-[var(--radius-xs)] p-1 text-[var(--muted-foreground)] hover:bg-[var(--gf-surface-hover)] hover:text-[var(--foreground)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div
          className="max-h-72 space-y-0.5 overflow-y-auto p-1.5"
          role="listbox"
          aria-label="Repository search results"
        >
          {filtered.length === 0 ? (
            <div className="px-4 py-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No matches for &quot;{query}&quot;. Press Esc to clear.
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
                  className={`flex w-full items-center justify-between gap-2 rounded-[var(--radius)] px-2.5 py-2 text-left text-[12.5px] transition-colors ${
                    selected
                      ? "bg-[var(--accent-wash)] font-semibold text-[var(--foreground)]"
                      : "text-[var(--foreground)] hover:bg-[var(--gf-surface-hover)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    {item.group === "Pull Requests" ? (
                      <GitPullRequest className="h-3.5 w-3.5 shrink-0 text-[var(--success)]" weight="bold" aria-hidden="true" />
                    ) : item.group === "Branches" ? (
                      <GitBranch className="h-3.5 w-3.5 shrink-0 text-[var(--gf-link)]" aria-hidden="true" />
                    ) : item.group === "Files" ? (
                      <FileCode className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
                    ) : item.group === "Pipelines" ? (
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--gf-purple)]" aria-hidden="true" />
                    ) : (
                      <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
                    )}
                    <span className="gf-mono truncate">{item.label}</span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    <span className="hidden font-mono text-[10px] text-[var(--muted-foreground)] sm:inline">
                      {item.group}
                    </span>
                    {item.shortcut && (
                      <kbd className="rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[10.5px] text-[var(--muted-foreground)]">
          <span>↑↓ Navigate · ↵ Select</span>
          <span>Esc {query ? "Clear query" : "Close"}</span>
        </div>
      </div>
    </div>
  );
}
