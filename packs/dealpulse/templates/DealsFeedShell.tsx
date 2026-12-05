"use client";

import { useState, type ReactNode } from "react";
import {
  BellRinging,
  BookOpen,
  Command,
  Flame,
  GearSix,
  House,
  List,
  Moon,
  Plus,
  ShieldCheck,
  Sun,
  Tag,
  X,
} from "@phosphor-icons/react";

export type DealsNavId = "home" | "feed" | "alerts" | "pricing" | "settings" | "docs";

export interface DealsNavItem {
  id: DealsNavId;
  label: string;
  count?: number;
}

export interface DealsFeedShellProps {
  activeNav: DealsNavId;
  onSelectNav: (id: DealsNavId) => void;
  onOpenPalette?: () => void;
  onPostDeal?: () => void;
  darkMode?: boolean;
  onToggleTheme?: () => void;
  navItems?: readonly DealsNavItem[];
  railContent?: ReactNode;
  children: ReactNode;
}

const DEFAULT_NAV: readonly DealsNavItem[] = [
  { id: "home", label: "Hottest" },
  { id: "feed", label: "Feed", count: 8 },
  { id: "alerts", label: "Alerts", count: 4 },
  { id: "pricing", label: "Merchant Verified" },
  { id: "settings", label: "Settings" },
  { id: "docs", label: "Docs" },
];

function NavIcon({ id }: { id: DealsNavId }) {
  switch (id) {
    case "home":
      return <House size={16} aria-hidden="true" />;
    case "feed":
      return <Flame size={16} aria-hidden="true" />;
    case "alerts":
      return <BellRinging size={16} aria-hidden="true" />;
    case "pricing":
      return <ShieldCheck size={16} aria-hidden="true" />;
    case "settings":
      return <GearSix size={16} aria-hidden="true" />;
    case "docs":
      return <BookOpen size={16} aria-hidden="true" />;
  }
}

/**
 * Dealpulse — Community Deals responsive portal shell with skip link,
 * collapsible navigation drawer, Cmd+K trigger, and vivid green Post Deal pill.
 */
export function DealsFeedShell({
  activeNav,
  onSelectNav,
  onOpenPalette,
  onPostDeal,
  darkMode = false,
  onToggleTheme,
  navItems = DEFAULT_NAV,
  railContent,
  children,
}: DealsFeedShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div
      className="dp-root min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 px-3 py-2 text-sm font-bold"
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
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center border lg:hidden"
              style={{
                borderColor: "var(--border)",
                borderRadius: "var(--radius-sm)",
                backgroundColor: "var(--background)",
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
                  borderRadius: "var(--radius-pill)",
                }}
              >
                <Tag size={16} weight="bold" aria-hidden="true" />
              </span>
              <span className="truncate text-sm font-extrabold tracking-tight">
                Dealpulse
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onOpenPalette ? (
              <button
                type="button"
                onClick={onOpenPalette}
                aria-label="Search deals"
                className="inline-flex h-9 items-center gap-2 border px-3 text-xs font-semibold"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--background)",
                  color: "var(--foreground)",
                  borderRadius: "var(--radius-pill)",
                }}
              >
                <Command size={14} aria-hidden="true" />
                <span className="hidden sm:inline">Search deals</span>
                <kbd
                  className="dp-mono border px-1.5 py-0.5 text-[11px]"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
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
                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                className="inline-flex h-9 w-9 items-center justify-center border"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--background)",
                  color: "var(--foreground)",
                  borderRadius: "var(--radius-pill)",
                }}
              >
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            ) : null}

            {onPostDeal ? (
              <button
                type="button"
                onClick={onPostDeal}
                className="inline-flex h-9 items-center gap-1.5 px-4 text-xs font-bold"
                style={{
                  backgroundColor: "var(--primary)",
                  color: "var(--primary-foreground)",
                  borderRadius: "var(--radius-pill)",
                }}
              >
                <Plus size={14} weight="bold" aria-hidden="true" />
                <span>Post Deal</span>
              </button>
            ) : null}
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1440px] flex-1">
        <aside
          aria-label="Dealpulse navigation"
          className={`${
            mobileOpen ? "fixed inset-y-14 left-0 z-20 block shadow-lg" : "hidden"
          } w-56 shrink-0 border-r p-4 lg:static lg:block lg:shadow-none`}
          style={{
            backgroundColor: "var(--surface)",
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
                  className="flex items-center justify-between gap-2 px-3 py-2 text-left text-sm font-semibold transition-colors"
                  style={{
                    borderRadius: "var(--radius-sm)",
                    backgroundColor: active ? "var(--dp-green-wash)" : "transparent",
                    color: active ? "var(--primary)" : "var(--muted-foreground)",
                  }}
                >
                  <span className="flex items-center gap-2.5">
                    <NavIcon id={item.id} />
                    <span>{item.label}</span>
                  </span>
                  {typeof item.count === "number" ? (
                    <span
                      className="dp-mono px-1.5 py-0.5 text-[11px]"
                      style={{
                        borderRadius: "var(--radius-xs)",
                        backgroundColor: "var(--background)",
                        color: "var(--muted-foreground)",
                      }}
                    >
                      {item.count}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>

          {railContent ? (
            <div className="mt-6 border-t pt-4" style={{ borderColor: "var(--border)" }}>
              {railContent}
            </div>
          ) : null}
        </aside>

        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
