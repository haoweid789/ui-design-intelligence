"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  GearSix,
  Globe,
  MagnifyingGlass,
  Microphone,
  SlidersHorizontal,
  Waveform,
  X,
} from "@phosphor-icons/react";

export interface StudioCommandItem {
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
  items?: StudioCommandItem[];
  placeholder?: string;
}

const DEFAULT_COMMANDS: StudioCommandItem[] = [
  {
    id: "open-voice-lab",
    label: "Open Voice Lab & Timbre Controls",
    group: "Studio",
    shortcut: "G L",
    metaText: "Stability · Clarity · Pace",
  },
  {
    id: "voice-clara",
    label: "Load persona Clara (Narrator · Warm Studio EN)",
    group: "Voices",
    shortcut: "V 1",
    metaText: "118 ms TTFB",
  },
  {
    id: "voice-kenji",
    label: "Load persona Kenji (Multilingual · 29 Languages)",
    group: "Voices",
    shortcut: "V 4",
    metaText: "132 ms TTFB",
  },
  {
    id: "open-generations",
    label: "Inspect Generations archive & audio waveforms",
    group: "Archive",
    shortcut: "G G",
    metaText: "48.0 kHz PCM",
  },
  {
    id: "open-settings",
    label: "Switch sample rate (44.1 kHz / 48 kHz) or studio mode",
    group: "Settings",
    shortcut: "G S",
    metaText: "Applies live",
  },
  {
    id: "open-docs",
    label: "Copy streaming speech API snippet",
    group: "Docs",
    shortcut: "G D",
    metaText: "api.synthesizer.example.com",
  },
];

/**
 * Synthesizer global Cmd/Ctrl+K voice studio palette.
 * Supports ArrowUp/ArrowDown wrap navigation, Enter execution, and nested Escape
 * (first press clears active query via stopPropagation; second press closes & restores focus).
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  placeholder = "Jump to a voice persona, screen, or audio setting...",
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
    if (id.includes("lab")) return SlidersHorizontal;
    if (id.includes("kenji")) return Globe;
    if (id.includes("voice")) return Microphone;
    if (id.includes("settings")) return GearSix;
    if (id.includes("docs")) return BookOpen;
    return Waveform;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20"
      style={{ backgroundColor: "var(--backdrop)" }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Synthesizer command palette"
        className="w-full max-w-xl overflow-hidden rounded-[var(--radius-lg)] border"
        style={{
          backgroundColor: "var(--popover)",
          borderColor: "var(--sy-border-strong)",
          boxShadow: "var(--sy-shadow-drawer)",
        }}
      >
        <div
          className="flex items-center gap-3 border-b px-4 py-3"
          style={{ borderColor: "var(--border)" }}
        >
          <MagnifyingGlass size={18} style={{ color: "var(--muted-foreground)" }} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: "var(--foreground)" }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full"
            style={{ color: "var(--muted-foreground)" }}
          >
            <X size={14} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="p-6 text-center text-sm" style={{ color: "var(--muted-foreground)" }}>
              No matching studio commands for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const Icon = iconFor(item.id);
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    item.onSelect?.();
                    onClose();
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-left text-sm transition-colors"
                  style={{
                    backgroundColor: isActive ? "var(--sy-surface-active)" : "transparent",
                    color: isActive ? "var(--foreground)" : "var(--sy-ink-secondary)",
                  }}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      size={15}
                      style={{ color: isActive ? "var(--highlight)" : "var(--muted-foreground)" }}
                      aria-hidden="true"
                    />
                    <span className="truncate font-medium">{item.label}</span>
                  </span>
                  <span className="sy-mono flex items-center gap-2 text-[11px] shrink-0" style={{ color: "var(--muted-foreground)" }}>
                    {item.metaText && <span>{item.metaText}</span>}
                    {item.shortcut && (
                      <kbd
                        className="rounded px-1.5 py-0.5 text-[10px]"
                        style={{
                          backgroundColor: "var(--sy-panel-inset)",
                          color: "var(--foreground)",
                        }}
                      >
                        {item.shortcut}
                      </kbd>
                    )}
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
