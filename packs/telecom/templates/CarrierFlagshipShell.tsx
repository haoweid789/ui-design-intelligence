"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  CellTower,
  Command,
  List,
  Moon,
  Sun,
  X,
} from "@phosphor-icons/react";

export interface CarrierNavItem {
  id: string;
  label: string;
}

export interface CarrierFlagshipShellProps {
  brandName?: string;
  version?: string;
  navItems?: CarrierNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onOpenPalette?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  children: ReactNode;
}

const DEFAULT_NAV: CarrierNavItem[] = [
  { id: "home", label: "Home" },
  { id: "plans", label: "Plans" },
  { id: "network", label: "Network" },
  { id: "sla", label: "Business SLA" },
  { id: "settings", label: "Settings" },
  { id: "docs", label: "Docs" },
];

/**
 * Telecom Global Carrier architectural 0px flagship shell with charcoal top chrome,
 * skip link, collapsible mobile menu, Cmd/Ctrl+K trigger, and global carrier footer.
 */
export function CarrierFlagshipShell({
  brandName = "Telecom Global",
  version = "2.2.0",
  navItems = DEFAULT_NAV,
  activeNavId,
  onSelectNav,
  onOpenPalette,
  theme = "light",
  onToggleTheme,
  children,
}: CarrierFlagshipShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <div
      data-theme={theme}
      className="tc-root flex min-h-screen flex-col bg-[var(--background)] text-[var(--foreground)]"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-none focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header
        className="sticky top-0 z-40 border-b border-[var(--tc-border-charcoal)] bg-[var(--tc-charcoal)] text-[var(--tc-charcoal-ink)]"
      >
        <div className="mx-auto flex min-h-[56px] w-full max-w-[1320px] items-center justify-between gap-4 px-5">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-[var(--tc-border-charcoal)] text-[var(--tc-charcoal-ink)] lg:hidden"
            >
              {mobileOpen ? <X size={16} weight="bold" aria-hidden="true" /> : <List size={16} weight="bold" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={() => onSelectNav(navItems[0]?.id ?? "home")}
              className="flex items-center gap-2.5 rounded-none text-left"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none bg-[var(--primary)] text-[var(--primary-foreground)]">
                <CellTower size={16} weight="bold" aria-hidden="true" />
              </span>
              <span className="tc-display text-[20px] tracking-[-0.01em] text-[var(--tc-charcoal-ink)]">
                {brandName}
              </span>
              <span className="tc-mono hidden border border-[var(--tc-border-charcoal)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--tc-charcoal-muted)] sm:inline">
                v{version}
              </span>
            </button>
          </div>

          <nav
            aria-label="Primary carrier navigation"
            className="hidden items-stretch gap-1 lg:flex"
          >
            {navItems.map((item) => {
              const active = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-none px-3.5 py-4 text-[12.5px] font-semibold uppercase tracking-[0.04em] transition-colors ${
                    active
                      ? "text-[var(--tc-charcoal-ink)]"
                      : "text-[var(--tc-charcoal-muted)] hover:text-[var(--tc-charcoal-ink)]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--primary)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            {onOpenPalette && (
              <button
                type="button"
                onClick={onOpenPalette}
                className="inline-flex h-9 items-center gap-2 rounded-none border border-[var(--tc-border-charcoal)] bg-[var(--tc-charcoal-surface)] px-3 text-[12px] font-medium text-[var(--tc-charcoal-ink)] transition-colors hover:border-[var(--primary)]"
              >
                <Command size={14} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="tc-mono hidden border border-[var(--tc-border-charcoal)] px-1 text-[10px] text-[var(--tc-charcoal-muted)] md:inline">
                  ⌘K
                </kbd>
              </button>
            )}

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-[var(--tc-border-charcoal)] bg-[var(--tc-charcoal-surface)] text-[var(--tc-charcoal-ink)] transition-colors hover:border-[var(--primary)]"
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

        {mobileOpen && (
          <nav
            aria-label="Mobile carrier navigation"
            className="tc-accordion-open border-t border-[var(--tc-border-charcoal)] bg-[var(--tc-charcoal-surface)] px-5 py-3 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => {
                const active = item.id === activeNavId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectNav(item.id);
                      setMobileOpen(false);
                    }}
                    className={`rounded-none border px-3 py-2.5 text-left text-[12px] font-semibold uppercase tracking-[0.04em] ${
                      active
                        ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                        : "border-[var(--tc-border-charcoal)] text-[var(--tc-charcoal-ink)]"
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

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t-[3px] border-[var(--primary)] bg-[var(--tc-charcoal)] text-[var(--tc-charcoal-ink)]">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-none bg-[var(--primary)] text-[var(--primary-foreground)]">
                <CellTower size={13} weight="bold" aria-hidden="true" />
              </span>
              <span className="tc-display text-[17px]">{brandName}</span>
              <span className="tc-mono text-[11px] text-[var(--tc-charcoal-muted)]">
                v{version}
              </span>
            </div>
            <p className="mt-1.5 text-[12.5px] text-[var(--tc-charcoal-muted)]">
              Northstar 5G Core &amp; Kestrel Fiber sample telemetry · noc@telecom-global.example.com
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[12px]">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectNav(item.id)}
                className="rounded-none text-[var(--tc-charcoal-muted)] underline-offset-4 hover:text-[var(--tc-charcoal-ink)] hover:underline"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
