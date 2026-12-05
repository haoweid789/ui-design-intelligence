"use client";

import { useState, type ReactNode } from "react";
import { Aperture, Command, Moon, Sun } from "@phosphor-icons/react";

export interface OpticsNavItem {
  id: string;
  label: string;
}

export interface OpticsStoreShellProps {
  brandName?: string;
  brandSubtitle?: string;
  navItems: readonly OpticsNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onOpenCommandPalette?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  children: ReactNode;
  footerMeta?: string;
}

/**
 * Responsive Horizon Optics storefront and telemetry shell.
 * 100% semantic CSS-variable driven across Light Showroom and Dark Cinema Bay modes.
 */
export function OpticsStoreShell({
  brandName = "Horizon Optics",
  brandSubtitle = "AERIAL SYSTEMS",
  navItems,
  activeNavId,
  onSelectNav,
  onOpenCommandPalette,
  theme = "light",
  onToggleTheme,
  children,
  footerMeta = "Horizon Flight Systems · Precision Aerial Optics",
}: OpticsStoreShellProps) {
  const [localTheme, setLocalTheme] = useState<"light" | "dark">(theme);
  const resolvedTheme = onToggleTheme ? theme : localTheme;

  function handleThemeSwitch() {
    if (onToggleTheme) {
      onToggleTheme();
    } else {
      setLocalTheme((prev) => (prev === "light" ? "dark" : "light"));
    }
  }

  return (
    <div
      data-theme={resolvedTheme}
      className="hz-root flex min-h-screen flex-col bg-[var(--background)] text-[var(--foreground)]"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius)] bg-[var(--primary)] text-[var(--primary-foreground)]">
              <Aperture size={18} weight="bold" aria-hidden="true" />
            </span>
            <div className="flex flex-col">
              <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-tight text-[var(--foreground)]">
                {brandName}
              </span>
              <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--muted-foreground)]">
                {brandSubtitle}
              </span>
            </div>
          </div>

          <nav
            aria-label="Primary studio navigation"
            className="flex min-w-0 items-center gap-1 overflow-x-auto"
          >
            {navItems.map((item) => {
              const isActive = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)]"
              >
                <Command size={14} weight="regular" aria-hidden="true" />
                <span>Quick Jump</span>
                <kbd className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                  ⌘K
                </kbd>
              </button>
            )}

            <button
              type="button"
              onClick={handleThemeSwitch}
              aria-label={`Switch to ${resolvedTheme === "light" ? "dark" : "light"} studio mode`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:border-[var(--primary)]"
            >
              {resolvedTheme === "light" ? (
                <Moon size={15} weight="regular" aria-hidden="true" />
              ) : (
                <Sun size={15} weight="regular" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-[var(--hz-studio-border)] bg-[var(--hz-studio-dark)] text-[var(--hz-studio-ink)]">
        <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-4 px-4 py-8 text-xs sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-2">
            <Aperture size={16} weight="bold" aria-hidden="true" />
            <span className="font-medium">{footerMeta}</span>
          </div>
          <span className="font-mono text-[11px] text-[var(--hz-studio-muted)]">
            horizon-optics.example.com
          </span>
        </div>
      </footer>
    </div>
  );
}
