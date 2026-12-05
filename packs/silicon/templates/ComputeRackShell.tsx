"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Command, Cpu, List, X } from "@phosphor-icons/react";

export interface RackNavItem {
  id: string;
  label: string;
  href?: string;
  badge?: string;
}

export interface ComputeRackShellProps {
  brandName?: string;
  clusterTag?: string;
  navItems: RackNavItem[];
  activeId: string;
  onNavigate?: (id: string) => void;
  onOpenCommandPalette?: () => void;
  headerActions?: ReactNode;
  sidebarFooter?: ReactNode;
  children: ReactNode;
}

/**
 * Silicon Compute rack shell with sticky topbar, collapsible mobile drawer,
 * skip-to-content link, Escape dismissal, and 100% semantic CSS custom properties.
 */
export function ComputeRackShell({
  brandName = "Silicon Compute",
  clusterTag = "KESTREL-X4 FABRIC",
  navItems,
  activeId,
  onNavigate,
  onOpenCommandPalette,
  headerActions,
  sidebarFooter,
  children,
}: ComputeRackShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!drawerOpen) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setDrawerOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  const handleSelect = (id: string) => {
    onNavigate?.(id);
    setDrawerOpen(false);
  };

  return (
    <div className="min-h-screen bg-[var(--app-bg)] text-[var(--foreground)] font-sans antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] rounded-[var(--radius)] bg-[var(--primary)] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 h-14 border-b border-[var(--border)] bg-[var(--topbar-bg)] backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 lg:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--accent)] lg:hidden cursor-pointer"
            >
              <List size={18} aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2.5 min-w-0">
              <span
                aria-hidden="true"
                className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius)] bg-[var(--primary)] text-[var(--primary-foreground)] shrink-0"
              >
                <Cpu size={16} weight="bold" />
              </span>
              <div className="min-w-0">
                <div className="truncate font-display text-lg font-bold uppercase leading-none tracking-wide text-[var(--foreground)]">
                  {brandName}
                </div>
                <div className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                  {clusterTag}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open command palette"
                className="inline-flex h-9 items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-xs text-[var(--muted-foreground)] hover:border-[var(--accent)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
              >
                <Command size={14} aria-hidden="true" />
                <span className="hidden sm:inline">Search cluster</span>
                <kbd className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 text-[10px] text-[var(--foreground)]">
                  ⌘K
                </kbd>
              </button>
            )}
            {headerActions}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)]">
        <aside
          aria-label="Primary compute navigation"
          className="hidden lg:flex lg:min-h-[calc(100vh-3.5rem)] lg:flex-col lg:justify-between border-r border-[var(--border)] bg-[var(--background)] p-4"
        >
          <nav className="space-y-1">
            <div className="mb-2 flex items-center gap-2 px-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
              <span className="si-corner-square" aria-hidden="true" />
              <span>Compute Modules</span>
            </div>
            {navItems.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={`flex w-full items-center justify-between rounded-[var(--radius)] border px-3 py-2 text-left text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent-wash)] text-[var(--foreground)]"
                      : "border-transparent text-[var(--muted-foreground)] hover:border-[var(--border)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span className="truncate">{item.label}</span>
                  {item.badge && (
                    <span className="ml-2 rounded-[var(--radius)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] uppercase tabular-nums text-[var(--muted-foreground)]">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {sidebarFooter && (
            <div className="mt-6 border-t border-[var(--border)] pt-4">
              {sidebarFooter}
            </div>
          )}
        </aside>

        <main id="main-content" className="min-w-0 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Compute navigation drawer"
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            className="fixed inset-0 bg-[var(--backdrop)]"
            onClick={() => {
              setDrawerOpen(false);
              triggerRef.current?.focus();
            }}
            aria-hidden="true"
          />
          <div className="relative z-10 flex w-72 max-w-[85vw] flex-col justify-between border-r border-[var(--border)] bg-[var(--background)] p-4">
            <div>
              <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3">
                <span className="font-display text-base font-bold uppercase tracking-wide text-[var(--foreground)]">
                  {brandName}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    triggerRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--accent)] cursor-pointer"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const active = item.id === activeId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      aria-current={active ? "page" : undefined}
                      className={`flex w-full items-center justify-between rounded-[var(--radius)] border px-3 py-2 text-left text-sm font-medium cursor-pointer ${
                        active
                          ? "border-[var(--accent)] bg-[var(--accent-wash)] text-[var(--foreground)]"
                          : "border-transparent text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.badge && (
                        <span className="font-mono text-[10px] tabular-nums text-[var(--muted-foreground)]">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
            {sidebarFooter && (
              <div className="border-t border-[var(--border)] pt-4">
                {sidebarFooter}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
