"use client";

import { useEffect, useState } from "react";
import {
  MagnifyingGlass,
  MusicNote,
  Play,
  SlidersHorizontal,
  Waveform,
  X,
} from "@phosphor-icons/react";

export interface TempoCommandItem {
  id: string;
  label: string;
  group: "Track" | "Stems" | "Room" | "Action";
  shortcut?: string;
}

const DEFAULT_COMMANDS: TempoCommandItem[] = [
  { id: "play-midnight", label: "Play Midnight Tape Loop · Vesper & Northstar", group: "Track", shortcut: "P" },
  { id: "isolate-vocals", label: "Isolate Vocal Stem Channel (48 kHz)", group: "Stems", shortcut: "V" },
  { id: "open-queue", label: "Jump to Active Listening Queue", group: "Room", shortcut: "Q" },
  { id: "normalize-lufs", label: "Toggle -14.0 LUFS Loudness Target", group: "Action", shortcut: "L" },
  { id: "export-flac", label: "Export 24-bit Lossless Stems", group: "Action", shortcut: "E" },
];

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: TempoCommandItem[];
  onSelect?: (id: string) => void;
}

/**
 * Keyboard-navigable Tempo Audio Studio ⌘K command palette supporting
 * ArrowUp/ArrowDown/Enter and nested Escape (clears filter query before closing).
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
      aria-label="Search tracks, stems, or studio commands"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] backdrop-blur-xs p-4 pt-20 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="tm-cover-enter w-full max-w-md overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--tm-shadow-dialog)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-3.5 py-3">
          <MagnifyingGlass className="h-4 w-4 text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            aria-label="Jump to track, stem room, or studio action"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Jump to track, stem room, or studio action..."
            className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close command palette"
            onClick={onClose}
            className="rounded-full p-1 text-[var(--muted-foreground)] hover:bg-[var(--tm-surface-hover)] hover:text-[var(--foreground)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-64 overflow-y-auto p-1.5 space-y-0.5" role="listbox" aria-label="Matching studio commands">
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No matching tracks or studio actions.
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
                      ? "bg-[var(--accent-wash)] text-[var(--foreground)] font-semibold"
                      : "text-[var(--foreground)] hover:bg-[var(--tm-surface-hover)]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5 min-w-0">
                    {item.group === "Track" ? (
                      <Play className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" weight="fill" aria-hidden="true" />
                    ) : item.group === "Stems" ? (
                      <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-[var(--chart-5)]" aria-hidden="true" />
                    ) : item.group === "Room" ? (
                      <MusicNote className="h-3.5 w-3.5 shrink-0 text-[var(--info)]" aria-hidden="true" />
                    ) : (
                      <Waveform className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                    )}
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.shortcut && (
                    <kbd className="shrink-0 rounded border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                      {item.shortcut}
                    </kbd>
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] px-3.5 py-2 font-mono text-[10px] text-[var(--muted-foreground)]">
          <span>↑↓ Navigate · ↵ Run</span>
          <span>Esc {query ? "Clear" : "Close"}</span>
        </div>
      </div>
    </div>
  );
}
