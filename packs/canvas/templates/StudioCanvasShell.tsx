"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { List, MagnifyingGlass, X } from "@phosphor-icons/react";

export interface NavItem {
  id: string;
  label: string;
  badge?: string;
}

/**
 * Token-driven Canvas Multiplayer Studio shell with Light/Dark theme parity,
 * accessible mobile dialog drawer (Esc dismissal + focus restore), and ⌘K command trigger.
 */
export function StudioCanvasShell({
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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--topbar-bg)] backdrop-blur-md px-4 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle studio navigation"
            aria-expanded={mobileOpen}
            className="sm:hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--foreground)] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <List className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <span className="truncate font-semibold tracking-tight text-sm text-[var(--foreground)]">
            {brand}
          </span>
        </div>

        <nav className="hidden sm:flex items-center gap-1.5" aria-label="Studio navigation">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => onSelect(item.id)}
                className={`rounded-[var(--radius)] px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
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
            className="inline-flex items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
          >
            <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Search</span>
            <kbd className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--background)] px-1 text-[10px]">
              ⌘K
            </kbd>
          </button>
        )}
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile studio navigation"
          className="sm:hidden border-b border-[var(--border)] bg-[var(--surface)] p-3 space-y-1 cv-prompt-pop"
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
                  closeMobile();
                }}
                className={`flex w-full items-center justify-between rounded-[var(--radius)] px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "text-[var(--foreground)] hover:bg-[var(--background)]"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="font-mono text-[10px] tabular-nums opacity-80">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      <main id="main-content" className="flex-1 bg-[var(--app-bg)] p-4 sm:p-6">
        {children}
      </main>
    </div>
  );
}
