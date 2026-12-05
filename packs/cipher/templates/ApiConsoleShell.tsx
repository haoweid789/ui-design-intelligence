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
 * Token-driven Cipher API Console shell with Dark & Light mode parity,
 * skip-to-content landmark, accessible mobile dialog drawer (focus trap, scroll lock,
 * Esc close, focus restore), and ⌘K search trigger.
 */
export function ApiConsoleShell({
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
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!mobileOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuButtonRef.current?.focus();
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
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[var(--radius-sm)] focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:font-mono focus:text-xs focus:font-medium focus:text-[var(--accent-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--topbar-bg)] px-4 backdrop-blur-md sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle console navigation"
            aria-expanded={mobileOpen}
            className="sm:hidden rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--foreground)] hover:border-[var(--accent)] transition-colors cursor-pointer"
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

        <nav className="hidden sm:flex items-center gap-1.5" aria-label="Console navigation">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => onSelect(item.id)}
                className={`rounded-[var(--radius-sm)] px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[var(--accent)] text-[var(--accent-foreground)] font-semibold"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="ml-1.5 font-mono text-[10px] tabular-nums opacity-80">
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
            className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--cp-surface-deep)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted-foreground)] hover:border-[var(--accent)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
          >
            <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Search</span>
            <kbd className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-1 text-[10px] text-[var(--foreground)]">
              ⌘K
            </kbd>
          </button>
        )}
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 sm:hidden bg-[var(--backdrop)] backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        >
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile console navigation"
            className="border-b border-[var(--border)] bg-[var(--surface)] p-4 space-y-1.5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between border-b border-[var(--border)] pb-2.5">
              <span className="font-mono text-xs font-semibold text-[var(--foreground)]">
                {brand}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close console navigation"
                className="rounded-[var(--radius-sm)] border border-[var(--border)] p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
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
                  className={`flex w-full items-center justify-between rounded-[var(--radius-sm)] px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[var(--accent)] text-[var(--accent-foreground)] font-semibold"
                      : "text-[var(--foreground)] hover:bg-[var(--cp-surface-deep)]"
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
        </div>
      )}

      <main id="main-content" className="flex-1 bg-[var(--app-bg)] p-4 sm:p-6">
        {children}
      </main>
    </div>
  );
}
