"use client";

import type { ReactNode } from "react";
import { Command, Moon, Sun } from "@phosphor-icons/react";

export interface ShowroomNavItem {
  id: string;
  label: string;
}

export interface CathedralShowroomShellProps {
  atelierName?: string;
  version?: string;
  navItems: readonly ShowroomNavItem[];
  activeId: string;
  onSelectNav: (id: string) => void;
  onOpenPalette?: () => void;
  theme?: "dark" | "light";
  onToggleTheme?: () => void;
  children: ReactNode;
}

/**
 * Cinema-black monolithic showroom shell with 0px geometry, skip link,
 * wide-tracked wordmark, and responsive drawer-safe top bar.
 */
export function CathedralShowroomShell({
  atelierName = "VESPERA ATELIER",
  version = "v2.2.0",
  navItems,
  activeId,
  onSelectNav,
  onOpenPalette,
  theme = "dark",
  onToggleTheme,
  children,
}: CathedralShowroomShellProps) {
  return (
    <div
      data-theme={theme}
      className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans antialiased"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 rounded-none bg-[var(--primary)] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary-foreground)]"
      >
        Skip to showroom content
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-3.5">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-none bg-[var(--primary)]" aria-hidden="true" />
            <span className="font-display text-base font-semibold uppercase tracking-[0.32em] text-[var(--foreground)]">
              {atelierName}
            </span>
            <span className="hidden sm:inline-block border border-[var(--border)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
              {version}
            </span>
          </div>

          <nav aria-label="Showroom navigation" className="flex items-center gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "rounded-none border-b-2 border-[var(--primary)] px-3 py-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--foreground)]"
                      : "rounded-none border-b-2 border-transparent px-3 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
                  }
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {onOpenPalette && (
              <button
                type="button"
                onClick={onOpenPalette}
                aria-label="Open command palette"
                className="inline-flex h-10 items-center gap-2 rounded-none border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-xs uppercase tracking-[0.14em] text-[var(--foreground)] transition-colors hover:border-[var(--primary)]"
              >
                <Command className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                <span className="hidden md:inline">Index</span>
                <kbd className="border border-[var(--border)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
                  ⌘K
                </kbd>
              </button>
            )}
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "Limestone light" : "Cinema black"} gallery`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-none border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:border-[var(--primary)]"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-[1280px] px-6 py-10">
        {children}
      </main>
    </div>
  );
}
