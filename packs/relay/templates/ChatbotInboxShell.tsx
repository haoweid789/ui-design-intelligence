"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { List, MagnifyingGlass, X } from "@phosphor-icons/react";

export interface NavItem {
  id: string;
  label: string;
  badge?: string;
}

const DEFAULT_NAV: NavItem[] = [
  { id: "inbox", label: "Inbox", badge: "12" },
  { id: "copilot", label: "AI Agent" },
  { id: "knowledge", label: "Knowledge Base" },
  { id: "workflows", label: "Workflows" },
];

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Token-driven Relay Support Inbox shell with full Light/Dark semantic parity,
 * accessible mobile dialog drawer (focus trap, scroll lock, Esc close, focus restore),
 * skip-to-content link, and ⌘K command palette trigger.
 */
export function ChatbotInboxShell({
  brand,
  navItems = DEFAULT_NAV,
  activeId = "inbox",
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
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  const currentId = onSelect ? activeId : internalId;
  const selectTab = onSelect ?? setInternalId;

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
    <div className="flex min-h-screen flex-col bg-[var(--app-bg)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[var(--radius)] focus:bg-[var(--primary)] focus:px-3.5 py-1.5 focus:text-xs focus:font-medium focus:text-[var(--primary-foreground)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--focus-ring)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--topbar-bg)] px-4 backdrop-blur-md sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle support navigation"
            aria-expanded={mobileOpen}
            className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-1.5 text-[var(--foreground)] transition-colors hover:border-[var(--primary)] sm:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <List className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <span className="truncate text-sm font-bold tracking-tight text-[var(--foreground)]">
            {brand}
          </span>
        </div>

        <nav className="hidden items-center gap-1.5 sm:flex" aria-label="Support workspace navigation">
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
                    ? "bg-[var(--primary)] font-semibold text-[var(--primary-foreground)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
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

        <button
          type="button"
          onClick={onOpenCommand}
          className="inline-flex shrink-0 items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted-foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--foreground)] cursor-pointer"
        >
          <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Search</span>
          <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1 text-[10px] text-[var(--foreground)]">
            ⌘K
          </kbd>
        </button>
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
            aria-label="Mobile support navigation"
            onClick={(e) => e.stopPropagation()}
            className="rl-drawer-slide border-b border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--rl-shadow-overlay)]"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[var(--border)] pb-2.5">
              <span className="text-sm font-bold tracking-tight text-[var(--foreground)]">
                {brand}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close support navigation"
                className="rounded-[var(--radius)] p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="space-y-1">
              {navItems.map((item) => {
                const isActive = currentId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => {
                      selectTab(item.id);
                      setMobileOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-[var(--radius)] px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[var(--primary)] font-semibold text-[var(--primary-foreground)]"
                        : "text-[var(--foreground)] hover:bg-[var(--secondary)]"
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
          </div>
        </div>
      )}

      <main id="main-content" className="flex-1 p-4 sm:p-6">
        {children}
      </main>
    </div>
  );
}
