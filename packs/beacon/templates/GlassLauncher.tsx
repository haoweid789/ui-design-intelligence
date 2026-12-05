"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { MagnifyingGlass as Search } from "@phosphor-icons/react";
import { HotkeyChord } from "./HotkeyChord";

export interface LauncherEntry {
  id: string;
  title: string;
  subtitle: string;
  type: "Commands" | "Colors" | "Extensions";
  swatchHex?: string;
  shortcut?: string[];
  details: { label: string; value: string }[];
  icon?: ReactNode;
}

/**
 * Keyboard-first split command launcher & live inspector overlay built entirely on semantic CSS vars.
 */
export function GlassLauncher({ entries }: { entries: LauncherEntry[] }) {
  const listId = useId();
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("All Types");
  const [selectedId, setSelectedId] = useState<string>(entries[0]?.id ?? "");

  const filtered = entries.filter((item) => {
    if (typeFilter !== "All Types" && item.type !== typeFilter) return false;
    if (
      query.trim() &&
      !`${item.title} ${item.subtitle} ${item.type}`.toLowerCase().includes(query.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const active = filtered.find((e) => e.id === selectedId) ?? filtered[0] ?? null;

  function onSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape" && (query || typeFilter !== "All Types")) {
      event.preventDefault();
      event.stopPropagation();
      setQuery("");
      setTypeFilter("All Types");
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    if (filtered.length === 0) return;
    event.preventDefault();
    const current = filtered.findIndex((entry) => entry.id === active?.id);
    const offset = event.key === "ArrowDown" ? 1 : -1;
    const next = (current + offset + filtered.length) % filtered.length;
    setSelectedId(filtered[next]?.id ?? "");
  }

  return (
    <div className="bc-launcher-pop overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--bc-surface-glass)] text-[var(--foreground)] shadow-[var(--bc-glass-shadow)] backdrop-blur-2xl">
      {/* Search Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-3">
        <div className="flex min-w-[160px] flex-1 items-center gap-2.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" />
          <input
            type="text"
            role="combobox"
            aria-label="Search commands"
            aria-expanded={filtered.length > 0}
            aria-controls={listId}
            aria-activedescendant={active ? `${listId}-${active.id}` : undefined}
            onKeyDown={onSearchKeyDown}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type to filter entries..."
            className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1">
          {(["All Types", "Commands", "Colors", "Extensions"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              aria-pressed={typeFilter === t}
              className={`rounded-[6px] px-2 py-1 font-mono text-[10.5px] transition-colors duration-150 cursor-pointer ${
                typeFilter === t
                  ? "bg-[var(--bc-surface-active)] text-[var(--foreground)]"
                  : "text-[var(--muted-foreground)] hover:bg-[var(--bc-surface-hover)] hover:text-[var(--foreground)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Split List + Inspector */}
      <div className="grid min-h-[290px] grid-cols-1 md:grid-cols-[1.05fr_1fr]">
        <div
          id={listId}
          role="listbox"
          aria-label="Search results"
          className="space-y-0.5 border-b border-[var(--border)] p-2 md:border-b-0 md:border-r"
        >
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No matching entries. Press Escape to clear filters.
            </div>
          ) : (
            filtered.map((entry) => {
              const selected = active?.id === entry.id;
              return (
                <button
                  key={entry.id}
                  id={`${listId}-${entry.id}`}
                  role="option"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setSelectedId(entry.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-[8px] px-2.5 py-2 text-left transition-colors duration-150 cursor-pointer ${
                    selected
                      ? "bg-[var(--bc-surface-active)] text-[var(--foreground)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--bc-surface-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    {entry.swatchHex ? (
                      <span
                        className="h-5 w-5 shrink-0 rounded-[5px] border border-[var(--input)]"
                        style={{ backgroundColor: entry.swatchHex }}
                      />
                    ) : (
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] bg-[var(--muted)] text-[var(--foreground)]">
                        {entry.icon}
                      </span>
                    )}
                    <div className="min-w-0">
                      <div className="truncate text-xs font-medium text-[var(--foreground)]">
                        {entry.title}
                      </div>
                      <div className="truncate text-[10.5px] text-[var(--muted-foreground)]">
                        {entry.subtitle}
                      </div>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {entry.shortcut && entry.shortcut.length > 0 && (
                      <HotkeyChord keys={entry.shortcut} />
                    )}
                    <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
                      {entry.type}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="flex flex-col justify-between bg-[var(--bc-panel-inset)] p-4">
          {active ? (
            <>
              <div className="flex flex-1 items-center justify-center py-3">
                {active.swatchHex ? (
                  <div
                    className="h-28 w-28 rounded-[18px] border-2 border-[var(--foreground)] shadow-xl"
                    style={{ backgroundColor: active.swatchHex }}
                  />
                ) : (
                  <div className="rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-4 text-center shadow-[var(--bc-specular)]">
                    <div className="text-sm font-medium text-[var(--foreground)]">{active.title}</div>
                    <div className="mt-1 text-xs text-[var(--muted-foreground)]">
                      {active.subtitle}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-1.5 border-t border-[var(--border)] pt-3">
                {active.details.map((row) => (
                  <div key={row.label} className="flex items-center justify-between text-[11px]">
                    <span className="text-[var(--muted-foreground)]">{row.label}</span>
                    <span className="font-mono text-[var(--foreground)] tabular-nums">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="my-auto text-center text-xs text-[var(--muted-foreground)]">
              Select an entry to preview
            </div>
          )}
        </div>
      </div>

      {/* Footer Action Bar */}
      <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bc-footer-bg)] px-4 py-2 text-[11px] text-[var(--muted-foreground)]">
        <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
          Beacon Glass Launcher
        </span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span>Open</span>
            <HotkeyChord keys={["↵"]} />
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span>Actions</span>
            <HotkeyChord keys={["⌘", "K"]} />
          </span>
        </div>
      </div>
    </div>
  );
}
