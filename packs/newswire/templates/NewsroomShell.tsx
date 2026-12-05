"use client";

import type { ReactNode } from "react";
import {
  Broadcast,
  Command,
  MagnifyingGlass,
  Moon,
  Newspaper,
  Sun,
} from "@phosphor-icons/react";

export interface NewsroomNavItem {
  id: string;
  label: string;
  count?: number;
}

export interface NewsroomShellProps {
  brandName?: string;
  editionDate?: string;
  breakingHeadline?: string;
  showBreakingTicker?: boolean;
  navItems: NewsroomNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onOpenCommand?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  savedCount?: number;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Flat broadsheet NewsroomShell with skip link, breaking crimson wire bar,
 * signature warm-amber masthead crest, hairline-divided nav, and footer slot.
 */
export function NewsroomShell({
  brandName = "Newswire Global",
  editionDate = "UTC EDITION",
  breakingHeadline = "Maritime transit pact enters second round of technical briefings in Geneva",
  showBreakingTicker = true,
  navItems,
  activeNavId,
  onSelectNav,
  onOpenCommand,
  theme = "light",
  onToggleTheme,
  savedCount = 0,
  children,
  footer,
}: NewsroomShellProps) {
  return (
    <div className="nw-root min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-[var(--nw-action-pill)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--nw-action-pill-ink)]"
      >
        Skip to dispatches
      </a>

      {showBreakingTicker && (
        <div
          role="region"
          aria-label="Breaking wire update"
          className="border-b border-[var(--border)] bg-[var(--primary)] text-[var(--primary-foreground)]"
        >
          <div className="mx-auto flex max-w-[1360px] items-center gap-3 px-4 py-2 text-xs sm:px-6">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-[var(--radius-xs)] bg-[var(--nw-action-pill)] px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--nw-action-pill-ink)]">
              <span
                className="nw-live-dot h-1.5 w-1.5 rounded-full bg-[var(--primary)]"
                aria-hidden="true"
              />
              Live
            </span>
            <p className="truncate font-medium tracking-tight">{breakingHeadline}</p>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius)] bg-[var(--accent)] text-[var(--accent-foreground)]"
              aria-hidden="true"
            >
              <Newspaper size={18} weight="bold" />
            </span>
            <div className="flex flex-col">
              <span className="font-[family-name:var(--font-display)] text-xl leading-none tracking-tight text-[var(--foreground)]">
                {brandName}
              </span>
              <span className="nw-tabular mt-0.5 font-mono text-[10px] uppercase tracking-widest text-[var(--muted-foreground)]">
                {editionDate}
              </span>
            </div>
          </div>

          <nav
            aria-label="Newsroom desks"
            className="flex items-center gap-1 overflow-x-auto py-1"
          >
            {navItems.map((item) => {
              const isActive = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => onSelectNav(item.id)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--radius)] px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-[var(--nw-action-pill)] text-[var(--nw-action-pill-ink)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--nw-surface-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {typeof item.count === "number" && (
                    <span className="nw-tabular font-mono text-[10px] opacity-80">
                      {item.count.toLocaleString("en-US")}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {onOpenCommand && (
              <button
                type="button"
                onClick={onOpenCommand}
                className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-medium text-[var(--muted-foreground)] transition-colors hover:border-[var(--nw-border-strong)] hover:text-[var(--foreground)]"
              >
                <MagnifyingGlass size={14} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Search wire</span>
                <kbd className="inline-flex items-center gap-0.5 rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--background)] px-1 font-mono text-[10px]">
                  <Command size={10} aria-hidden="true" />K
                </kbd>
              </button>
            )}

            <span className="nw-tabular inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 font-mono text-[11px] font-semibold text-[var(--foreground)]">
              <Broadcast size={13} weight="bold" className="text-[var(--primary)]" aria-hidden="true" />
              {savedCount.toLocaleString("en-US")} saved
            </span>

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Switch to light paper" : "Switch to night press dark mode"}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] transition-colors hover:bg-[var(--surface)]"
              >
                {theme === "dark" ? <Sun size={15} weight="bold" /> : <Moon size={15} weight="bold" />}
              </button>
            )}
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-[1360px] flex-1 px-4 py-6 sm:px-6">
        {children}
      </main>

      {footer ? (
        footer
      ) : (
        <footer className="mt-10 border-t-2 border-[var(--nw-rule-ink)] bg-[var(--background)]">
          <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs text-[var(--muted-foreground)] sm:px-6">
            <span className="font-semibold text-[var(--foreground)]">{brandName}</span>
            <span className="nw-tabular font-mono">Flat Broadsheet System · v2.2.0</span>
          </div>
        </footer>
      )}
    </div>
  );
}
