"use client";

import type { ReactNode } from "react";
import { Command, GameController, Moon, Sun } from "@phosphor-icons/react";

export interface ConsoleNavItem {
  id: string;
  label: string;
}

export interface ConsoleHubShellProps {
  brandName?: string;
  version?: string;
  navItems: readonly ConsoleNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  theme?: "dark" | "light";
  onToggleTheme?: () => void;
  onOpenPalette?: () => void;
  skipHref?: string;
  footer?: ReactNode;
  children: ReactNode;
}

/**
 * Arena — Console Store top-level storefront shell.
 * Pairs a sticky midnight navigation header, keyboard skip link, command trigger,
 * theme polarity switch, and full-width three-surface chapter staging.
 */
export function ConsoleHubShell({
  brandName = "Arena Console",
  version = "2.2.0",
  navItems,
  activeNavId,
  onSelectNav,
  theme = "dark",
  onToggleTheme,
  onOpenPalette,
  skipHref = "#arena-main",
  footer,
  children,
}: ConsoleHubShellProps) {
  return (
    <div
      data-theme={theme}
      className="ar-root flex min-h-screen flex-col bg-[var(--background)] text-[var(--foreground)]"
    >
      <a
        href={skipHref}
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <button
            type="button"
            onClick={() => onSelectNav(navItems[0]?.id ?? "home")}
            className="inline-flex items-center gap-2.5 text-left"
          >
            <span
              style={{
                backgroundColor: "var(--primary)",
                color: "var(--primary-foreground)",
              }}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg"
            >
              <GameController size={18} weight="fill" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="ar-display text-sm font-semibold leading-tight text-[var(--foreground)]">
                {brandName}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                v{version} · Storefront
              </span>
            </span>
          </button>

          <nav aria-label="Storefront channels" className="flex items-center gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const isActive = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => onSelectNav(item.id)}
                  style={
                    isActive
                      ? {
                          backgroundColor: "var(--primary)",
                          color: "var(--primary-foreground)",
                        }
                      : undefined
                  }
                  className="shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-[0.01em] text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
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
                aria-label="Open storefront command palette"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--ring)]"
              >
                <Command size={14} aria-hidden="true" />
                <span>Quick Jump</span>
                <kbd className="ar-kbd">⌘K</kbd>
              </button>
            )}
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Switch to light showcase mode" : "Switch to dark midnight mode"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:border-[var(--ring)]"
              >
                {theme === "dark" ? (
                  <Sun size={15} weight="bold" aria-hidden="true" />
                ) : (
                  <Moon size={15} weight="bold" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      <main id={skipHref.replace(/^#/, "")} className="flex-1">
        {children}
      </main>

      {footer && (
        <footer
          style={{
            backgroundColor: "var(--ar-band-cobalt)",
            color: "var(--ar-band-cobalt-ink)",
          }}
          className="border-t border-[var(--border)] px-5 py-10"
        >
          <div className="mx-auto max-w-7xl">{footer}</div>
        </footer>
      )}
    </div>
  );
}
