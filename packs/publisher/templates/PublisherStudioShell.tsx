"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Article,
  BookOpen,
  CreditCard,
  GearSix,
  House,
  MagnifyingGlass,
  Moon,
  Newspaper,
  Plus,
  Sun,
  Users,
  X,
} from "@phosphor-icons/react";

export type PublisherRouteKey =
  | "home"
  | "issues"
  | "members"
  | "plans"
  | "settings"
  | "docs";

export interface PublisherNavItem {
  id: PublisherRouteKey;
  label: string;
  badge?: string;
}

export interface PublisherStudioShellProps {
  brandName?: string;
  publicationName?: string;
  activeRoute?: PublisherRouteKey;
  onRouteChange?: (route: PublisherRouteKey) => void;
  onOpenCommandPalette?: () => void;
  onNewIssue?: () => void;
  darkMode?: boolean;
  onToggleTheme?: () => void;
  navItems?: PublisherNavItem[];
  children: ReactNode;
}

const DEFAULT_NAV: PublisherNavItem[] = [
  { id: "home", label: "Overview" },
  { id: "issues", label: "Issues", badge: "12" },
  { id: "members", label: "Members", badge: "3.5k" },
  { id: "plans", label: "Plans" },
  { id: "settings", label: "Settings" },
  { id: "docs", label: "Docs" },
];

function routeIcon(id: PublisherRouteKey) {
  switch (id) {
    case "home":
      return House;
    case "issues":
      return Article;
    case "members":
      return Users;
    case "plans":
      return CreditCard;
    case "settings":
      return GearSix;
    case "docs":
      return BookOpen;
  }
}

/**
 * Independent Press studio navigation frame with skip link, sticky header,
 * compact 6px primary CTA, Cmd/Ctrl+K trigger, theme switch, and mobile sheet.
 */
export function PublisherStudioShell({
  brandName = "Publisher Press",
  publicationName = "Northstar Review",
  activeRoute = "issues",
  onRouteChange,
  onOpenCommandPalette,
  onNewIssue,
  darkMode = false,
  onToggleTheme,
  navItems = DEFAULT_NAV,
  children,
}: PublisherStudioShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <div
      className="pb-root min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]"
      data-theme={darkMode ? "dark" : "light"}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius)] focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius)] bg-[var(--primary)] text-[var(--primary-foreground)]">
              <Newspaper size={17} weight="bold" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block truncate text-sm font-bold tracking-tight text-[var(--foreground)]">
                {brandName}
              </span>
              <span className="block truncate text-xs text-[var(--muted-foreground)]">
                {publicationName}
              </span>
            </div>
          </div>

          <nav aria-label="Studio navigation" className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = routeIcon(item.id);
              const isActive = item.id === activeRoute;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onRouteChange?.(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-[var(--radius)] px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[var(--surface)] text-[var(--foreground)] font-semibold"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--pb-surface-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <Icon size={15} weight={isActive ? "fill" : "regular"} aria-hidden="true" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="pb-mono rounded-[var(--radius-xs)] bg-[var(--pb-slate-wash)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--muted-foreground)]">
                      {item.badge}
                    </span>
                  )}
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
                className="inline-flex h-9 items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-medium text-[var(--muted-foreground)] hover:border-[var(--pb-border-strong)] hover:text-[var(--foreground)]"
              >
                <MagnifyingGlass size={14} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Search studio</span>
                <kbd className="pb-mono hidden sm:inline rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 text-[10px]">
                  ⌘K
                </kbd>
              </button>
            )}

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={darkMode ? "Switch to light editorial theme" : "Switch to dark studio theme"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--pb-surface-hover)]"
              >
                {darkMode ? <Sun size={16} weight="bold" aria-hidden="true" /> : <Moon size={16} weight="bold" aria-hidden="true" />}
              </button>
            )}

            <button
              type="button"
              onClick={onNewIssue ?? (() => onRouteChange?.("issues"))}
              className="pb-btn-primary h-9 px-3.5 text-xs sm:text-sm"
            >
              <Plus size={14} weight="bold" aria-hidden="true" />
              <span>New issue</span>
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle mobile navigation"
              className="inline-flex h-9 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] px-2.5 text-xs font-semibold text-[var(--foreground)] lg:hidden"
            >
              {mobileOpen ? <X size={16} weight="bold" aria-hidden="true" /> : "Menu"}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 lg:hidden">
            <div className="flex flex-wrap gap-1.5">
              {navItems.map((item) => {
                const isActive = item.id === activeRoute;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onRouteChange?.(item.id);
                      setMobileOpen(false);
                    }}
                    className={`rounded-[var(--radius)] px-3 py-1.5 text-xs font-semibold ${
                      isActive
                        ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                        : "bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>
    </div>
  );
}
