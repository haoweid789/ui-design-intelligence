"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Code,
  Gauge,
  GearSix,
  Lightning,
  MagnifyingGlass,
  Package,
  TerminalWindow,
} from "@phosphor-icons/react";

export interface CommandItem {
  id: string;
  label: string;
  shortcut?: string;
  section: string;
  onSelect?: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: CommandItem[];
}

const DEFAULT_COMMANDS: CommandItem[] = [
  { id: "hmr-benchmarks", label: "Jump to HMR Benchmark Arena", shortcut: "G B", section: "Workspace" },
  { id: "guide-start", label: "Open Getting Started Guide", shortcut: "G D", section: "Docs" },
  { id: "copy-cli", label: "Copy pnpm create spark@latest", shortcut: "C I", section: "CLI" },
  { id: "module-edge", label: "Inspect @spark/edge-ssr module", shortcut: "G M", section: "Modules" },
  { id: "config-ref", label: "View spark.config.ts reference", shortcut: "G C", section: "Docs" },
  { id: "compiler-settings", label: "Open Compiler & Theme Settings", shortcut: "G S", section: "Workspace" },
];

function iconFor(id: string) {
  if (id.includes("hmr")) return Gauge;
  if (id.includes("cli")) return TerminalWindow;
  if (id.includes("module")) return Package;
  if (id.includes("config")) return Code;
  if (id.includes("setting")) return GearSix;
  if (id.includes("guide")) return BookOpen;
  return Lightning;
}

export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const filtered = items.filter(
    (item) =>
      item.label.toLowerCase().includes(query.trim().toLowerCase()) ||
      item.section.toLowerCase().includes(query.trim().toLowerCase())
  );

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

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
        e.preventDefault();
        e.stopPropagation();
        onClose();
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
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, activeIdx, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Spark command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] px-4 pt-[13vh] backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="sp-pill-snap sp-cell-glow w-full max-w-[560px] overflow-hidden rounded-[var(--radius)] border border-[var(--input)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--sp-shadow-overlay)]"
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <MagnifyingGlass
            className="h-4 w-4 text-[var(--sp-mint-text)]"
            weight="regular"
            aria-hidden="true"
          />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search docs, config options, or CLI commands..."
            aria-label="Search docs and commands"
            className="w-full bg-transparent text-[13px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none"
          />
          <kbd className="sp-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
            ESC
          </kbd>
        </div>

        <div
          className="max-h-[320px] overflow-y-auto p-1.5"
          role="listbox"
          aria-label="Command results"
        >
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs text-[var(--muted-foreground)]">
              No matching docs or commands found.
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
                  className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-left text-[13px] transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[var(--sp-mint-wash)] text-[var(--foreground)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? "text-[var(--sp-mint-text)]" : "text-[var(--muted-foreground)]"
                      }`}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span className="truncate font-medium">{item.label}</span>
                  </span>
                  <span className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] text-[var(--sp-faint)]">{item.section}</span>
                    {item.shortcut ? (
                      <kbd className="sp-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
                        {item.shortcut}
                      </kbd>
                    ) : null}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
