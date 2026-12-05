"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Cube,
  GearSix as Settings,
  Kanban as FolderKanban,
  List as Menu,
  MagnifyingGlass as Search,
  Plus,
  Stack as Layers,
  Tray as Inbox,
  X,
} from "@phosphor-icons/react";

export interface NavItem {
  id: string;
  label: string;
  count?: number;
}

const DEFAULT_NAV: NavItem[] = [
  { id: "inbox", label: "Inbox", count: 4 },
  { id: "issues", label: "My Issues", count: 12 },
  { id: "cycle", label: "Active Cycle" },
  { id: "projects", label: "Projects" },
  { id: "settings", label: "Settings" },
];

export function WorkspaceShell({
  workspaceName = "Northstar Core",
  title = "Active Issues",
  navItems = DEFAULT_NAV,
  activeNav = "issues",
  onSelectNav,
  onOpenCommand,
  onNewIssue,
  children,
}: {
  workspaceName?: string;
  title?: string;
  navItems?: NavItem[];
  activeNav?: string;
  onSelectNav?: (id: string) => void;
  onOpenCommand?: () => void;
  onNewIssue?: () => void;
  children: ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const iconFor = (id: string) => {
    if (id === "inbox") return Inbox;
    if (id === "projects") return FolderKanban;
    if (id === "settings") return Settings;
    return Layers;
  };

  return (
    <div className="min-h-[560px] flex bg-[var(--background)] text-[var(--foreground)] font-sans">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[5px] focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--accent-foreground)]"
      >
        Skip to content
      </a>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={() => {
            setMobileOpen(false);
            toggleBtnRef.current?.focus();
          }}
          aria-hidden="true"
        />
      )}

      <aside
        role={mobileOpen ? "dialog" : undefined}
        aria-modal={mobileOpen ? "true" : undefined}
        aria-label="Workspace navigation"
        className={`${
          mobileOpen ? "fixed inset-y-0 left-0 z-40 flex" : "hidden lg:flex"
        } w-[232px] shrink-0 flex-col border-r border-[var(--border)] bg-[var(--surface)] p-3`}
      >
        <div className="flex items-center justify-between px-2 py-1.5">
          <div className="flex items-center gap-2 text-[13px] font-medium text-[var(--foreground)]">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-[4px] bg-[var(--accent)] text-[var(--accent-foreground)]">
              <Cube className="h-3 w-3" weight="bold" />
            </span>
            <span>{workspaceName}</span>
          </div>
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command menu"
            className="rounded border border-[var(--border)] bg-[var(--secondary)] p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <Search className="h-3.5 w-3.5" weight="regular" />
          </button>
        </div>

        <nav className="mt-4 space-y-0.5 flex-1" aria-label="Primary workspace sections">
          {navItems.map((item) => {
            const Icon = iconFor(item.id);
            const active = item.id === activeNav;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  onSelectNav?.(item.id);
                  setMobileOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 text-[13px] transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--muted)] text-[var(--foreground)] font-medium"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5" weight="regular" />
                  <span>{item.label}</span>
                </span>
                {item.count !== undefined && (
                  <span className="font-mono text-[11px] tabular-nums text-[var(--muted-foreground)] opacity-75">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-[var(--border)] pt-3 px-2 font-mono text-[11px] text-[var(--muted-foreground)]">
          Press <kbd className="rounded bg-[var(--muted)] px-1 text-[var(--foreground)]">⌘K</kbd> for commands
        </div>
      </aside>

      <div className="flex flex-1 flex-col min-w-0">
        <header className="flex h-11 items-center justify-between border-b border-[var(--border)] px-4">
          <div className="flex items-center gap-2.5">
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              className="lg:hidden rounded p-1 text-[var(--muted-foreground)] hover:bg-[var(--secondary)] cursor-pointer"
              aria-label="Toggle workspace menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" weight="regular" />
              ) : (
                <Menu className="h-4 w-4" weight="regular" />
              )}
            </button>
            <span className="text-[13px] font-medium text-[var(--foreground)]">{title}</span>
          </div>

          <button
            type="button"
            onClick={onNewIssue}
            className="inline-flex items-center gap-1.5 rounded-[5px] bg-[var(--accent)] px-2.5 py-1 text-xs font-medium text-[var(--accent-foreground)] hover:opacity-95 transition-opacity cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" weight="regular" />
            <span>New issue</span>
          </button>
        </header>

        <main id="main-content" className="flex-1 overflow-auto p-4">
          {children}
        </main>
      </div>
    </div>
  );
}
