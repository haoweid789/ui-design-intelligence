"use client";

import type { ReactNode } from "react";
import { Lightning, MagnifyingGlass, Moon, Sun } from "@phosphor-icons/react";

export interface ShowroomNavItem {
  id: string;
  label: string;
}

export interface EvShowcaseShellProps {
  brandName?: string;
  navItems: ShowroomNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onOpenCommandPalette?: () => void;
  onReserveAction?: () => void;
  reserveLabel?: string;
  theme?: "dark" | "light";
  onToggleTheme?: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Aurora strict 0px sharp electric mobility showroom shell with nocturnal header,
 * command search trigger, daylight toggle, amber reservation CTA, and skip link.
 */
export function EvShowcaseShell({
  brandName = "AURORA",
  navItems,
  activeNavId,
  onSelectNav,
  onOpenCommandPalette,
  onReserveAction,
  reserveLabel = "Configure",
  theme = "dark",
  onToggleTheme,
  children,
  footer,
}: EvShowcaseShellProps) {
  return (
    <div className="au-root flex min-h-screen flex-col" data-theme={theme}>
      <a
        href="#main-content"
        className="sr-only fixed left-3 top-3 z-50 rounded-none bg-[var(--primary)] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[var(--primary-foreground)] focus:not-sr-only"
      >
        Skip to showroom
      </a>

      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-3 px-5 py-3">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onSelectNav(navItems[0]?.id ?? "home")}
              className="inline-flex items-center gap-2.5 text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
            >
              <span
                className="inline-flex h-7 w-7 items-center justify-center rounded-none bg-[var(--primary)] text-[var(--primary-foreground)]"
                aria-hidden="true"
              >
                <Lightning size={15} weight="fill" />
              </span>
              <span className="au-display text-[17px] tracking-[0.16em]">
                {brandName}
              </span>
            </button>

            <nav aria-label="Showroom navigation" className="flex items-center gap-1 overflow-x-auto">
              {navItems.map((item) => {
                const active = item.id === activeNavId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={active ? "page" : undefined}
                    onClick={() => onSelectNav(item.id)}
                    className={`shrink-0 rounded-none border px-3 py-1.5 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors ${
                      active
                        ? "border-[var(--primary)] bg-[var(--surface)] text-[var(--foreground)]"
                        : "border-transparent text-[var(--muted-foreground)] hover:border-[var(--border)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open showroom command palette"
                className="inline-flex h-9 items-center gap-2 rounded-none border border-[var(--border)] bg-[var(--surface)] px-3 text-[12px] text-[var(--muted-foreground)] hover:border-[var(--au-border-strong)] hover:text-[var(--foreground)]"
              >
                <MagnifyingGlass size={14} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="au-mono border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 text-[10px]">
                  ⌘K
                </kbd>
              </button>
            )}

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Switch to daylight showroom" : "Switch to nocturnal showroom"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--au-surface-hover)]"
              >
                {theme === "dark" ? (
                  <Sun size={15} weight="regular" aria-hidden="true" />
                ) : (
                  <Moon size={15} weight="regular" aria-hidden="true" />
                )}
              </button>
            )}

            {onReserveAction && (
              <button
                type="button"
                onClick={onReserveAction}
                className="au-btn-solid inline-flex h-9 items-center px-4 text-[12px] font-bold uppercase tracking-[0.08em]"
              >
                {reserveLabel}
              </button>
            )}
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-[1360px] flex-1 px-5 py-8">
        {children}
      </main>

      {footer && (
        <footer className="border-t border-[var(--border)] bg-[var(--background)]">
          <div className="mx-auto w-full max-w-[1360px] px-5 py-8">{footer}</div>
        </footer>
      )}
    </div>
  );
}
