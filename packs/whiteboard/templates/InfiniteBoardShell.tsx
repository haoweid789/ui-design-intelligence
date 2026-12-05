"use client";

import { useState, type ReactNode } from "react";
import { Command, GridFour, List, Moon, ShareNetwork, Sun, X } from "@phosphor-icons/react";

export interface BoardNavItem {
  id: string;
  label: string;
}

export interface InfiniteBoardShellProps {
  brandName?: string;
  boardTitle?: string;
  navItems?: BoardNavItem[];
  activeNavId?: string;
  onSelectNav?: (id: string) => void;
  onOpenCommand?: () => void;
  onShare?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  children: ReactNode;
}

const DEFAULT_NAV: BoardNavItem[] = [
  { id: "home", label: "Home" },
  { id: "canvas", label: "Canvas" },
  { id: "boards", label: "Boards" },
  { id: "pricing", label: "Pricing" },
  { id: "settings", label: "Settings" },
  { id: "docs", label: "Docs" },
];

/**
 * Responsive Whiteboard infinite canvas shell with sunlit yellow emblem,
 * sticky topbar, skip link, keyboard command button, dark/light toggle, and mobile drawer.
 */
export function InfiniteBoardShell({
  brandName = "Whiteboard",
  boardTitle = "Northstar Discovery Sprint",
  navItems = DEFAULT_NAV,
  activeNavId = "canvas",
  onSelectNav,
  onOpenCommand,
  onShare,
  theme = "light",
  onToggleTheme,
  children,
}: InfiniteBoardShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div
      data-theme={theme}
      className="wb-root min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--wb-topbar-bg)] backdrop-blur-md">
        <div className="mx-auto flex h-15 max-w-[1360px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--highlight)] text-[var(--highlight-foreground)]">
              <GridFour size={18} weight="fill" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block truncate text-sm font-extrabold tracking-tight text-[var(--foreground)]">
                {brandName}
              </span>
              <span className="hidden truncate font-mono text-[11px] text-[var(--muted-foreground)] sm:block">
                {boardTitle}
              </span>
            </div>
          </div>

          <nav aria-label="Whiteboard navigation" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => onSelectNav?.(item.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--wb-surface-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            {onOpenCommand && (
              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Open command palette"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-semibold text-[var(--muted-foreground)] hover:border-[var(--wb-border-strong)] hover:text-[var(--foreground)] cursor-pointer"
              >
                <Command size={14} aria-hidden="true" />
                <span className="hidden font-mono text-[11px] sm:inline">K</span>
              </button>
            )}

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "light" ? "Switch to dark canvas" : "Switch to light studio canvas"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--wb-border-strong)] cursor-pointer"
              >
                {theme === "light" ? (
                  <Moon size={15} aria-hidden="true" />
                ) : (
                  <Sun size={15} aria-hidden="true" />
                )}
              </button>
            )}

            {onShare && (
              <button
                type="button"
                onClick={onShare}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--primary)] px-4 text-xs font-bold text-[var(--primary-foreground)] hover:opacity-92 cursor-pointer"
              >
                <ShareNetwork size={14} weight="fill" aria-hidden="true" />
                <span>Share</span>
              </button>
            )}

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X size={16} aria-hidden="true" /> : <List size={16} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile Whiteboard navigation"
            className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => {
                const isActive = item.id === activeNavId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => {
                      onSelectNav?.(item.id);
                      setMobileOpen(false);
                    }}
                    className={`rounded-[var(--radius-sm)] px-3 py-2 text-left text-xs font-semibold cursor-pointer ${
                      isActive
                        ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                        : "bg-[var(--secondary)] text-[var(--foreground)]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>
    </div>
  );
}
