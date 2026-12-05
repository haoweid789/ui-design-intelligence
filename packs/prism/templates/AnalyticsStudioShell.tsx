"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BookOpen,
  ChartBar,
  Code,
  Funnel,
  MagnifyingGlass,
  Moon,
  Pulse,
  SlidersHorizontal,
  Sun,
  X,
} from "@phosphor-icons/react";

export interface StudioNavItem {
  id: string;
  label: string;
  badge?: string;
  icon?: "funnel" | "cohort" | "events" | "experiments" | "docs" | "settings";
}

export type TimeframeWindow = "7d" | "30d" | "90d";

const DEFAULT_NAV: StudioNavItem[] = [
  { id: "funnels", label: "Funnels", badge: "4", icon: "funnel" },
  { id: "retention", label: "Retention", icon: "cohort" },
  { id: "events", label: "Live Events", badge: "LIVE", icon: "events" },
  { id: "experiments", label: "Experiments", badge: "3", icon: "experiments" },
  { id: "docs", label: "SQL & SDK", icon: "docs" },
  { id: "settings", label: "Settings", icon: "settings" },
];

const TIMEFRAMES: TimeframeWindow[] = ["7d", "30d", "90d"];

function NavGlyph({ icon }: { icon?: StudioNavItem["icon"] }) {
  switch (icon) {
    case "funnel":
      return <Funnel className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "cohort":
      return <ChartBar className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "events":
      return <Pulse className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "docs":
      return <Code className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "settings":
      return <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />;
    default:
      return <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
}

export interface AnalyticsStudioShellProps {
  workspaceName?: string;
  environmentLabel?: string;
  navItems?: StudioNavItem[];
  activeId?: string;
  onSelectNav?: (id: string) => void;
  timeframe?: TimeframeWindow;
  onTimeframeChange?: (window: TimeframeWindow) => void;
  onOpenCommand?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  children: ReactNode;
}

/**
 * Hairline-ruled Prism product analytics studio shell with Light/Dark parity,
 * collapsible sidebar, timeframe chip switcher, accessible mobile drawer (Esc + focus restore),
 * and global Cmd/Ctrl+K command palette shortcut.
 */
export function AnalyticsStudioShell({
  workspaceName = "Northstar Cloud",
  environmentLabel = "Production",
  navItems = DEFAULT_NAV,
  activeId = "funnels",
  onSelectNav,
  timeframe = "30d",
  onTimeframeChange,
  onOpenCommand,
  theme = "light",
  onToggleTheme,
  children,
}: AnalyticsStudioShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [internalNav, setInternalNav] = useState(activeId);
  const [internalTimeframe, setInternalTimeframe] = useState<TimeframeWindow>(timeframe);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const currentNav = onSelectNav ? activeId : internalNav;
  const selectNav = onSelectNav ?? setInternalNav;
  const currentTimeframe = onTimeframeChange ? timeframe : internalTimeframe;
  const selectTimeframe = onTimeframeChange ?? setInternalTimeframe;

  function closeMobileDrawer() {
    setMobileOpen(false);
    mobileToggleRef.current?.focus();
  }

  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && onOpenCommand) {
        e.preventDefault();
        onOpenCommand();
      }
    };
    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, [onOpenCommand]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setMobileOpen(false);
        mobileToggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [mobileOpen]);

  return (
    <div className="pr-root min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius-btn)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--topbar-bg)] backdrop-blur-md px-4 lg:px-6">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            ref={mobileToggleRef}
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle studio navigation drawer"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setSidebarOpen((open) => !open)}
            aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            aria-expanded={sidebarOpen}
            className="hidden lg:inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <span
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--primary)] text-[var(--primary-foreground)]"
              aria-hidden="true"
            >
              <Funnel className="h-3.5 w-3.5" weight="bold" />
            </span>
            <span className="font-semibold tracking-tight text-sm truncate">{workspaceName}</span>
            <span className="hidden sm:inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--muted)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--muted-foreground)]">
              {environmentLabel}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Reporting timeframe"
            className="hidden sm:inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--card)] p-0.5"
          >
            {TIMEFRAMES.map((win) => {
              const active = currentTimeframe === win;
              return (
                <button
                  key={win}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectTimeframe(win)}
                  className={`pr-filter-chip px-2.5 py-1 font-mono text-[11px] font-medium pr-tabular cursor-pointer ${
                    active
                      ? "pr-chip-snap bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {win}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 font-mono text-[11px] text-[var(--muted-foreground)] shadow-[var(--pr-shadow-pill)] hover:border-[var(--pr-hairline-strong)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Query or jump...</span>
            <kbd className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 text-[10px]">
              ⌘K
            </kbd>
          </button>

          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile analytics navigation"
          className="lg:hidden border-b border-[var(--border)] bg-[var(--app-bg)] p-3 space-y-1 shadow-[var(--pr-shadow-elevated)]"
        >
          {navItems.map((item) => {
            const active = currentNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  selectNav(item.id);
                  closeMobileDrawer();
                }}
                className={`flex w-full items-center justify-between rounded-[var(--radius-btn)] px-3 py-2 text-left text-xs font-medium cursor-pointer ${
                  active
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "text-[var(--foreground)] hover:bg-[var(--card)]"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <NavGlyph icon={item.icon} />
                  <span>{item.label}</span>
                </span>
                {item.badge && (
                  <span className="font-mono text-[10px] pr-tabular opacity-85">{item.badge}</span>
                )}
              </button>
            );
          })}
        </div>
      )}

      <div className="mx-auto flex w-full max-w-[1440px] flex-1">
        {sidebarOpen && (
          <aside
            aria-label="Analytics studio views"
            className="hidden lg:flex w-56 shrink-0 flex-col justify-between border-r border-[var(--border)] bg-[var(--app-bg)] p-3"
          >
            <nav className="space-y-1">
              <div className="px-2.5 pb-1.5 pt-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--muted-foreground)]">
                Telemetry Views
              </div>
              {navItems.map((item) => {
                const active = currentNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={active ? "page" : undefined}
                    onClick={() => selectNav(item.id)}
                    className={`flex w-full items-center justify-between rounded-[var(--radius-btn)] px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--accent-wash)] text-[var(--foreground)] font-semibold border border-[var(--accent-border)]"
                        : "text-[var(--muted-foreground)] hover:bg-[var(--card)] hover:text-[var(--foreground)] border border-transparent"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 truncate">
                      <NavGlyph icon={item.icon} />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge && (
                      <span className="rounded-full bg-[var(--card)] border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] pr-tabular text-[var(--muted-foreground)]">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-3 text-xs">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
                <span>Ingestion Pipeline</span>
                <span className="inline-flex items-center gap-1 text-[var(--success)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--pr-emerald)] pr-live-dot" />
                  OK
                </span>
              </div>
              <p className="mt-1.5 font-mono text-[11px] pr-tabular text-[var(--foreground)]">
                99.98% delivery · 38ms p95
              </p>
            </div>
          </aside>
        )}

        <main id="main-content" className="min-w-0 flex-1 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
