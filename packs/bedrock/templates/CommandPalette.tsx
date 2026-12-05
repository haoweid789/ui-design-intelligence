"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Cube,
  GearSix,
  GitDiff,
  HardDrives,
  MagnifyingGlass,
  ShieldCheck,
} from "@phosphor-icons/react";

export interface InfraCommandItem {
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
  items?: InfraCommandItem[];
  placeholder?: string;
}

const DEFAULT_COMMANDS: InfraCommandItem[] = [
  {
    id: "plan-diff",
    label: "Review active plan diff (+4 add / ~2 change / -0 destroy)",
    group: "Plans",
    shortcut: "G P",
    metaText: "run-9418 · kestrel-prod-net",
  },
  {
    id: "drift-scan",
    label: "Trigger multi-cloud drift detection across workspaces",
    group: "Governance",
    shortcut: "D C",
    metaText: "3 providers · 1,248 resources",
  },
  {
    id: "state-ledger",
    label: "Inspect serialized remote state ledger & lock digests",
    group: "State",
    shortcut: "G S",
    metaText: "Serial ST-884",
  },
  {
    id: "settings-carbon",
    label: "Toggle Dark Carbon theme & strict drift alerts",
    group: "Settings",
    shortcut: "G T",
    metaText: "Immediate token switch",
  },
  {
    id: "docs-cli",
    label: "Open declarative IaC CLI quickstart reference",
    group: "Docs",
    shortcut: "G D",
    metaText: "bedrock plan / apply",
  },
];

/**
 * Bedrock global Cmd/Ctrl+K infrastructure command palette with strict 0px geometry,
 * keyboard wrap navigation, and capture-phase nested Escape.
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Search workspaces, module plans, drift checks, or CLI docs...",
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
    if (id.includes("plan")) return GitDiff;
    if (id.includes("drift")) return ShieldCheck;
    if (id.includes("state")) return HardDrives;
    if (id.includes("set")) return GearSix;
    if (id.includes("doc")) return BookOpen;
    return Cube;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bedrock infrastructure command palette"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      style={{ backgroundColor: "var(--backdrop)" }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[600px] rounded-none border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)]"
        style={{ boxShadow: "var(--bd-shadow-drawer)" }}
      >
        <div className="flex items-center gap-2.5 border-b-2 border-[var(--primary)] bg-[var(--surface)] px-4 py-3">
          <MagnifyingGlass size={15} weight="bold" className="shrink-0 text-[var(--primary)]" aria-hidden="true" />
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded={true}
            aria-controls="bedrock-command-listbox"
            aria-label="Search Bedrock workspaces and actions"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-transparent text-[13.5px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none"
          />
          <kbd className="bd-mono rounded-none border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
            ESC
          </kbd>
        </div>

        <div
          id="bedrock-command-listbox"
          role="listbox"
          aria-label="Matching Bedrock commands"
          className="max-h-[340px] divide-y divide-[var(--border)] overflow-y-auto"
        >
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-[13px]">
              <p className="font-semibold text-[var(--foreground)]">
                No actions matching &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-[12px] text-[var(--muted-foreground)]">
                Press Escape to clear query or search &ldquo;plan&rdquo;, &ldquo;drift&rdquo;, or &ldquo;state&rdquo;.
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
                  className={`flex w-full items-center justify-between gap-3 rounded-none px-4 py-3 text-left text-[13px] transition-colors ${
                    isSelected
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "bg-[var(--popover)] text-[var(--foreground)] hover:bg-[var(--surface)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon size={15} weight="regular" className="shrink-0" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{item.label}</span>
                      {item.metaText && (
                        <span className="bd-mono block truncate text-[11px] opacity-80">
                          {item.metaText}
                        </span>
                      )}
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    <span className="bd-mono hidden text-[10px] uppercase opacity-80 sm:inline">
                      {item.group}
                    </span>
                    {item.shortcut && (
                      <kbd className="bd-mono rounded-none border border-current px-1.5 py-0.5 text-[10px]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="bd-mono flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[10px] text-[var(--muted-foreground)]">
          <span>↑↓ Navigate · ↵ Run · Esc Clear / Close</span>
          <span>{filtered.length} commands</span>
        </div>
      </div>
    </div>
  );
}
