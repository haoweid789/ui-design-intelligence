"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { List, MagnifyingGlass, X } from "@phosphor-icons/react";

export interface NavItem {
  id: string;
  label: string;
  badge?: string;
}

const DEFAULT_NAV: NavItem[] = [
  { id: "buy", label: "Buy", badge: "142" },
  { id: "rent", label: "Rent" },
  { id: "mortgage", label: "Mortgages" },
  { id: "saved", label: "Saved Homes" },
];

/**
 * Token-driven Estate Property Portal shell with Light/Dark parity,
 * accessible mobile dialog drawer (Esc close + focus restore), and ⌘K search trigger.
 */
export function PropertyPortalShell({
  brand,
  navItems = DEFAULT_NAV,
  activeId = "buy",
  onSelect,
  onOpenCommand,
  children,
}: {
  brand: string;
  navItems?: NavItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  onOpenCommand?: () => void;
  children: ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [internalId, setInternalId] = useState(activeId);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const currentId = onSelect ? activeId : internalId;
  const selectTab = onSelect ?? setInternalId;

  function closeMobileDrawer() {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }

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
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius-btn)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--topbar-bg)] backdrop-blur-md px-4 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle portal navigation"
            aria-expanded={mobileOpen}
            className="sm:hidden rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--card)] p-1.5 text-[var(--foreground)] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <List className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <span className="font-bold tracking-tight text-sm truncate">{brand}</span>
        </div>

        <nav className="hidden sm:flex items-center gap-1.5" aria-label="Property portal navigation">
          {navItems.map((item) => {
            const isActive = currentId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => selectTab(item.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="ml-1.5 font-mono text-[10px] tabular-nums opacity-85">{item.badge}</span>
                )}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onOpenCommand}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1 font-mono text-[11px] text-[var(--muted-foreground)] shadow-[var(--es-shadow-pill)] hover:text-[var(--foreground)] cursor-pointer"
        >
          <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Search</span>
          <kbd className="rounded border border-[var(--border)] px-1 text-[10px]">⌘K</kbd>
        </button>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile property navigation"
          className="sm:hidden border-b border-[var(--border)] bg-[var(--surface)] p-3 space-y-1 shadow-[var(--es-shadow-card)]"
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
                className={`block w-full rounded-[var(--radius-btn)] px-3 py-2 text-left text-xs font-medium cursor-pointer ${
                  isActive
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold"
                    : "text-[var(--foreground)] hover:bg-[var(--background)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      <main id="main-content" className="flex-1 p-4 sm:p-6">
        {children}
      </main>
    </div>
  );
}
