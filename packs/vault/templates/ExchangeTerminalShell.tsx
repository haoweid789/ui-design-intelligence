"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Coin,
  MagnifyingGlass,
  Moon,
  SlidersHorizontal,
  Sun,
  TrendDown,
  TrendUp,
  X,
} from "@phosphor-icons/react";

export interface ExchangeNavItem {
  id: string;
  label: string;
  badge?: string;
}

export interface TickerSummary {
  pair: string;
  markPrice: string;
  changePct: number;
  volume24h: string;
  fundingRate?: string;
}

const DEFAULT_NAV: ExchangeNavItem[] = [
  { id: "spot", label: "Spot", badge: "LIVE" },
  { id: "perpetuals", label: "Perpetuals" },
  { id: "liquidity", label: "Liquidity" },
  { id: "custody", label: "Custody", badge: "104%" },
  { id: "api", label: "API" },
];

const DEFAULT_TICKER: TickerSummary = {
  pair: "BTC/USDT",
  markPrice: "94,280.50",
  changePct: 2.48,
  volume24h: "$4.82B",
  fundingRate: "+0.0100%",
};

export interface ExchangeTerminalShellProps {
  brand?: string;
  deskLabel?: string;
  ticker?: TickerSummary;
  navItems?: ExchangeNavItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  onOpenCommand?: () => void;
  theme?: "dark" | "light";
  onToggleTheme?: () => void;
  children: ReactNode;
}

/**
 * Institutional Vault trading-floor terminal shell with Dark-first / Light transactional
 * dual-mode toggle, live pair ticker strip, offscreen-paused WebSocket beacon,
 * skip link, Cmd/Ctrl+K market switcher hook, and nested-Escape mobile drawer.
 */
export function ExchangeTerminalShell({
  brand = "Northstar Prime",
  deskLabel = "SPOT DESK",
  ticker = DEFAULT_TICKER,
  navItems = DEFAULT_NAV,
  activeId = "spot",
  onSelect,
  onOpenCommand,
  theme,
  onToggleTheme,
  children,
}: ExchangeTerminalShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [internalId, setInternalId] = useState(activeId);
  const [internalTheme, setInternalTheme] = useState<"dark" | "light">("dark");
  const [headerOffscreen, setHeaderOffscreen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const currentId = onSelect ? activeId : internalId;
  const selectTab = onSelect ?? setInternalId;
  const currentTheme = theme ?? internalTheme;
  const isPositive = ticker.changePct >= 0;

  function closeMobileDrawer() {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }

  function handleThemeToggle() {
    if (onToggleTheme) {
      onToggleTheme();
      return;
    }
    const next = currentTheme === "dark" ? "light" : "dark";
    setInternalTheme(next);
    if (typeof document !== "undefined") {
      document.documentElement.dataset.theme = next;
    }
  }

  useEffect(() => {
    const el = headerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setHeaderOffscreen(!entry.isIntersecting);
        }
      },
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenCommand?.();
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [onOpenCommand]);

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
    <div className="vt-root min-h-screen bg-[var(--app-bg)] text-[var(--foreground)] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius-btn)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header
        ref={headerRef}
        data-offscreen={headerOffscreen ? "true" : "false"}
        className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--topbar-bg)] backdrop-blur-sm"
      >
        <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between gap-3 px-3 sm:px-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle exchange navigation"
              aria-expanded={mobileOpen}
              className="lg:hidden rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--foreground)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <div className="flex items-center gap-2 min-w-0">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius-btn)] bg-[var(--primary)] text-[var(--primary-foreground)]">
                <Coin className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold tracking-tight truncate">
                {brand}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--muted-foreground)]">
                <span
                  className="vt-live-beacon inline-block h-1.5 w-1.5 rounded-full bg-[var(--vt-bid)]"
                  aria-hidden="true"
                />
                {deskLabel}
              </span>
            </div>

            <nav
              className="hidden lg:flex items-center gap-1 ml-2"
              aria-label="Exchange desk navigation"
            >
              {navItems.map((item) => {
                const isActive = currentId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => selectTab(item.id)}
                    className={`inline-flex items-center gap-1.5 rounded-[var(--radius-btn)] px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                      isActive
                        ? "bg-[var(--muted)] text-[var(--foreground)]"
                        : "text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span
                        className={`rounded-[2px] px-1 py-0.5 font-mono text-[9.5px] font-semibold tabular-nums ${
                          isActive
                            ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                            : "bg-[var(--secondary)] text-[var(--vt-gold-ink)]"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="hidden md:flex items-center gap-4 border-l border-[var(--border)] pl-4">
            <div className="flex flex-col">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
                {ticker.pair}
              </span>
              <span className="vt-tabular text-xs font-semibold text-[var(--foreground)]">
                {ticker.markPrice}
              </span>
            </div>

            <div className="flex flex-col">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
                24h Change
              </span>
              <span
                className={`vt-tabular inline-flex items-center gap-1 text-xs font-medium ${
                  isPositive ? "text-[var(--vt-bid)]" : "text-[var(--vt-ask)]"
                }`}
              >
                {isPositive ? (
                  <TrendUp className="h-3 w-3" weight="bold" aria-hidden="true" />
                ) : (
                  <TrendDown className="h-3 w-3" weight="bold" aria-hidden="true" />
                )}
                {isPositive ? "+" : ""}
                {ticker.changePct.toFixed(2)}%
              </span>
            </div>

            <div className="hidden xl:flex flex-col">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
                24h Volume
              </span>
              <span className="vt-tabular text-xs font-medium text-[var(--foreground)]">
                {ticker.volume24h}
              </span>
            </div>

            {ticker.fundingRate && (
              <div className="hidden xl:flex flex-col">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
                  Funding / 8h
                </span>
                <span className="vt-tabular text-xs font-medium text-[var(--vt-gold-ink)]">
                  {ticker.fundingRate}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open market and command switcher"
              className="vt-btn-secondary inline-flex items-center gap-2 px-2.5 py-1.5 font-mono text-[11px] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Pairs</span>
              <kbd className="rounded-[2px] border border-[var(--border)] bg-[var(--muted)] px-1 text-[10px] text-[var(--foreground)]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={handleThemeToggle}
              aria-label={`Switch to ${currentTheme === "dark" ? "light" : "dark"} mode`}
              className="vt-btn-secondary inline-flex h-8 w-8 items-center justify-center text-[var(--foreground)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
            >
              {currentTheme === "dark" ? (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile exchange navigation"
          className="vt-fill-toast lg:hidden border-b border-[var(--border)] bg-[var(--surface)] p-3 space-y-1 shadow-[var(--vt-shadow-overlay)]"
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
                className={`flex w-full items-center justify-between rounded-[var(--radius-btn)] px-3 py-2.5 text-left text-xs font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                  isActive
                    ? "bg-[var(--muted)] text-[var(--foreground)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="rounded-[2px] bg-[var(--primary)] px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-[var(--primary-foreground)]">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      <main
        id="main-content"
        className="mx-auto w-full max-w-[1440px] flex-1 p-2 sm:p-3"
      >
        {children}
      </main>
    </div>
  );
}
