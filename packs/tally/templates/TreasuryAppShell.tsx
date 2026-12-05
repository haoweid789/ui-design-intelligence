"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Coin,
  MagnifyingGlass,
  Moon,
  SlidersHorizontal,
  Sun,
  X,
} from "@phosphor-icons/react";

export interface TreasuryNavItem {
  id: string;
  label: string;
  badge?: string;
}

const DEFAULT_NAV: TreasuryNavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "ledger", label: "Spend Ledger", badge: "3" },
  { id: "cards", label: "Virtual Cards", badge: "12" },
  { id: "treasury", label: "Treasury" },
  { id: "policies", label: "Policies" },
];

export interface TreasuryAppShellProps {
  brand?: string;
  entity?: string;
  navItems?: TreasuryNavItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  onOpenCommand?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  children: ReactNode;
}

/**
 * Token-driven Tally corporate spend & treasury shell with Light/Dark parity,
 * skip link, Cmd/Ctrl+K command palette shortcut, and accessible mobile drawer
 * with nested Escape handling and focus restoration.
 */
export function TreasuryAppShell({
  brand = "Northstar Treasury",
  entity = "US Operating",
  navItems = DEFAULT_NAV,
  activeId = "ledger",
  onSelect,
  onOpenCommand,
  theme,
  onToggleTheme,
  children,
}: TreasuryAppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [internalId, setInternalId] = useState(activeId);
  const [internalTheme, setInternalTheme] = useState<"light" | "dark">("light");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const currentId = onSelect ? activeId : internalId;
  const selectTab = onSelect ?? setInternalId;
  const currentTheme = theme ?? internalTheme;

  function closeMobileDrawer() {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }

  function handleThemeToggle() {
    if (onToggleTheme) {
      onToggleTheme();
      return;
    }
    const next = currentTheme === "light" ? "dark" : "light";
    setInternalTheme(next);
    if (typeof document !== "undefined") {
      document.documentElement.dataset.theme = next;
    }
  }

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenCommand?.();
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [onOpenCommand]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <div className="tl-root min-h-screen bg-[var(--app-bg)] text-[var(--foreground)] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius-btn)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--topbar-bg)] backdrop-blur-md px-4 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle treasury navigation"
            aria-expanded={mobileOpen}
            className="sm:hidden rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--card)] p-1.5 text-[var(--foreground)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius-btn)] bg-[var(--primary)] text-[var(--primary-foreground)]">
              <Coin className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
            </span>
            <span className="text-sm font-medium tracking-tight truncate">{brand}</span>
            <span className="hidden md:inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
              {entity}
            </span>
          </div>
        </div>

        <nav className="hidden sm:flex items-center gap-1" aria-label="Treasury workspace navigation">
          {navItems.map((item) => {
            const isActive = currentId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => selectTab(item.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                  isActive
                    ? "bg-[var(--tl-charcoal)] text-[var(--tl-on-charcoal)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`ml-1.5 inline-flex items-center rounded-full px-1.5 py-0.2 font-mono text-[10px] tabular-nums ${
                      isActive
                        ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                        : "bg-[var(--surface)] text-[var(--muted-foreground)]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command search"
            className="inline-flex items-center gap-2 rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--card)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--muted-foreground)] hover:border-[var(--tl-border-strong)] hover:text-[var(--foreground)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Search</span>
            <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1 text-[10px] text-[var(--foreground)]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={handleThemeToggle}
            aria-label={`Switch to ${currentTheme === "light" ? "dark" : "light"} mode`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          >
            {currentTheme === "light" ? (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile treasury navigation"
          className="tl-sheet-enter sm:hidden border-b border-[var(--border)] bg-[var(--surface)] p-3 space-y-1 shadow-[var(--tl-shadow-sheet)]"
        >
          {navItems.map((item) => {
            const isActive = currentId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  selectTab(item.id);
                  closeMobileDrawer();
                }}
                className={`flex w-full items-center justify-between rounded-[var(--radius-btn)] px-3 py-2.5 text-left text-xs font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                  isActive
                    ? "bg-[var(--tl-charcoal)] text-[var(--tl-on-charcoal)]"
                    : "text-[var(--foreground)] hover:bg-[var(--card)]"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="rounded-full bg-[var(--primary)] px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-[var(--primary-foreground)]">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      <main id="main-content" className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6">
        {children}
      </main>
    </div>
  );
}
