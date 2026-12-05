"use client";

import { useState, type ReactNode } from "react";
import {
  CaretRight,
  Command,
  Desktop,
  List,
  MagnifyingGlass,
  Moon,
  Package,
  SlidersHorizontal,
  Sun,
  X,
} from "@phosphor-icons/react";

export interface NavItem {
  id: string;
  label: string;
  badge?: string;
}

export interface TechRetailShellProps {
  brandName?: string;
  brandSubtitle?: string;
  navItems: readonly NavItem[];
  activeId: string;
  onSelect: (id: string) => void;
  onOpenPalette?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  cartCount?: number;
  headerRight?: ReactNode;
  children: ReactNode;
}

export function TechRetailShell({
  brandName = "Workstation",
  brandSubtitle = "Hardware Store",
  navItems,
  activeId,
  onSelect,
  onOpenPalette,
  theme = "light",
  onToggleTheme,
  cartCount = 0,
  headerRight,
  children,
}: TechRetailShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="ws-root min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#ws-main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[var(--radius-sm)] focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-md">
        <div className="mx-auto flex min-h-16 max-w-[1240px] items-center justify-between gap-4 px-5 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => onSelect(navItems[0]?.id ?? "home")}
              className="inline-flex items-center gap-2.5 text-left cursor-pointer"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--accent)] text-[var(--accent-foreground)]">
                <Desktop size={18} weight="bold" aria-hidden="true" />
              </span>
              <span className="flex flex-col min-w-0">
                <span className="ws-display text-sm font-semibold leading-tight tracking-tight text-[var(--foreground)]">
                  {brandName}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                  {brandSubtitle}
                </span>
              </span>
            </button>
          </div>

          <nav
            aria-label="Primary store navigation"
            className="hidden md:flex items-center gap-1 overflow-x-auto"
          >
            {navItems.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-sm)] px-3 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--ws-signal-wash)] text-[var(--primary)] font-semibold"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge ? (
                    <span className="ws-tabular rounded-full bg-[var(--secondary)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--foreground)]">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenPalette ? (
              <button
                type="button"
                onClick={onOpenPalette}
                className="inline-flex h-9 items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-medium text-[var(--foreground)] hover:border-[var(--ws-signal-border)] cursor-pointer"
                aria-label="Open command search"
              >
                <MagnifyingGlass size={14} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden lg:inline-flex items-center gap-0.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                  <Command size={10} aria-hidden="true" />K
                </kbd>
              </button>
            ) : null}

            {onToggleTheme ? (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--ws-signal-border)] cursor-pointer"
              >
                {theme === "light" ? (
                  <Moon size={16} weight="regular" aria-hidden="true" />
                ) : (
                  <Sun size={16} weight="regular" aria-hidden="true" />
                )}
              </button>
            ) : null}

            {cartCount > 0 ? (
              <span className="ws-tabular inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--primary)] px-3 text-xs font-semibold text-[var(--primary-foreground)]">
                <Package size={14} weight="bold" aria-hidden="true" />
                {cartCount.toLocaleString("en-US")}
              </span>
            ) : null}

            {headerRight}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] cursor-pointer"
            >
              {mobileOpen ? (
                <X size={16} weight="bold" aria-hidden="true" />
              ) : (
                <List size={16} weight="bold" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <div className="md:hidden border-t border-[var(--border)] bg-[var(--background)] px-5 py-3">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelect(item.id);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-[var(--radius-sm)] px-3 py-2 text-sm font-medium cursor-pointer ${
                      active
                        ? "bg-[var(--ws-signal-wash)] text-[var(--primary)] font-semibold"
                        : "text-[var(--foreground)] hover:bg-[var(--surface)]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <SlidersHorizontal size={14} aria-hidden="true" />
                      {item.label}
                    </span>
                    <CaretRight size={14} weight="bold" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </header>

      <main id="ws-main-content" className="flex-1 w-full">
        {children}
      </main>
    </div>
  );
}
