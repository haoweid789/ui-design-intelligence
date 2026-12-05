"use client";

import { useEffect, useRef, useState } from "react";
import {
  Compass,
  Gauge,
  MagnifyingGlass,
  Pulse,
  RocketLaunch,
  SlidersHorizontal,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";

export interface CommandAction {
  id: string;
  label: string;
  group: "Mission" | "Vehicle" | "Telemetry" | "System";
  shortcut?: string;
  detail?: string;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items?: CommandAction[];
  onSelect?: (id: string) => void;
}

const DEFAULT_COMMANDS: CommandAction[] = [
  {
    id: "cmd-mission-nst14",
    label: "Inspect Mission NST-14 · Orbital Trajectory",
    group: "Mission",
    shortcut: "G M",
    detail: "T-00:14:22",
  },
  {
    id: "cmd-vehicle-gtr",
    label: "Configure Kestrel GT-R · Tri-Motor Spec",
    group: "Vehicle",
    shortcut: "G C",
    detail: "1.98 S",
  },
  {
    id: "cmd-telemetry-pad39b",
    label: "Open Pad 39B Downlink · Chamber Pressure",
    group: "Telemetry",
    shortcut: "G T",
    detail: "10 HZ",
  },
  {
    id: "cmd-units-toggle",
    label: "Toggle Telemetry Units · Metric / Imperial",
    group: "System",
    shortcut: "U T",
    detail: "SI / IMP",
  },
  {
    id: "cmd-theme-toggle",
    label: "Switch Display Mode · Cinema Dark / Daylight Hangar",
    group: "System",
    shortcut: "D M",
    detail: "THEME",
  },
];

function CommandGroupIcon({ group }: { group: CommandAction["group"] }) {
  if (group === "Mission") {
    return (
      <RocketLaunch className="h-3.5 w-3.5 shrink-0 text-[var(--ax-crimson-text)]" aria-hidden="true" />
    );
  }
  if (group === "Vehicle") {
    return <Gauge className="h-3.5 w-3.5 shrink-0 text-[var(--highlight)]" aria-hidden="true" />;
  }
  if (group === "Telemetry") {
    return <Pulse className="h-3.5 w-3.5 shrink-0 text-[var(--ax-cyan)]" aria-hidden="true" />;
  }
  return (
    <SlidersHorizontal
      className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]"
      aria-hidden="true"
    />
  );
}

/**
 * Keyboard-first Apex ⌘K / Ctrl+K flight & mobility command palette with
 * ArrowUp/ArrowDown/Enter traversal and nested-safe Escape capture.
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  onSelect,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = items.filter((item) =>
    `${item.label} ${item.group} ${item.detail ?? ""}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  const clampedIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));

  useEffect(() => {
    if (!open) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((idx) => (filtered.length > 0 ? (idx + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((idx) =>
          filtered.length > 0 ? (idx - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === "Enter" && filtered[clampedIdx]) {
        e.preventDefault();
        onSelect?.(filtered[clampedIdx].id);
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown, true);
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      prevFocused?.focus?.();
    };
  }, [open, onClose, filtered, clampedIdx, onSelect]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Flight telemetry command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] p-4 pt-20"
      onClick={onClose}
    >
      <div
        className="ax-stage-curtain w-full max-w-lg overflow-hidden rounded-[var(--radius-overlay)] border border-[var(--ax-border-strong)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--ax-shadow-overlay)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
          <MagnifyingGlass
            className="h-4 w-4 shrink-0 text-[var(--ax-crimson-text)]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            aria-label="Search missions, vehicles, telemetry streams, or settings"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Jump to mission ID, vehicle trim, or telemetry control..."
            className="w-full bg-transparent font-mono text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close command palette"
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--ax-border-strong)] hover:text-[var(--foreground)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-1.5 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="p-8 text-center font-mono text-xs text-[var(--muted-foreground)]">
              <TerminalWindow
                className="mx-auto mb-2.5 h-5 w-5 text-[var(--muted-foreground)]"
                aria-hidden="true"
              />
              <div>NO MATCHING TELEMETRY TARGETS FOR &ldquo;{query.toUpperCase()}&rdquo;</div>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === clampedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    onSelect?.(item.id);
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius)] px-3 py-2.5 text-left text-xs transition-colors ${
                    selected
                      ? "border-l-2 border-[var(--accent)] bg-[var(--accent-wash)] font-medium text-[var(--foreground)]"
                      : "border-l-2 border-transparent text-[var(--foreground)] hover:bg-[var(--surface)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <CommandGroupIcon group={item.group} />
                    <span className="truncate">{item.label}</span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    {item.detail && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)] tabular-nums">
                        {item.detail}
                      </span>
                    )}
                    {item.shortcut && (
                      <kbd className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--ax-surface-3)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--foreground)]">
                        {item.shortcut}
                      </kbd>
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--app-bg)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--muted-foreground)]">
          <span className="inline-flex items-center gap-1.5">
            <Compass className="h-3 w-3" aria-hidden="true" />
            <span>↑↓ Navigate · Enter Execute</span>
          </span>
          <span>ESC Close</span>
        </div>
      </div>
    </div>
  );
}
