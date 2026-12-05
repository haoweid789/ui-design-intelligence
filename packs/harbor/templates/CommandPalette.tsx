"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowsClockwise,
  CloudArrowDown,
  Cube,
  GearSix,
  HardDrives,
  MagnifyingGlass,
  Stack,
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
    id: "pull-oci-image",
    label: "Pull signed OCI image",
    section: "Registry",
    shortcut: "P I",
    hint: "northstar/api-gateway:2.14.0",
  },
  {
    id: "inspect-image-layers",
    label: "Inspect image layer breakdown",
    section: "Images",
    shortcut: "G L",
    hint: "148.4 MB · 94.2% cache hit",
  },
  {
    id: "compose-up-stack",
    label: "Compose up local core stack",
    section: "Compose",
    shortcut: "C U",
    hint: "northstar-core-stack.yaml",
  },
  {
    id: "prune-build-cache",
    label: "Prune dangling build cache layers",
    section: "Cache",
    shortcut: "B P",
    hint: "Reclaim 4.6 GB",
  },
  {
    id: "restart-container",
    label: "Restart edge-proxy container",
    section: "Containers",
    shortcut: "R C",
    hint: "0.0.0.0:8080->8080/tcp",
  },
  {
    id: "open-engine-settings",
    label: "Open engine & registry settings",
    section: "Settings",
    shortcut: "G S",
    hint: "local-engine · linux/arm64",
  },
];

/**
 * Harbor global Cmd/Ctrl+K container runtime command palette.
 * Features panel-crisp-open entrance, ArrowUp/ArrowDown keyboard navigation,
 * Enter execution, and nested Escape (first clears non-empty query, second
 * closes modal and restores trigger focus).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Search containers, OCI images, Compose stacks, or engine actions...",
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
    if (id.includes("pull")) return CloudArrowDown;
    if (id.includes("layer")) return Stack;
    if (id.includes("compose")) return Cube;
    if (id.includes("cache")) return HardDrives;
    if (id.includes("restart")) return ArrowsClockwise;
    if (id.includes("settings")) return GearSix;
    return TerminalWindow;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Harbor runtime command palette"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      style={{ backgroundColor: "var(--backdrop)" }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="hb-panel-open w-full max-w-[580px] overflow-hidden rounded-[var(--radius)] border border-[var(--input)] bg-[var(--popover)] text-[var(--popover-foreground)]"
        style={{ boxShadow: "var(--hb-shadow-panel)" }}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-3.5 py-3">
          <MagnifyingGlass
            className="h-4 w-4 shrink-0 text-[var(--primary)]"
            weight="regular"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            aria-label="Filter Harbor runtime commands"
            className="w-full bg-transparent text-[13px] text-[var(--foreground)] placeholder:text-[var(--hb-faint)] outline-none"
          />
          <kbd className="hb-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
            ESC
          </kbd>
        </div>

        <div
          className="max-h-[330px] overflow-y-auto p-1.5"
          role="listbox"
          aria-label="Available Harbor commands"
        >
          {filtered.length === 0 ? (
            <div className="hb-mono px-3 py-8 text-center text-xs text-[var(--muted-foreground)]">
              No Harbor commands matching &ldquo;{query}&rdquo;.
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
                      ? "bg-[var(--hb-surface-active)] text-[var(--foreground)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--hb-surface-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {isSelected && (
                    <span
                      className="absolute inset-y-1.5 left-0 w-0.5 rounded-[var(--radius-xs)] bg-[var(--primary)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="flex min-w-0 items-center gap-2.5 pl-1">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? "text-[var(--primary)]" : "text-[var(--muted-foreground)]"
                      }`}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span className="truncate font-medium">{item.label}</span>
                    {item.hint && (
                      <span className="hb-mono hidden truncate text-[11px] text-[var(--muted-foreground)] sm:inline">
                        {item.hint}
                      </span>
                    )}
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    <span className="hb-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                      {item.section}
                    </span>
                    {item.shortcut && (
                      <kbd className="hb-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] text-[var(--foreground)]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="hb-mono flex items-center justify-between border-t border-[var(--border)] bg-[var(--muted)] px-3.5 py-2 text-[10px] text-[var(--muted-foreground)]">
          <span>↑↓ Navigate · ↵ Run · Esc Clear/Close</span>
          <span>{filtered.length} actions</span>
        </div>
      </div>
    </div>
  );
}
