"use client";

import { useEffect, useRef, useState } from "react";
import { GameController, MagnifyingGlass, X } from "@phosphor-icons/react";

const SAMPLE_GAMES = [
  { id: "orbit-drift", title: "Orbit Drift Turbo", genre: "Racing", players: "2,840" },
  { id: "hexa-siege", title: "Hexa Siege .IO", genre: ".IO Strategy", players: "3,180" },
  { id: "prism-shift", title: "Prism Shift Logic", genre: "Puzzle", players: "1,490" },
  { id: "neon-courier", title: "Neon Courier", genre: "Action", players: "890" },
];

/**
 * Keyboard-first Cmd/Ctrl+K browser game launcher palette
 * with ArrowUp/ArrowDown traversal, nested Escape dismissal, and focus restoration.
 */
export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const filtered = SAMPLE_GAMES.filter(
    (g) => g.title.toLowerCase().includes(q.toLowerCase()) || g.genre.toLowerCase().includes(q.toLowerCase()),
  );

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const raf = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      cancelAnimationFrame(raf);
      previousFocusRef.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [q, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key === "ArrowDown" && filtered.length > 0) {
        e.preventDefault();
        setActiveIndex((idx) => (idx + 1) % filtered.length);
      } else if (e.key === "ArrowUp" && filtered.length > 0) {
        e.preventDefault();
        setActiveIndex((idx) => (idx - 1 + filtered.length) % filtered.length);
      } else if (e.key === "Enter" && filtered.length > 0) {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, filtered.length]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick game search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--backdrop)] backdrop-blur-sm p-4 pt-24"
      onClick={onClose}
    >
      <div
        className="bz-theater-enter w-full max-w-md rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] p-3 shadow-[var(--bz-shadow-deep)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2.5">
          <MagnifyingGlass className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search browser games, .io rooms, tags..."
            aria-label="Search browser games"
            className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-[var(--radius-sm)] p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="pt-2 space-y-1" role="listbox" aria-label="Matching games">
          {filtered.map((game, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={game.id}
                type="button"
                role="option"
                aria-selected={selected}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={onClose}
                className={`w-full flex items-center justify-between rounded-[var(--radius-sm)] px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                  selected
                    ? "bg-[var(--accent-wash)] text-[var(--foreground)]"
                    : "hover:bg-[var(--surface-2)] text-[var(--foreground)]"
                }`}
              >
                <span className="flex items-center gap-2 font-medium">
                  <GameController className="h-3.5 w-3.5 text-[var(--accent)]" weight="fill" aria-hidden="true" />
                  <span>{game.title}</span>
                </span>
                <span className="font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
                  {game.genre} · {game.players}
                </span>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="px-2.5 py-4 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No matching browser games
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
