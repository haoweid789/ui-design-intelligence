"use client";

import { useState, type ReactNode } from "react";
import {
  Bag,
  BookOpen,
  CalendarBlank,
  Command,
  Crown,
  Flame,
  GearSix,
  House,
  Lightning,
  List,
  Moon,
  Sun,
  X,
} from "@phosphor-icons/react";

export type StoreNavId = "home" | "drops" | "releases" | "pricing" | "settings" | "docs";

export interface StoreNavItem {
  id: StoreNavId;
  label: string;
}

export interface AthleticDropShellProps {
  activeNav: StoreNavId;
  onSelectNav: (id: StoreNavId) => void;
  bagCount: number;
  onOpenBag: () => void;
  onOpenPalette?: () => void;
  darkMode?: boolean;
  onToggleTheme?: () => void;
  navItems?: readonly StoreNavItem[];
  children: ReactNode;
}

const DEFAULT_NAV: readonly StoreNavItem[] = [
  { id: "home", label: "Home" },
  { id: "drops", label: "Drops" },
  { id: "releases", label: "Releases" },
  { id: "pricing", label: "Member Club" },
  { id: "settings", label: "Settings" },
  { id: "docs", label: "Docs" },
];

function NavIcon({ id }: { id: StoreNavId }) {
  switch (id) {
    case "home":
      return <House size={16} aria-hidden="true" />;
    case "drops":
      return <Flame size={16} aria-hidden="true" />;
    case "releases":
      return <CalendarBlank size={16} aria-hidden="true" />;
    case "pricing":
      return <Crown size={16} aria-hidden="true" />;
    case "settings":
      return <GearSix size={16} aria-hidden="true" />;
    case "docs":
      return <BookOpen size={16} aria-hidden="true" />;
  }
}

/**
 * Sportline — Athletic Retail flagship storefront shell with skip link,
 * monochrome top bar, collapsible mobile nav, and stark black pill Bag trigger.
 */
export function AthleticDropShell({
  activeNav,
  onSelectNav,
  bagCount,
  onOpenBag,
  onOpenPalette,
  darkMode = false,
  onToggleTheme,
  navItems = DEFAULT_NAV,
  children,
}: AthleticDropShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div
      className="sp2-root min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 px-4 py-2 text-sm font-bold"
        style={{
          backgroundColor: "var(--primary)",
          color: "var(--primary-foreground)",
          borderRadius: "var(--radius-pill)",
        }}
      >
        Skip to main content
      </a>

      <header
        className="sticky top-0 z-30 border-b"
        style={{
          backgroundColor: "var(--background)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close storefront menu" : "Open storefront menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center border lg:hidden"
              style={{
                borderColor: "var(--border)",
                borderRadius: "var(--radius)",
                backgroundColor: "var(--surface)",
                color: "var(--foreground)",
              }}
            >
              {mobileOpen ? <X size={18} /> : <List size={18} />}
            </button>

            <div className="flex items-center gap-2 min-w-0">
              <span
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center"
                style={{
                  backgroundColor: "var(--primary)",
                  color: "var(--primary-foreground)",
                  borderRadius: "var(--radius)",
                }}
              >
                <Lightning size={16} weight="fill" aria-hidden="true" />
              </span>
              <span className="sp2-display truncate text-xl font-extrabold tracking-wide">
                SPORTLINE
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onOpenPalette ? (
              <button
                type="button"
                onClick={onOpenPalette}
                aria-label="Search drops"
                className="inline-flex h-9 items-center gap-2 border px-3 text-xs font-semibold"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                  color: "var(--foreground)",
                  borderRadius: "var(--radius-pill)",
                }}
              >
                <Command size={14} aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd
                  className="sp2-mono border px-1.5 py-0.5 text-[11px]"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--background)",
                    borderRadius: "var(--radius-xs)",
                    color: "var(--muted-foreground)",
                  }}
                >
                  ⌘K
                </kbd>
              </button>
            ) : null}

            {onToggleTheme ? (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={darkMode ? "Switch to light gallery" : "Switch to dark gallery"}
                className="inline-flex h-9 w-9 items-center justify-center border"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                  color: "var(--foreground)",
                  borderRadius: "var(--radius-pill)",
                }}
              >
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            ) : null}

            <button
              type="button"
              onClick={onOpenBag}
              className="sp2-pill-press inline-flex h-9 items-center gap-1.5 px-4 text-xs font-bold"
              style={{
                backgroundColor: "var(--primary)",
                color: "var(--primary-foreground)",
                borderRadius: "var(--radius-pill)",
              }}
            >
              <Bag size={14} weight="bold" aria-hidden="true" />
              <span>Bag</span>
              <span className="sp2-mono">({bagCount})</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1440px] flex-1">
        <aside
          aria-label="Storefront navigation"
          className={`${
            mobileOpen ? "fixed inset-y-14 left-0 z-20 block shadow-lg" : "hidden"
          } w-52 shrink-0 border-r p-4 lg:static lg:block lg:shadow-none`}
          style={{
            backgroundColor: "var(--app-bg)",
            borderColor: "var(--border)",
          }}
        >
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = item.id === activeNav;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectNav(item.id);
                    setMobileOpen(false);
                  }}
                  aria-current={active ? "page" : undefined}
                  className="flex items-center gap-2.5 px-3 py-2 text-left text-sm font-bold transition-colors"
                  style={{
                    borderRadius: "var(--radius)",
                    backgroundColor: active ? "var(--primary)" : "transparent",
                    color: active ? "var(--primary-foreground)" : "var(--muted-foreground)",
                  }}
                >
                  <NavIcon id={item.id} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
