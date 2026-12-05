"use client";

import type { ReactNode } from "react";
import {
  MagnifyingGlass,
  Moon,
  Sparkle,
  Sun,
} from "@phosphor-icons/react";

export interface GalleryNavItem {
  id: string;
  label: string;
  badge?: string;
}

export interface GalleryShowcaseShellProps {
  brandName?: string;
  navItems: GalleryNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onOpenCommandPalette?: () => void;
  onPrimaryAction?: () => void;
  primaryActionLabel?: string;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Showcase gallery-first application shell with sticky pure-white header,
 * pill command-search trigger, near-black conversion pill, and skip link.
 */
export function GalleryShowcaseShell({
  brandName = "Showcase",
  navItems,
  activeNavId,
  onSelectNav,
  onOpenCommandPalette,
  onPrimaryAction,
  primaryActionLabel = "Post a Brief",
  theme = "light",
  onToggleTheme,
  children,
  footer,
}: GalleryShowcaseShellProps) {
  return (
    <div
      className="sh-root flex min-h-screen flex-col"
      data-theme={theme}
    >
      <a
        href="#main-content"
        className="sr-only fixed left-3 top-3 z-50 rounded-full bg-[var(--primary)] px-4 py-2 text-xs font-semibold text-[var(--primary-foreground)] focus:not-sr-only"
      >
        Skip to gallery content
      </a>

      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-3 px-5 py-3">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onSelectNav(navItems[0]?.id ?? "home")}
              className="inline-flex items-center gap-2 text-left text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
            >
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)]"
                aria-hidden="true"
              >
                <Sparkle size={15} weight="fill" />
              </span>
              <span className="sh-display text-[22px] tracking-[-0.02em]">
                {brandName}
              </span>
            </button>

            <nav
              aria-label="Gallery navigation"
              className="flex items-center gap-1 overflow-x-auto"
            >
              {navItems.map((item) => {
                const active = item.id === activeNavId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={active ? "page" : undefined}
                    onClick={() => onSelectNav(item.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                      active
                        ? "bg-[var(--surface)] text-[var(--foreground)]"
                        : "text-[var(--muted-foreground)] hover:bg-[var(--sh-surface-hover)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="sh-mono rounded-[var(--radius-xs)] bg-[var(--muted)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--foreground)]">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Search gallery and studios"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[13px] font-medium text-[var(--muted-foreground)] transition-colors hover:border-[var(--sh-border-strong)] hover:text-[var(--foreground)]"
              >
                <MagnifyingGlass size={15} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Search shots...</span>
                <kbd className="sh-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
                  ⌘K
                </kbd>
              </button>
            )}

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "light" ? "Switch to dark exhibition wall" : "Switch to light gallery wall"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] transition-colors hover:bg-[var(--surface)]"
              >
                {theme === "light" ? (
                  <Moon size={16} weight="regular" aria-hidden="true" />
                ) : (
                  <Sun size={16} weight="regular" aria-hidden="true" />
                )}
              </button>
            )}

            {onPrimaryAction && (
              <button
                type="button"
                onClick={onPrimaryAction}
                className="sh-pill-primary inline-flex h-10 items-center px-5 text-[13px] font-bold"
              >
                {primaryActionLabel}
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
          <div className="mx-auto w-full max-w-[1360px] px-5 py-8">
            {footer}
          </div>
        </footer>
      )}
    </div>
  );
}
