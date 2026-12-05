"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { List, MagnifyingGlass, X } from "@phosphor-icons/react";

export interface NavItem {
  id: string;
  label: string;
  badge?: string;
}

/**
 * Token-driven Arcade Neo-Brutalist Creator Store shell with Light/Dark parity,
 * accessible mobile dialog drawer (Esc close + focus restore), and ⌘K command trigger.
 */
export function CreatorStoreShell({
  brand,
  navItems,
  activeId,
  onSelect,
  onOpenCommand,
  children,
}: {
  brand: string;
  navItems: NavItem[];
  activeId: string;
  onSelect: (id: string) => void;
  onOpenCommand?: () => void;
  children: ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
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
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius)] focus:border-2 focus:border-[var(--border)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-bold focus:text-[var(--primary-foreground)] focus:shadow-[var(--ar-shadow-pill)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b-2 border-[var(--border)] bg-[var(--topbar-bg)] px-4 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle store navigation"
            aria-expanded={mobileOpen}
            className="sm:hidden rounded-[var(--radius)] border-2 border-[var(--border)] bg-[var(--background)] p-1.5 text-[var(--foreground)] shadow-[var(--ar-shadow-pill)] cursor-pointer"
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="h-4 w-4" weight="bold" />
            ) : (
              <List aria-hidden="true" className="h-4 w-4" weight="bold" />
            )}
          </button>
          <span className="truncate font-black tracking-tight text-sm text-[var(--foreground)]">
            {brand}
          </span>
        </div>

        <nav className="hidden sm:flex items-center gap-1.5" aria-label="Creator store navigation">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => onSelect(item.id)}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-transform cursor-pointer ${
                  isActive
                    ? "border-2 border-[var(--border)] bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--ar-shadow-pill)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="ml-1.5 font-mono text-[10px] tabular-nums opacity-85">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {onOpenCommand && (
          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex items-center gap-2 rounded-[var(--radius)] border-2 border-[var(--border)] bg-[var(--background)] px-2.5 py-1 font-mono text-[11px] font-bold text-[var(--foreground)] shadow-[var(--ar-shadow-pill)] hover:bg-[var(--highlight)] hover:text-[var(--highlight-foreground)] cursor-pointer transition-colors"
          >
            <MagnifyingGlass aria-hidden="true" className="h-3.5 w-3.5" weight="bold" />
            <span>Search</span>
            <kbd className="rounded-[var(--radius)] border border-[var(--border)] px-1 text-[10px]">
              ⌘K
            </kbd>
          </button>
        )}
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile store navigation"
          className="sm:hidden border-b-2 border-[var(--border)] bg-[var(--surface)] p-3 space-y-1.5"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  onSelect(item.id);
                  setMobileOpen(false);
                  menuButtonRef.current?.focus();
                }}
                className={`flex w-full items-center justify-between rounded-[var(--radius)] border-2 px-3 py-2 text-left text-xs font-bold cursor-pointer ${
                  isActive
                    ? "border-[var(--border)] bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--ar-shadow-pill)]"
                    : "border-transparent text-[var(--foreground)] hover:border-[var(--border)] hover:bg-[var(--background)]"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="font-mono text-[10px] tabular-nums opacity-85">
                    {item.badge}
                  </span>
                )}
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
