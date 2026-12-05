"use client";

import type { ReactNode } from "react";
import { FlagCheckered, MagnifyingGlass, Moon, Sun } from "@phosphor-icons/react";

export interface MotorsportNavItem {
  id: string;
  label: string;
}

export interface MotorsportShowcaseShellProps {
  brandName?: string;
  navItems: MotorsportNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onOpenCommandPalette?: () => void;
  onConfigureAction?: () => void;
  configureLabel?: string;
  showTriTelemetry?: boolean;
  theme?: "dark" | "light";
  onToggleTheme?: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Touring sharp 2px dark-graphite motorsport shell with tri-tone performance emblem,
 * command search trigger, daylight switch, cobalt CTA, and skip link.
 */
export function MotorsportShowcaseShell({
  brandName = "TOURING",
  navItems,
  activeNavId,
  onSelectNav,
  onOpenCommandPalette,
  onConfigureAction,
  configureLabel = "Atelier",
  showTriTelemetry = true,
  theme = "dark",
  onToggleTheme,
  children,
  footer,
}: MotorsportShowcaseShellProps) {
  return (
    <div className="tr-root flex min-h-screen flex-col" data-theme={theme}>
      <a
        href="#main-content"
        className="sr-only fixed left-3 top-3 z-50 rounded-[2px] bg-[var(--primary)] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[var(--primary-foreground)] focus:not-sr-only"
      >
        Skip to motorsport bay
      </a>

      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-3 px-5 py-3">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onSelectNav(navItems[0]?.id ?? "home")}
              className="inline-flex items-center gap-2.5 text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
            >
              {showTriTelemetry && (
                <span className="inline-flex h-5 gap-[2px]" aria-hidden="true">
                  <span className="w-[4px] bg-[var(--tr-ice)]" />
                  <span className="w-[4px] bg-[var(--primary)]" />
                  <span className="w-[4px] bg-[var(--highlight)]" />
                </span>
              )}
              <span className="tr-display text-[22px] tracking-[0.08em]">
                {brandName}
              </span>
            </button>

            <nav aria-label="Motorsport navigation" className="flex items-center gap-1 overflow-x-auto">
              {navItems.map((item) => {
                const active = item.id === activeNavId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={active ? "page" : undefined}
                    onClick={() => onSelectNav(item.id)}
                    className={`shrink-0 rounded-[2px] border px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] transition-colors ${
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
                aria-label="Open motorsport command palette"
                className="inline-flex h-9 items-center gap-2 rounded-[2px] border border-[var(--border)] bg-[var(--surface)] px-3 text-[12px] text-[var(--muted-foreground)] hover:border-[var(--tr-border-strong)] hover:text-[var(--foreground)]"
              >
                <MagnifyingGlass size={14} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="tr-mono border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 text-[10px]">
                  ⌘K
                </kbd>
              </button>
            )}

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Switch to daylight engineering bay" : "Switch to dark graphite bay"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--tr-surface-hover)]"
              >
                {theme === "dark" ? (
                  <Sun size={15} weight="regular" aria-hidden="true" />
                ) : (
                  <Moon size={15} weight="regular" aria-hidden="true" />
                )}
              </button>
            )}

            {onConfigureAction && (
              <button
                type="button"
                onClick={onConfigureAction}
                className="tr-btn-primary inline-flex h-9 items-center gap-1.5 px-4 text-[12px] font-bold uppercase tracking-[0.08em]"
              >
                <FlagCheckered size={14} weight="fill" aria-hidden="true" />
                <span>{configureLabel}</span>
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
