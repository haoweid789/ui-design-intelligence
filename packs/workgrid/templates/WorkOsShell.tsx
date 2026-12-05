"use client";

import { useState, type ReactNode } from "react";
import {
  BookOpen,
  ChatCircleText,
  Command,
  GearSix,
  House,
  List,
  Moon,
  Plus,
  SquaresFour,
  Sun,
  Table,
  Tag,
  X,
} from "@phosphor-icons/react";

export type WorkOsNavId = "home" | "boards" | "updates" | "pricing" | "settings" | "docs";

export interface WorkOsNavItem {
  id: WorkOsNavId;
  label: string;
  count?: number;
}

export interface WorkOsShellProps {
  workspaceName?: string;
  activeNav: WorkOsNavId;
  onSelectNav: (id: WorkOsNavId) => void;
  onOpenPalette?: () => void;
  onQuickAdd?: () => void;
  darkMode?: boolean;
  onToggleTheme?: () => void;
  navItems?: readonly WorkOsNavItem[];
  sidebarExtra?: ReactNode;
  children: ReactNode;
}

const DEFAULT_NAV: readonly WorkOsNavItem[] = [
  { id: "home", label: "Overview" },
  { id: "boards", label: "Boards", count: 8 },
  { id: "updates", label: "Updates", count: 5 },
  { id: "pricing", label: "Pricing" },
  { id: "settings", label: "Settings" },
  { id: "docs", label: "Docs" },
];

function NavIcon({ id }: { id: WorkOsNavId }) {
  switch (id) {
    case "home":
      return <House size={16} aria-hidden="true" />;
    case "boards":
      return <Table size={16} aria-hidden="true" />;
    case "updates":
      return <ChatCircleText size={16} aria-hidden="true" />;
    case "pricing":
      return <Tag size={16} aria-hidden="true" />;
    case "settings":
      return <GearSix size={16} aria-hidden="true" />;
    case "docs":
      return <BookOpen size={16} aria-hidden="true" />;
  }
}

/**
 * Workgrid — Multi-Status OS responsive application shell with skip link,
 * collapsible left workspace rail, Cmd+K trigger, and electric-indigo primary CTA.
 */
export function WorkOsShell({
  workspaceName = "Northstar Product",
  activeNav,
  onSelectNav,
  onOpenPalette,
  onQuickAdd,
  darkMode = false,
  onToggleTheme,
  navItems = DEFAULT_NAV,
  sidebarExtra,
  children,
}: WorkOsShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div
      className="wg-root min-h-screen flex flex-col"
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
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close workspace rail" : "Open workspace rail"}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center border lg:hidden"
              style={{
                borderColor: "var(--border)",
                borderRadius: "var(--radius-sm)",
                backgroundColor: "var(--card)",
                color: "var(--foreground)",
              }}
            >
              {mobileOpen ? <X size={18} /> : <List size={18} />}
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
                <SquaresFour size={16} weight="bold" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="truncate text-sm font-bold tracking-tight">Workgrid</div>
                <div
                  className="truncate text-xs wg-mono"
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
                aria-label="Open board command palette"
                className="inline-flex h-9 items-center gap-2 border px-2.5 text-xs font-medium"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                  color: "var(--foreground)",
                  borderRadius: "var(--radius-sm)",
                }}
              >
                <Command size={14} aria-hidden="true" />
                <span className="hidden sm:inline">Jump to board</span>
                <kbd
                  className="wg-mono border px-1.5 py-0.5 text-[11px]"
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
                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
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

            {onQuickAdd ? (
              <button
                type="button"
                onClick={onQuickAdd}
                className="inline-flex h-9 items-center gap-1.5 px-3.5 text-xs font-bold"
                style={{
                  backgroundColor: "var(--primary)",
                  color: "var(--primary-foreground)",
                  borderRadius: "var(--radius)",
                }}
              >
                <Plus size={14} weight="bold" aria-hidden="true" />
                <span>New Item</span>
              </button>
            ) : null}
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1440px] flex-1">
        <aside
          aria-label="Work OS navigation"
          className={`${
            mobileOpen ? "fixed inset-y-14 left-0 z-20 block shadow-lg" : "hidden"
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
                    setMobileOpen(false);
                  }}
                  aria-current={active ? "page" : undefined}
                  className="flex items-center justify-between gap-2 px-3 py-2 text-left text-sm font-semibold transition-colors"
                  style={{
                    borderRadius: "var(--radius-sm)",
                    backgroundColor: active ? "var(--card)" : "transparent",
                    color: active ? "var(--foreground)" : "var(--muted-foreground)",
                    border: active ? "1px solid var(--border)" : "1px solid transparent",
                    boxShadow: active ? "var(--wg-shadow-card)" : "none",
                  }}
                >
                  <span className="flex items-center gap-2.5">
                    <span style={{ color: active ? "var(--primary)" : "var(--muted-foreground)" }}>
                      <NavIcon id={item.id} />
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {typeof item.count === "number" ? (
                    <span
                      className="wg-mono px-1.5 py-0.5 text-[11px]"
                      style={{
                        borderRadius: "var(--radius-xs)",
                        backgroundColor: active ? "var(--wg-indigo-wash)" : "var(--muted)",
                        color: active ? "var(--primary)" : "var(--muted-foreground)",
                      }}
                    >
                      {item.count}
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
