"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Command,
  MagnifyingGlass,
  Moon,
  Pulse,
  SlidersHorizontal,
  Sun,
  X,
} from "@phosphor-icons/react";

export interface OpsNavItem {
  id: string;
  label: string;
  indexCode?: string;
  icon: ReactNode;
  badgeCount?: number;
}

export interface OperationsShellProps {
  brandName?: string;
  clusterLabel?: string;
  ingestMetric?: string;
  breadcrumb: string;
  navItems: OpsNavItem[];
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
 * Meridian enterprise operations console shell: skip link, horizontally
 * collapsible carbon sidebar, accessible mobile slide drawer (focus trap +
 * scroll lock + nested Escape + focus restoration), and sticky telemetry bar.
 */
export function OperationsShell({
  brandName = "MERIDIAN",
  clusterLabel = "KESTREL-US-EAST-01",
  ingestMetric = "1.42M/s · NOMINAL",
  breadcrumb,
  navItems,
  activeNavId,
  onSelectNav,
  onOpenCommand,
  theme = "dark",
  onToggleTheme,
  topRightAction,
  children,
}: OperationsShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const drawerRef = useRef<HTMLElement>(null);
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

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const renderSidebarBody = (isMobile: boolean) => (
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
          /0.1 OPERATIONS
        </div>

        <nav aria-label="Operations console navigation" className="space-y-0.5 px-2">
          {navItems.map((item, idx) => {
            const active = item.id === activeNavId;
            const code = item.indexCode ?? `0.${idx + 1}`;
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
                  <span className="rounded-[var(--radius)] border border-[var(--mr-crimson-border)] bg-[var(--mr-crimson-wash)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--destructive)] tabular-nums">
                    {item.badgeCount}
                  </span>
                ) : (
                  <span className="font-mono text-[10px] text-[var(--muted-foreground)] tabular-nums">
                    /{code}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="m-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--app-bg)] p-3 font-mono text-[11px]">
        <div className="truncate font-semibold tracking-[0.06em] text-[var(--foreground)]">
          {clusterLabel}
        </div>
        <div className="mt-1.5 flex items-center gap-1.5 text-[var(--success)] tabular-nums">
          <Pulse className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{ingestMetric}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="mr-root flex min-h-screen bg-[var(--app-bg)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[var(--radius-btn)] focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--focus-ring)]"
      >
        Skip to content
      </a>

      {!sidebarCollapsed && (
        <aside className="hidden lg:block w-60 shrink-0 border-r border-[var(--border)] bg-[var(--surface)]">
          {renderSidebarBody(false)}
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
            aria-label="Operations navigation menu"
            className="mr-drawer-slide h-full w-64 border-r border-[var(--mr-border-strong)] bg-[var(--surface)] shadow-[var(--mr-shadow-drawer)]"
            onClick={(e) => e.stopPropagation()}
          >
            {renderSidebarBody(true)}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--mr-topbar-bg)] px-4 backdrop-blur-md lg:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--foreground)]"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={sidebarCollapsed ? "Expand navigation rail" : "Collapse navigation rail"}
              aria-pressed={sidebarCollapsed}
              className="hidden lg:inline-flex rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--muted-foreground)] hover:border-[var(--mr-border-strong)] hover:text-[var(--foreground)]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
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
                className="hidden sm:inline-flex h-8 items-center gap-2 rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-xs text-[var(--muted-foreground)] hover:border-[var(--mr-border-strong)] hover:text-[var(--foreground)] transition-colors"
              >
                <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Command...</span>
                <kbd className="inline-flex items-center gap-0.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--mr-surface-3)] px-1 text-[10px] text-[var(--foreground)]">
                  <Command className="h-2.5 w-2.5" aria-hidden="true" />K
                </kbd>
              </button>
            )}

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Switch to daylight mode" : "Switch to carbon dark mode"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:border-[var(--mr-border-strong)] hover:text-[var(--foreground)] transition-colors"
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
