"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Command,
  Lightning,
  MagnifyingGlass,
  Moon,
  SidebarSimple,
  Sun,
  X,
} from "@phosphor-icons/react";

export interface CloudNavItem {
  id: string;
  label: string;
  code?: string;
  icon: ReactNode;
  badgeCount?: number;
}

export interface InferenceCloudShellProps {
  brandName?: string;
  regionLabel?: string;
  fleetThroughput?: string;
  breadcrumb: string;
  navItems: CloudNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onOpenCommand?: () => void;
  theme?: "dark" | "light";
  onToggleTheme?: () => void;
  topRightAction?: ReactNode;
  children: ReactNode;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Zephyr inference cloud console shell: skip link, horizontally collapsible
 * monochrome navigation rail, accessible mobile drawer (focus trap, scroll
 * lock, nested Escape, and focus restoration), and sticky throughput header.
 */
export function InferenceCloudShell({
  brandName = "ZEPHYR",
  regionLabel = "KESTREL-US-W2",
  fleetThroughput = "1.84M tok/s · NOMINAL",
  breadcrumb,
  navItems,
  activeNavId,
  onSelectNav,
  onOpenCommand,
  theme = "dark",
  onToggleTheme,
  topRightAction,
  children,
}: InferenceCloudShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [railCollapsed, setRailCollapsed] = useState(false);
  const drawerRef = useRef<HTMLElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!mobileOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuTriggerRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const drawer = drawerRef.current;
    const initialFocusables = drawer?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    if (initialFocusables && initialFocusables.length > 0) {
      initialFocusables[0].focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setMobileOpen(false);
        return;
      }
      if (e.key === "Tab" && drawer) {
        const focusables = Array.from(drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const renderRailContent = (isMobile: boolean) => (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex h-14 items-center justify-between border-b border-[var(--border)] px-4">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-[var(--foreground)]">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 rounded-[var(--radius)] bg-[var(--primary)]"
            />
            <span>{brandName}</span>
          </div>
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation drawer"
              className="rounded-[var(--radius)] border border-[var(--border)] p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="px-4 pt-4 pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
          [01] INFERENCE CLOUD
        </div>

        <nav aria-label="Inference cloud navigation" className="space-y-0.5 px-2">
          {navItems.map((item, idx) => {
            const active = item.id === activeNavId;
            const code = item.code ?? `0${idx + 1}`;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  onSelectNav(item.id);
                  if (isMobile) setMobileOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-[var(--radius-btn)] px-3 py-2 text-[13px] transition-colors ${
                  active
                    ? "border-l-2 border-[var(--primary)] bg-[var(--accent-wash)] text-[var(--foreground)] font-medium"
                    : "border-l-2 border-transparent text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                </span>
                {typeof item.badgeCount === "number" && item.badgeCount > 0 ? (
                  <span className="rounded-[var(--radius)] border border-[var(--zp-orange-border)] bg-[var(--zp-orange-wash)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--primary)] tabular-nums">
                    {item.badgeCount}
                  </span>
                ) : (
                  <span className="font-mono text-[10px] text-[var(--muted-foreground)] tabular-nums">
                    [{code}]
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="m-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--app-bg)] p-3 font-mono text-[11px]">
        <div className="truncate font-semibold tracking-[0.06em] text-[var(--foreground)]">
          {regionLabel}
        </div>
        <div className="mt-1.5 flex items-center gap-1.5 text-[var(--highlight)] tabular-nums">
          <Lightning className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
          <span className="truncate">{fleetThroughput}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="zp-root flex min-h-screen bg-[var(--app-bg)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[var(--radius-btn)] focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--focus-ring)]"
      >
        Skip to content
      </a>

      {!railCollapsed && (
        <aside className="hidden lg:block w-60 shrink-0 border-r border-[var(--border)] bg-[var(--surface)]">
          {renderRailContent(false)}
        </aside>
      )}

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-[var(--backdrop)] backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Inference navigation menu"
            className="zp-cell-snap h-full w-64 border-r border-[var(--zp-border-strong)] bg-[var(--surface)] shadow-[var(--zp-shadow-overlay)]"
            onClick={(e) => e.stopPropagation()}
          >
            {renderRailContent(true)}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--zp-topbar-bg)] px-4 backdrop-blur-md lg:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--foreground)]"
            >
              <SidebarSimple className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setRailCollapsed((prev) => !prev)}
              aria-label={railCollapsed ? "Expand navigation rail" : "Collapse navigation rail"}
              aria-pressed={railCollapsed}
              className="hidden lg:inline-flex rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--muted-foreground)] hover:border-[var(--zp-border-strong)] hover:text-[var(--foreground)]"
            >
              <SidebarSimple className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <div className="truncate font-mono text-xs uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
              {breadcrumb}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onOpenCommand && (
              <button
                type="button"
                onClick={onOpenCommand}
                className="hidden sm:inline-flex h-8 items-center gap-2 rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-xs text-[var(--muted-foreground)] hover:border-[var(--zp-border-strong)] hover:text-[var(--foreground)] transition-colors"
              >
                <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Command...</span>
                <kbd className="inline-flex items-center gap-0.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--zp-surface-hover)] px-1 text-[10px] text-[var(--foreground)]">
                  <Command className="h-2.5 w-2.5" aria-hidden="true" />K
                </kbd>
              </button>
            )}

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={
                  theme === "dark"
                    ? "Switch to daylight blueprint sheet"
                    : "Switch to dark monochrome blueprint"
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:border-[var(--zp-border-strong)] hover:text-[var(--foreground)] transition-colors"
              >
                {theme === "dark" ? (
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            )}

            {topRightAction}
          </div>
        </header>

        <main id="main-content" className="flex-1 p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
