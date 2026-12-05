"use client";

import type { ReactNode } from "react";
import {
  BookOpen,
  GearSix,
  House,
  ListBullets,
  MagnifyingGlass,
  Moon,
  PhoneCall,
  SlidersHorizontal,
  Sun,
  Tag,
} from "@phosphor-icons/react";

export type CatalogNavId =
  | "home"
  | "configure"
  | "catalog"
  | "orders"
  | "settings"
  | "docs";

export interface CatalogNavItem {
  id: CatalogNavId;
  label: string;
}

export interface CatalogFrameShellProps {
  brandName?: string;
  tagline?: string;
  phoneNumber?: string;
  edition?: string;
  activeNav: CatalogNavId;
  onSelectNav: (id: CatalogNavId) => void;
  onOpenFinder?: () => void;
  showPageFrame?: boolean;
  darkMode?: boolean;
  onToggleTheme?: () => void;
  navItems?: readonly CatalogNavItem[];
  children: ReactNode;
}

const DEFAULT_NAV_ITEMS: readonly CatalogNavItem[] = [
  { id: "home", label: "Home" },
  { id: "configure", label: "Configure" },
  { id: "catalog", label: "Catalog" },
  { id: "orders", label: "Direct Orders" },
  { id: "settings", label: "Settings" },
  { id: "docs", label: "Docs" },
];

const NAV_ICON_MAP: Record<CatalogNavId, typeof House> = {
  home: House,
  configure: SlidersHorizontal,
  catalog: ListBullets,
  orders: Tag,
  settings: GearSix,
  docs: BookOpen,
};

/**
 * Framed 1996 enterprise hardware catalog shell with literal black outer border,
 * masthead phone callout, primary catalog tab bar, and accessible skip link.
 */
export function CatalogFrameShell({
  brandName = "RETRO96 COMPUTING",
  tagline = "BUILD YOUR OWN WORKSTATION. DIRECT.",
  phoneNumber = "1-800-555-0196",
  edition = "v2.2.0",
  activeNav,
  onSelectNav,
  onOpenFinder,
  showPageFrame = true,
  darkMode = false,
  onToggleTheme,
  navItems = DEFAULT_NAV_ITEMS,
  children,
}: CatalogFrameShellProps) {
  return (
    <div
      className={`min-h-screen w-full ${
        showPageFrame ? "bg-[var(--r9-frame)] p-1 sm:p-2" : "bg-[var(--background)]"
      } text-[var(--foreground)]`}
    >
      <a
        href="#r9-main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 rounded-none border border-[var(--border)] bg-[var(--r9-sticker-yellow)] px-3 py-2 font-sans text-xs font-bold uppercase text-[var(--r9-sticker-ink)]"
      >
        Skip to main catalog
      </a>

      <div className="mx-auto flex min-h-[calc(100vh-16px)] max-w-[1280px] flex-col rounded-none border border-[var(--border)] bg-[var(--background)]">
        <header className="border-b border-[var(--border)]">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[var(--r9-frame)] px-4 py-2.5 text-[var(--r9-canvas)]">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectNav("home")}
                className="rounded-none border border-[var(--r9-sticker-yellow)] bg-[var(--r9-sticker-yellow)] px-2.5 py-1 font-display text-xs font-extrabold uppercase tracking-[0.06em] text-[var(--r9-sticker-ink)]"
              >
                {brandName}
              </button>
              <span className="font-display text-xs font-bold uppercase tracking-[0.04em] text-[var(--r9-canvas)]">
                {tagline}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 border border-[var(--r9-crimson)] bg-[var(--r9-crimson)] px-2 py-1 font-mono text-xs font-bold tabular-nums text-[var(--r9-on-crimson)]">
                <PhoneCall size={13} weight="bold" aria-hidden="true" />
                <span>{phoneNumber}</span>
              </span>
              {onOpenFinder && (
                <button
                  type="button"
                  onClick={onOpenFinder}
                  className="inline-flex items-center gap-1.5 rounded-none border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-sans text-xs font-bold text-[var(--foreground)]"
                >
                  <MagnifyingGlass size={13} weight="bold" aria-hidden="true" />
                  <span>Find</span>
                  <kbd className="border border-[var(--border)] bg-[var(--background)] px-1 font-mono text-[10px]">
                    Ctrl+K
                  </kbd>
                </button>
              )}
              {onToggleTheme && (
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={darkMode ? "Switch to Light Catalog" : "Switch to CRT Dark"}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-none border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]"
                >
                  {darkMode ? (
                    <Sun size={14} weight="bold" aria-hidden="true" />
                  ) : (
                    <Moon size={14} weight="bold" aria-hidden="true" />
                  )}
                </button>
              )}
            </div>
          </div>

          <nav
            aria-label="Primary catalog"
            className="flex items-center gap-1 overflow-x-auto bg-[var(--surface)] px-3 py-1.5"
          >
            {navItems.map((item) => {
              const Icon = NAV_ICON_MAP[item.id];
              const isActive = item.id === activeNav;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => onSelectNav(item.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-none border px-3 py-1.5 font-sans text-xs font-bold uppercase tracking-[0.03em] transition-colors ${
                    isActive
                      ? "border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]"
                      : "border-transparent bg-transparent text-[var(--muted-foreground)] hover:border-[var(--border)] hover:bg-[var(--background)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <Icon size={13} weight="bold" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <span className="ml-auto hidden shrink-0 font-mono text-[11px] font-semibold text-[var(--muted-foreground)] sm:inline">
              EDITION {edition}
            </span>
          </nav>
        </header>

        <main id="r9-main-content" className="flex-1 p-4 sm:p-6">
          {children}
        </main>

        <footer className="border-t border-[var(--border)] bg-[var(--muted)] px-4 py-4 text-xs text-[var(--muted-foreground)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono font-semibold text-[var(--foreground)]">
              {brandName} · Direct Catalog {edition}
            </span>
            <span>
              Built to order · 48-hour factory burn-in · RFC 2606 demonstration catalog
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
