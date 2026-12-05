"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { List, MagnifyingGlass, X } from "@phosphor-icons/react";

export interface NavItem {
  id: string;
  label: string;
  badge?: string;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Token-driven Chrono Scheduling shell supporting Light & Dark themes,
 * accessible mobile dialog drawer (Esc close, focus trap, focus restore), and ⌘K command trigger.
 */
export function BookingCalendarShell({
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
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!mobileOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        toggleButtonRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const drawer = drawerRef.current;
    const focusables = drawer?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    if (focusables && focusables.length > 0) {
      focusables[0].focus();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileOpen(false);
        return;
      }
      if (e.key === "Tab" && drawer) {
        const items = Array.from(drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--app-bg)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--topbar-bg)] px-4 backdrop-blur-md sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle scheduling navigation"
            aria-expanded={mobileOpen}
            className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-1.5 text-[var(--foreground)] sm:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <List className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <span className="truncate text-sm font-bold tracking-tight text-[var(--foreground)]">{brand}</span>
        </div>

        <nav className="hidden items-center gap-1.5 sm:flex" aria-label="Scheduling navigation">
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
                    ? "bg-[var(--primary)] font-semibold text-[var(--primary-foreground)] shadow-[var(--cr-inset-bevel)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="ml-1.5 font-mono text-[10px] tabular-nums opacity-80">{item.badge}</span>
                )}
              </button>
            );
          })}
        </nav>

        {onOpenCommand && (
          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted-foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-1 text-[10px] text-[var(--foreground)]">
              ⌘K
            </kbd>
          </button>
        )}
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-[var(--backdrop)] backdrop-blur-xs sm:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile scheduling navigation"
            className="border-b border-[var(--border)] bg-[var(--card)] p-4 shadow-[var(--cr-shadow-overlay)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--muted-foreground)]">{brand}</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation"
                className="rounded-[var(--radius)] border border-[var(--border)] p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="space-y-1">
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
                    }}
                    className={`flex w-full items-center justify-between rounded-[var(--radius)] px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[var(--primary)] font-semibold text-[var(--primary-foreground)] shadow-[var(--cr-inset-bevel)]"
                        : "text-[var(--foreground)] hover:bg-[var(--surface)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="font-mono text-[10px] tabular-nums opacity-80">{item.badge}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <main id="main-content" className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6">
        {children}
      </main>
    </div>
  );
}
