"use client";

import { useEffect, useRef, useState } from "react";
import {
  Archive,
  Clock,
  Hash,
  MagnifyingGlass,
  PencilSimple,
  SlidersHorizontal,
  Tray,
  VideoCamera,
} from "@phosphor-icons/react";

export interface VelocityCommandItem {
  id: string;
  label: string;
  section: string;
  shortcut?: string;
  onSelect?: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: VelocityCommandItem[];
}

const DEFAULT_COMMANDS: VelocityCommandItem[] = [
  { id: "compose-message", label: "Compose new message", shortcut: "C", section: "Actions" },
  { id: "record-clip", label: "Record async video-thread clip", shortcut: "⇧⌘R", section: "Actions" },
  { id: "archive-current", label: "Mark conversation done", shortcut: "E", section: "Triage" },
  { id: "snooze-tomorrow", label: "Snooze until tomorrow 09:00", shortcut: "H", section: "Triage" },
  { id: "jump-priority", label: "Jump to Priority split inbox", shortcut: "G I", section: "Navigation" },
  { id: "jump-release-ops", label: "Open #release-ops channel", shortcut: "G C", section: "Navigation" },
  { id: "open-preferences", label: "Open keyboard & split settings", shortcut: ",", section: "Preferences" },
];

function commandIconFor(id: string) {
  if (id.includes("compose")) return PencilSimple;
  if (id.includes("clip")) return VideoCamera;
  if (id.includes("archive")) return Archive;
  if (id.includes("snooze")) return Clock;
  if (id.includes("channel") || id.includes("ops")) return Hash;
  if (id.includes("pref") || id.includes("setting")) return SlidersHorizontal;
  return Tray;
}

export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const filtered = items.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.label.toLowerCase().includes(q) ||
      item.section.toLowerCase().includes(q)
    );
  });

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
      aria-label="Velocity command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[13vh] backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="iz-cmdk-pop iz-panel-elevated w-full max-w-[560px] overflow-hidden rounded-[var(--radius-lg)] text-[var(--popover-foreground)]"
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-3.5 py-2.5">
          <MagnifyingGlass
            className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]"
            weight="regular"
            aria-hidden="true"
          />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, channel, or shortcut..."
            aria-label="Search commands"
            className="w-full bg-transparent text-[13px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none"
          />
          <kbd className="iz-kbd rounded-[4px] border border-[var(--input)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
            ESC
          </kbd>
        </div>

        <div
          className="max-h-[320px] overflow-y-auto p-1.5"
          role="listbox"
          aria-label="Available commands"
        >
          {filtered.length === 0 ? (
            <div className="px-3 py-6 text-center text-xs text-[var(--muted-foreground)]">
              No matching commands or channels.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = commandIconFor(item.id);
              const selected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    item.onSelect?.();
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between rounded-[6px] px-2.5 py-2 text-left text-[13px] transition-colors ${
                    selected
                      ? "bg-[var(--iz-violet-wash)] text-[var(--foreground)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        selected ? "text-[var(--iz-violet-ink)]" : "text-[var(--muted-foreground)]"
                      }`}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span className="truncate font-medium">{item.label}</span>
                    <span className="hidden font-mono text-[10px] text-[var(--muted-foreground)] sm:inline">
                      {item.section}
                    </span>
                  </span>
                  {item.shortcut && (
                    <kbd className="iz-kbd shrink-0 rounded-[4px] border border-[var(--input)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--foreground)]">
                      {item.shortcut}
                    </kbd>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
