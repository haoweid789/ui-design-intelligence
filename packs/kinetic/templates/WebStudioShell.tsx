"use client";

import type { ReactNode } from "react";
import {
  MagnifyingGlass,
  Moon,
  RocketLaunch,
  Sparkle,
  Sun,
} from "@phosphor-icons/react";

export interface StudioNavItem {
  id: string;
  label: string;
}

export interface WebStudioShellProps {
  brandName?: string;
  navItems: StudioNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onOpenCommandPalette?: () => void;
  onPublishAction?: () => void;
  publishLabel?: string;
  theme?: "dark" | "light";
  onToggleTheme?: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Kinetic motion-first studio shell with obsidian top chrome, keyboard palette trigger,
 * daylight theme switch, electric-blue Publish CTA, and accessible skip link.
 */
export function WebStudioShell({
  brandName = "Kinetic",
  navItems,
  activeNavId,
  onSelectNav,
  onOpenCommandPalette,
  onPublishAction,
  publishLabel = "Publish",
  theme = "dark",
  onToggleTheme,
  children,
  footer,
}: WebStudioShellProps) {
  return (
    <div className="kn-root flex min-h-screen flex-col" data-theme={theme}>
      <a
        href="#main-content"
        className="sr-only fixed left-3 top-3 z-50 rounded-full bg-[var(--primary)] px-4 py-2 text-xs font-semibold text-[var(--primary-foreground)] focus:not-sr-only"
      >
        Skip to studio workspace
      </a>

      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-3 px-5 py-3">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onSelectNav(navItems[0]?.id ?? "home")}
              className="inline-flex items-center gap-2.5 text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
            >
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                aria-hidden="true"
              >
                <Sparkle size={16} weight="fill" />
              </span>
              <span className="kn-display text-[19px] tracking-[-0.03em]">
                {brandName}
              </span>
            </button>

            <nav aria-label="Studio navigation" className="flex items-center gap-1 overflow-x-auto">
              {navItems.map((item) => {
                const active = item.id === activeNavId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={active ? "page" : undefined}
                    onClick={() => onSelectNav(item.id)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                      active
                        ? "bg-[var(--surface)] text-[var(--foreground)] ring-1 ring-[var(--border)]"
                        : "text-[var(--muted-foreground)] hover:bg-[var(--kn-surface-hover)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {item.label}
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
                aria-label="Open studio command palette"
                className="inline-flex h-9 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 text-[12px] font-medium text-[var(--muted-foreground)] hover:border-[var(--kn-border-strong)] hover:text-[var(--foreground)]"
              >
                <MagnifyingGlass size={14} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Command</span>
                <kbd className="kn-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 text-[10px]">
                  ⌘K
                </kbd>
              </button>
            )}

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Switch to daylight studio mode" : "Switch to studio black mode"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--kn-surface-hover)]"
              >
                {theme === "dark" ? (
                  <Sun size={15} weight="regular" aria-hidden="true" />
                ) : (
                  <Moon size={15} weight="regular" aria-hidden="true" />
                )}
              </button>
            )}

            {onPublishAction && (
              <button
                type="button"
                onClick={onPublishAction}
                className="kn-btn-primary inline-flex h-9 items-center gap-1.5 px-4 text-[13px] font-semibold"
              >
                <RocketLaunch size={14} weight="bold" aria-hidden="true" />
                <span>{publishLabel}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-[1400px] flex-1 px-5 py-8">
        {children}
      </main>

      {footer && (
        <footer className="border-t border-[var(--border)] bg-[var(--background)]">
          <div className="mx-auto w-full max-w-[1400px] px-5 py-8">{footer}</div>
        </footer>
      )}
    </div>
  );
}
