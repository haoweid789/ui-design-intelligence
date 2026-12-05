"use client";

import { useState, type ReactNode } from "react";
import {
  BookOpen,
  ClockCounterClockwise,
  Command,
  GearSix,
  GitBranch,
  House,
  Lightning,
  List,
  Moon,
  Play,
  Sun,
  Tag,
  X,
} from "@phosphor-icons/react";

export type StudioNavId = "home" | "builder" | "history" | "pricing" | "settings" | "docs";

export interface StudioNavItem {
  id: StudioNavId;
  label: string;
  badge?: string;
}

export interface AutomationStudioShellProps {
  workspaceName?: string;
  activeNav: StudioNavId;
  onSelectNav: (id: StudioNavId) => void;
  onOpenPalette?: () => void;
  onRunTest?: () => void;
  darkMode?: boolean;
  onToggleTheme?: () => void;
  navItems?: readonly StudioNavItem[];
  sidebarExtra?: ReactNode;
  children: ReactNode;
}

const DEFAULT_NAV: readonly StudioNavItem[] = [
  { id: "home", label: "Overview" },
  { id: "builder", label: "Builder", badge: "4 steps" },
  { id: "history", label: "History" },
  { id: "pricing", label: "Pricing" },
  { id: "settings", label: "Settings" },
  { id: "docs", label: "Docs" },
];

function NavIcon({ id }: { id: StudioNavId }) {
  switch (id) {
    case "home":
      return <House size={16} aria-hidden="true" />;
    case "builder":
      return <GitBranch size={16} aria-hidden="true" />;
    case "history":
      return <ClockCounterClockwise size={16} aria-hidden="true" />;
    case "pricing":
      return <Tag size={16} aria-hidden="true" />;
    case "settings":
      return <GearSix size={16} aria-hidden="true" />;
    case "docs":
      return <BookOpen size={16} aria-hidden="true" />;
  }
}

/**
 * Pipeline — Automation Studio responsive application shell.
 * Features skip-to-content link, collapsible mobile sidebar drawer,
 * warm-ivory top chrome, Cmd+K trigger, and single vermilion primary CTA.
 */
export function AutomationStudioShell({
  workspaceName = "Northstar Ops",
  activeNav,
  onSelectNav,
  onOpenPalette,
  onRunTest,
  darkMode = false,
  onToggleTheme,
  navItems = DEFAULT_NAV,
  sidebarExtra,
  children,
}: AutomationStudioShellProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div
      className="pp-root min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 px-3 py-2 text-sm font-semibold"
        style={{
          backgroundColor: "var(--primary)",
          color: "var(--primary-foreground)",
          borderRadius: "var(--radius)",
        }}
      >
        Skip to main content
      </a>

      <header
        className="sticky top-0 z-30 border-b"
        style={{
          backgroundColor: "var(--background)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label={mobileNavOpen ? "Close studio navigation" : "Open studio navigation"}
              aria-expanded={mobileNavOpen}
              className="inline-flex h-9 w-9 items-center justify-center border lg:hidden"
              style={{
                borderColor: "var(--border)",
                borderRadius: "var(--radius-sm)",
                backgroundColor: "var(--card)",
                color: "var(--foreground)",
              }}
            >
              {mobileNavOpen ? <X size={18} /> : <List size={18} />}
            </button>

            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center"
                style={{
                  backgroundColor: "var(--primary)",
                  color: "var(--primary-foreground)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                <Lightning size={16} weight="bold" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="truncate text-sm font-bold tracking-tight">Pipeline</div>
                <div
                  className="truncate text-xs pp-mono"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {workspaceName}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onOpenPalette ? (
              <button
                type="button"
                onClick={onOpenPalette}
                aria-label="Open command palette"
                className="inline-flex h-9 items-center gap-2 border px-2.5 text-xs font-medium"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                  color: "var(--foreground)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                <Command size={14} aria-hidden="true" />
                <span className="hidden sm:inline">Search flows</span>
                <kbd
                  className="pp-mono px-1.5 py-0.5 text-[11px] border"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--card)",
                    borderRadius: "var(--radius-xs)",
                    color: "var(--muted-foreground)",
                  }}
                >
                  ⌘K
                </kbd>
              </button>
            ) : null}

            {onToggleTheme ? (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={darkMode ? "Switch to warm ivory light mode" : "Switch to warm obsidian dark mode"}
                className="inline-flex h-9 w-9 items-center justify-center border"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--card)",
                  color: "var(--foreground)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            ) : null}

            {onRunTest ? (
              <button
                type="button"
                onClick={onRunTest}
                className="inline-flex h-9 items-center gap-1.5 px-3.5 text-xs font-bold"
                style={{
                  backgroundColor: "var(--primary)",
                  color: "var(--primary-foreground)",
                  borderRadius: "var(--radius)",
                }}
              >
                <Play size={14} weight="fill" aria-hidden="true" />
                <span>Run Test</span>
              </button>
            ) : null}
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1440px] flex-1">
        <aside
          aria-label="Studio navigation"
          className={`${
            mobileNavOpen ? "fixed inset-y-14 left-0 z-20 block shadow-lg" : "hidden"
          } w-60 shrink-0 border-r p-4 lg:static lg:block lg:shadow-none`}
          style={{
            backgroundColor: "var(--app-bg)",
            borderColor: "var(--border)",
          }}
        >
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = item.id === activeNav;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectNav(item.id);
                    setMobileNavOpen(false);
                  }}
                  aria-current={active ? "page" : undefined}
                  className="flex items-center justify-between gap-2 px-3 py-2 text-left text-sm font-semibold transition-colors"
                  style={{
                    borderRadius: "var(--radius-sm)",
                    backgroundColor: active ? "var(--card)" : "transparent",
                    color: active ? "var(--foreground)" : "var(--muted-foreground)",
                    border: active ? "1px solid var(--border)" : "1px solid transparent",
                    boxShadow: active ? "var(--pp-shadow-card)" : "none",
                  }}
                >
                  <span className="flex items-center gap-2.5">
                    <span style={{ color: active ? "var(--primary)" : "var(--muted-foreground)" }}>
                      <NavIcon id={item.id} />
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {item.badge ? (
                    <span
                      className="pp-mono px-1.5 py-0.5 text-[11px]"
                      style={{
                        borderRadius: "var(--radius-xs)",
                        backgroundColor: active ? "var(--pp-vermilion-wash)" : "var(--muted)",
                        color: active ? "var(--primary)" : "var(--muted-foreground)",
                      }}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>

          {sidebarExtra ? (
            <div className="mt-6 border-t pt-4" style={{ borderColor: "var(--border)" }}>
              {sidebarExtra}
            </div>
          ) : null}
        </aside>

        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
