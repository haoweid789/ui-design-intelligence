"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Command, Diamond, List, Moon, Sun, X } from "@phosphor-icons/react";

export interface NativeNavItem {
  id: string;
  label: string;
  href?: string;
}

export interface NativeToolShellProps {
  brandName?: string;
  version?: string;
  navItems: NativeNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onOpenCommandPalette?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  primaryCtaLabel?: string;
  onPrimaryCta?: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Vectorlab responsive native desktop studio shell with universal skip link,
 * translucent silver-grey header, Cmd+K trigger, theme toggle, and mobile drawer.
 */
export function NativeToolShell({
  brandName = "Vectorlab",
  version = "2.2.0",
  navItems,
  activeNavId,
  onSelectNav,
  onOpenCommandPalette,
  theme = "light",
  onToggleTheme,
  primaryCtaLabel = "Open Inspector",
  onPrimaryCta,
  children,
  footer,
}: NativeToolShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div
      data-theme={theme}
      className="vl-root min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => onSelectNav(navItems[0]?.id ?? "home")}
              className="inline-flex items-center gap-2.5 text-left font-semibold tracking-tight text-[var(--foreground)] cursor-pointer"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[var(--vl-highlight)] text-[var(--vl-highlight-ink)] shadow-sm">
                <Diamond size={17} weight="fill" aria-hidden="true" />
              </span>
              <span className="text-[15px] font-semibold truncate">{brandName}</span>
              <span className="vl-mono hidden sm:inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted-foreground)]">
                v{version}
              </span>
            </button>
          </div>

          <nav
            aria-label="Primary studio navigation"
            className="hidden lg:flex items-center gap-1 min-w-0 overflow-x-auto"
          >
            {navItems.map((item) => {
              const active = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? "bg-[var(--surface)] text-[var(--foreground)] border border-[var(--border)] shadow-xs"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--vl-surface-muted)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open command palette"
                className="inline-flex h-9 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 text-[12.5px] font-medium text-[var(--muted-foreground)] hover:border-[var(--vl-border-strong)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
              >
                <Command size={14} weight="regular" aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="vl-mono hidden md:inline rounded-[5px] border border-[var(--vl-border-strong)] bg-[var(--vl-bg-soft)] px-1.5 py-0.5 text-[10.5px] text-[var(--foreground)]">
                  ⌘K
                </kbd>
              </button>
            )}

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--vl-surface-muted)] transition-colors cursor-pointer"
              >
                {theme === "dark" ? (
                  <Sun size={16} weight="regular" aria-hidden="true" />
                ) : (
                  <Moon size={16} weight="regular" aria-hidden="true" />
                )}
              </button>
            )}

            {onPrimaryCta && (
              <button
                type="button"
                onClick={onPrimaryCta}
                className="vl-gloss-pill hidden sm:inline-flex h-9 items-center gap-1.5 px-4 text-[13px] font-semibold cursor-pointer"
              >
                {primaryCtaLabel}
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X size={16} weight="bold" aria-hidden="true" />
              ) : (
                <List size={16} weight="bold" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-[var(--border)] bg-[var(--surface)] px-5 py-3 flex flex-wrap gap-2"
          >
            {navItems.map((item) => {
              const active = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectNav(item.id);
                    setMobileMenuOpen(false);
                  }}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium cursor-pointer ${
                    active
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "bg-[var(--vl-surface-muted)] text-[var(--foreground)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>

      {footer && (
        <footer className="border-t border-[var(--border)] bg-[var(--app-bg)]">
          {footer}
        </footer>
      )}
    </div>
  );
}
