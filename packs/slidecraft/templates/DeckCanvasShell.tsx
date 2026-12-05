"use client";

import { useState, type ReactNode } from "react";
import { Command, List, Moon, Play, PresentationChart, Sun, X } from "@phosphor-icons/react";

export interface DeckNavItem {
  id: string;
  label: string;
}

export interface DeckCanvasShellProps {
  brandName?: string;
  deckTitle?: string;
  navItems?: DeckNavItem[];
  activeNavId?: string;
  onSelectNav?: (id: string) => void;
  onOpenCommand?: () => void;
  onPresent?: () => void;
  theme?: "dark" | "light";
  onToggleTheme?: () => void;
  children: ReactNode;
}

const DEFAULT_NAV: DeckNavItem[] = [
  { id: "home", label: "Home" },
  { id: "editor", label: "Editor" },
  { id: "decks", label: "Decks" },
  { id: "pricing", label: "Pricing" },
  { id: "settings", label: "Settings" },
  { id: "docs", label: "Docs" },
];

/**
 * Responsive Slidecraft presentation studio shell with sticky twilight topbar,
 * skip link, keyboard command trigger, dark/light sky-paper switch, and mobile drawer.
 */
export function DeckCanvasShell({
  brandName = "Slidecraft",
  deckTitle = "Northstar Q4 Expansion",
  navItems = DEFAULT_NAV,
  activeNavId = "editor",
  onSelectNav,
  onOpenCommand,
  onPresent,
  theme = "dark",
  onToggleTheme,
  children,
}: DeckCanvasShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div
      data-theme={theme}
      className="sc-root min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--sc-topbar-bg)] backdrop-blur-md">
        <div className="mx-auto flex h-15 max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--primary)] text-[var(--primary-foreground)]">
              <PresentationChart size={18} weight="fill" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block truncate text-sm font-bold tracking-tight text-[var(--foreground)]">
                {brandName}
              </span>
              <span className="hidden truncate font-mono text-[11px] text-[var(--muted-foreground)] sm:block">
                {deckTitle}
              </span>
            </div>
          </div>

          <nav aria-label="Slidecraft navigation" className="hidden items-center gap-1 lg:flex">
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
                      : "text-[var(--muted-foreground)] hover:bg-[var(--sc-surface-hover)] hover:text-[var(--foreground)]"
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
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--muted-foreground)] hover:border-[var(--sc-border-strong)] hover:text-[var(--foreground)] cursor-pointer"
              >
                <Command size={14} aria-hidden="true" />
                <span className="hidden font-mono text-[11px] sm:inline">K</span>
              </button>
            )}

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Switch to light paper theme" : "Switch to twilight dark theme"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--sc-border-strong)] cursor-pointer"
              >
                {theme === "dark" ? (
                  <Sun size={15} weight="regular" aria-hidden="true" />
                ) : (
                  <Moon size={15} weight="regular" aria-hidden="true" />
                )}
              </button>
            )}

            {onPresent && (
              <button
                type="button"
                onClick={onPresent}
                className="sc-pill-cta inline-flex h-9 items-center gap-1.5 px-4 text-xs font-bold cursor-pointer"
              >
                <Play size={13} weight="fill" aria-hidden="true" />
                <span>Present</span>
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
            aria-label="Mobile Slidecraft navigation"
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
                        : "bg-[var(--app-bg)] text-[var(--foreground)]"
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
