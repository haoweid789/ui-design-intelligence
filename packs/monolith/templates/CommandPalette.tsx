"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowElbowDownLeft,
  Command,
  GitBranch,
  Globe,
  Key,
  MagnifyingGlass,
  RocketLaunch,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";

export type CommandCategory = "Deployments" | "Projects" | "Actions";

export interface CommandPaletteItem {
  id: string;
  label: string;
  meta?: string;
  category: CommandCategory;
  shortcut?: string;
  status?: "ready" | "building" | "error";
  icon?: "deploy" | "branch" | "logs" | "env" | "domain";
}

export interface CommandPaletteProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  items?: CommandPaletteItem[];
  onSelect?: (item: CommandPaletteItem) => void;
  placeholder?: string;
  enableShortcut?: boolean;
}

export const DEFAULT_MONOLITH_COMMANDS: CommandPaletteItem[] = [
  {
    id: "dep-9f42a1b",
    label: "edge-console · main",
    meta: "9f42a1b · iad1 · 18s",
    category: "Deployments",
    status: "ready",
    icon: "branch",
  },
  {
    id: "dep-4c81e0d",
    label: "api-gateway · feat/edge-cache",
    meta: "4c81e0d · fra1 · building",
    category: "Deployments",
    status: "building",
    icon: "branch",
  },
  {
    id: "proj-northstar",
    label: "northstar-labs / edge-console",
    meta: "Production · edge.example.com",
    category: "Projects",
    icon: "domain",
  },
  {
    id: "proj-meridian",
    label: "meridian-cloud / telemetry-worker",
    meta: "Production · metrics.example.com",
    category: "Projects",
    icon: "domain",
  },
  {
    id: "act-deploy",
    label: "Trigger production deployment",
    meta: "Queue clean build from HEAD",
    category: "Actions",
    shortcut: "D",
    icon: "deploy",
  },
  {
    id: "act-logs",
    label: "Stream live build logs",
    meta: "Attach to active deployment output",
    category: "Actions",
    shortcut: "L",
    icon: "logs",
  },
  {
    id: "act-env",
    label: "Inspect masked environment vault",
    meta: "Production, Preview, Development",
    category: "Actions",
    shortcut: "E",
    icon: "env",
  },
];

function ItemIcon({ icon }: { icon?: CommandPaletteItem["icon"] }) {
  const cls = "h-4 w-4 shrink-0 text-[var(--muted-foreground)]";
  switch (icon) {
    case "deploy":
      return <RocketLaunch aria-hidden="true" className={cls} />;
    case "logs":
      return <TerminalWindow aria-hidden="true" className={cls} />;
    case "env":
      return <Key aria-hidden="true" className={cls} />;
    case "domain":
      return <Globe aria-hidden="true" className={cls} />;
    case "branch":
    default:
      return <GitBranch aria-hidden="true" className={cls} />;
  }
}

/**
 * Stark monochrome Cmd+K / Ctrl+K jump menu for deployments, projects, and console actions.
 * Implements role="dialog", aria-modal, arrow-key navigation, Enter selection, and Escape focus restore.
 */
export function CommandPalette({
  open: controlledOpen,
  onOpenChange,
  items = DEFAULT_MONOLITH_COMMANDS,
  onSelect,
  placeholder = "Jump to deployment, project, or action...",
  enableShortcut = true,
}: CommandPaletteProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;

  const setOpen = (next: boolean) => {
    if (!isControlled) setUncontrolledOpen(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (!enableShortcut) return;
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!isOpen);
      }
    };
    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, [enableShortcut, isOpen]);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setQuery("");
      setActiveIndex(0);
      const id = requestAnimationFrame(() => inputRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
    previousFocusRef.current?.focus();
    return undefined;
  }, [isOpen]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.meta && item.meta.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    if (activeIndex >= filtered.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, filtered.length]);

  const grouped = useMemo(() => {
    const order: CommandCategory[] = ["Deployments", "Projects", "Actions"];
    return order
      .map((category) => ({
        category,
        entries: filtered.filter((item) => item.category === category),
      }))
      .filter((group) => group.entries.length > 0);
  }, [filtered]);

  const handleSelect = (item: CommandPaletteItem) => {
    onSelect?.(item);
    setOpen(false);
  };

  if (!isOpen) return null;

  const activeItem = filtered[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Monolith command palette"
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--overlay-bg)] p-4 pt-[14vh] backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            setOpen(false);
          } else if (e.key === "ArrowDown" && filtered.length > 0) {
            e.preventDefault();
            setActiveIndex((prev) => (prev + 1) % filtered.length);
          } else if (e.key === "ArrowUp" && filtered.length > 0) {
            e.preventDefault();
            setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
          } else if (e.key === "Enter" && activeItem) {
            e.preventDefault();
            handleSelect(activeItem);
          }
        }}
        className="mo-hairline-lift w-full max-w-lg overflow-hidden rounded-[8px] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--shadow-modal)]"
      >
        <div className="flex h-12 items-center gap-2.5 border-b border-[var(--border)] px-3.5">
          <MagnifyingGlass
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={placeholder}
            aria-label="Search commands"
            aria-controls="monolith-command-list"
            aria-activedescendant={activeItem ? `monolith-cmd-${activeItem.id}` : undefined}
            className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close command palette"
            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[6px] border border-[var(--border)] text-[var(--muted-foreground)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
          >
            <X aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        </div>

        <div
          id="monolith-command-list"
          role="listbox"
          aria-label="Command results"
          className="max-h-80 overflow-y-auto p-1.5"
        >
          {grouped.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="font-mono text-xs text-[var(--muted-foreground)]">
                No deployments or commands match &ldquo;{query}&rdquo;.
              </p>
            </div>
          ) : (
            grouped.map((group) => (
              <div key={group.category} className="py-1">
                <div className="px-2.5 pb-1 pt-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted-foreground)]">
                  {group.category}
                </div>
                {group.entries.map((item) => {
                  const flatIndex = filtered.findIndex((candidate) => candidate.id === item.id);
                  const selected = flatIndex === activeIndex;
                  return (
                    <button
                      key={item.id}
                      id={`monolith-cmd-${item.id}`}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onMouseEnter={() => setActiveIndex(flatIndex)}
                      onClick={() => handleSelect(item)}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[6px] px-2.5 py-2 text-left text-xs transition-colors ${
                        selected
                          ? "bg-[var(--surface-subtle)] text-[var(--foreground)]"
                          : "text-[var(--muted-foreground)] hover:bg-[var(--surface-subtle)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <ItemIcon icon={item.icon} />
                        <span className="truncate font-medium text-[var(--foreground)]">
                          {item.label}
                        </span>
                        {item.status && (
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 shrink-0 rounded-full ${
                              item.status === "ready"
                                ? "bg-[var(--chart-3)]"
                                : item.status === "building"
                                ? "bg-[var(--chart-4)] mo-dot-building mo-dot-building"
                                : "bg-[var(--destructive)]"
                            }`}
                          />
                        )}
                      </span>
                      <span className="flex shrink-0 items-center gap-2">
                        {item.meta && (
                          <span className="hidden font-mono text-[11px] tabular-nums text-[var(--muted-foreground)] sm:inline">
                            {item.meta}
                          </span>
                        )}
                        {item.shortcut && (
                          <kbd className="rounded-[4px] border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                            {item.shortcut}
                          </kbd>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 font-mono text-[10px] text-[var(--muted-foreground)]">
          <span className="inline-flex items-center gap-1.5">
            <Command aria-hidden="true" className="h-3 w-3" />
            <span>K to toggle</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="inline-flex items-center gap-1">
              <ArrowElbowDownLeft aria-hidden="true" className="h-3 w-3" />
              <span>Select</span>
            </span>
            <span>ESC Close</span>
          </span>
        </div>
      </div>
    </div>
  );
}
