"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ChartBar,
  GearSix,
  MagnifyingGlass,
} from "@phosphor-icons/react";

export interface AdvisoryCommandItem {
  id: string;
  label: string;
  group: string;
  metaText?: string;
  shortcut?: string;
  onSelect?: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: AdvisoryCommandItem[];
  placeholder?: string;
}

const DEFAULT_COMMANDS: AdvisoryCommandItem[] = [
  {
    id: "open-briefings",
    label: "Open Q4 Sector Forecast Workbench",
    group: "Briefings",
    metaText: "Energy · Banking · Logistics · Healthcare",
    shortcut: "G B",
  },
  {
    id: "open-research",
    label: "Search Executive Research Publications",
    group: "Research",
    metaText: "8 peer-reviewed partner monographs",
    shortcut: "G R",
  },
  {
    id: "open-engagements",
    label: "Estimate Boardroom Retainer Scope",
    group: "Engagements",
    metaText: "USD / EUR quarterly models",
    shortcut: "G E",
  },
  {
    id: "open-settings",
    label: "Configure Display Currency & Footnote Indices",
    group: "Settings",
    metaText: "Propagates live to Briefings & Research",
    shortcut: "G S",
  },
  {
    id: "open-docs",
    label: "Inspect Skill Pack Methodology & Tokens",
    group: "Docs",
    metaText: "27 UTF-8 files · WCAG 2.2 AA",
    shortcut: "G D",
  },
];

/**
 * Advisory sharp 0px global Cmd/Ctrl+K command palette with ArrowUp/ArrowDown wrap
 * navigation, Enter execution, and nested Escape (clears query first, then closes).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Jump to briefings, practice research, engagements, or settings...",
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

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
      const frame = window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }
    previousFocusRef.current?.focus();
    return undefined;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        if (query.trim().length > 0) {
          setQuery("");
          return;
        }
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIdx((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIdx((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (event.key === "Enter" && filtered[activeIdx]) {
        event.preventDefault();
        filtered[activeIdx].onSelect?.();
        onClose();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, query, filtered, activeIdx, onClose]);

  if (!open) return null;

  function renderIcon(group: string) {
    if (group === "Briefings") return <ChartBar size={15} aria-hidden="true" />;
    if (group === "Research") return <BookOpen size={15} aria-hidden="true" />;
    if (group === "Settings") return <GearSix size={15} aria-hidden="true" />;
    return <Briefcase size={15} aria-hidden="true" />;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20"
      style={{ backgroundColor: "var(--av-backdrop)" }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Executive command palette"
        className="w-full max-w-xl rounded-none border"
        style={{
          backgroundColor: "var(--popover)",
          borderColor: "var(--border-strong)",
          color: "var(--popover-foreground)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3.5"
          style={{ borderColor: "var(--border)" }}
        >
          <MagnifyingGlass size={16} style={{ color: "var(--primary)" }} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            aria-label="Command palette search"
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: "var(--foreground)" }}
          />
          <kbd
            className="av-mono border px-1.5 py-0.5 text-[10px]"
            style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}
          >
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2" role="listbox" aria-label="Available commands">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm" style={{ color: "var(--muted-foreground)" }}>
              No matching commands. Press Escape to clear query.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    item.onSelect?.();
                    onClose();
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-none border-l-2 px-3 py-2.5 text-left transition-colors"
                  style={{
                    borderLeftColor: active ? "var(--primary)" : "transparent",
                    backgroundColor: active ? "var(--surface)" : "transparent",
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span style={{ color: active ? "var(--primary)" : "var(--muted-foreground)" }}>
                      {renderIcon(item.group)}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium" style={{ color: "var(--foreground)" }}>
                        {item.label}
                      </div>
                      {item.metaText && (
                        <div className="truncate text-xs" style={{ color: "var(--muted-foreground)" }}>
                          {item.metaText}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {item.shortcut && (
                      <span className="av-mono text-[11px]" style={{ color: "var(--muted-foreground)" }}>
                        {item.shortcut}
                      </span>
                    )}
                    <ArrowRight size={13} style={{ color: active ? "var(--primary)" : "var(--muted-foreground)" }} aria-hidden="true" />
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
