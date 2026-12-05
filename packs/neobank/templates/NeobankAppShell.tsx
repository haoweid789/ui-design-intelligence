"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowsLeftRight,
  BookOpen,
  CreditCard,
  GearSix,
  Globe,
  List,
  MagnifyingGlass,
  PaperPlaneTilt,
  ShieldCheck,
  Vault,
  Wallet,
  X,
} from "@phosphor-icons/react";

export type NeobankNavId =
  | "overview"
  | "vaults"
  | "cards"
  | "transfers"
  | "settings"
  | "docs";

export interface NeobankAppShellProps {
  activeNav?: NeobankNavId;
  onSelectNav?: (id: NeobankNavId) => void;
  homeCurrency?: "USD" | "EUR" | "GBP";
  onChangeCurrency?: (currency: "USD" | "EUR" | "GBP") => void;
  consolidatedBalance?: string;
  onOpenCommandPalette?: () => void;
  onPrimaryAction?: () => void;
  primaryActionLabel?: string;
  children: ReactNode;
}

const NAV_ITEMS: Array<{ id: NeobankNavId; label: string; icon: typeof Wallet }> = [
  { id: "overview", label: "Cockpit", icon: Wallet },
  { id: "vaults", label: "FX Vaults", icon: Vault },
  { id: "cards", label: "Metal Cards", icon: CreditCard },
  { id: "transfers", label: "Transfers", icon: ArrowsLeftRight },
  { id: "settings", label: "Settings", icon: GearSix },
  { id: "docs", label: "Treasury Docs", icon: BookOpen },
];

const HOME_CURRENCIES: Array<"USD" | "EUR" | "GBP"> = ["USD", "EUR", "GBP"];

/**
 * Neobank midnight-slate digital banking shell with skip link, home-currency
 * pill switcher, Cmd/Ctrl+K trigger, single cobalt CTA pill, and mobile drawer
 * with Escape key focus restoration.
 */
export function NeobankAppShell({
  activeNav = "overview",
  onSelectNav,
  homeCurrency = "USD",
  onChangeCurrency,
  consolidatedBalance = "$128,490.50",
  onOpenCommandPalette,
  onPrimaryAction,
  primaryActionLabel = "Send transfer",
  children,
}: NeobankAppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [mobileOpen]);

  return (
    <div className="nb-root min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              ref={menuBtnRef}
              type="button"
              aria-label="Open navigation drawer"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] lg:hidden"
            >
              <List className="h-4 w-4" weight="bold" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--primary)] text-[var(--primary-foreground)]">
                <ShieldCheck className="h-4 w-4" weight="bold" aria-hidden="true" />
              </span>
              <span className="nb-display text-[17px] tracking-[-0.03em] text-[var(--foreground)]">
                Neobank
              </span>
              <span className="nb-mono hidden rounded-full border border-[var(--nb-emerald-border)] bg-[var(--nb-emerald-wash)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--highlight)] sm:inline-flex">
                Metal
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              role="group"
              aria-label="Home currency"
              className="hidden items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--nb-panel-inset)] p-1 md:inline-flex"
            >
              {HOME_CURRENCIES.map((code) => {
                const isActive = code === homeCurrency;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onChangeCurrency?.(code)}
                    className={`nb-mono rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      isActive
                        ? "bg-[var(--nb-surface-active)] text-[var(--foreground)]"
                        : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>

            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open command palette"
                className="inline-flex h-9 items-center gap-2 rounded-full border border-[var(--input)] bg-[var(--nb-panel-inset)] px-3.5 text-[12.5px] text-[var(--muted-foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--foreground)]"
              >
                <MagnifyingGlass className="h-3.5 w-3.5 text-[var(--accent)]" weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Search vaults...</span>
                <kbd className="nb-mono hidden rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] text-[var(--foreground)] sm:inline">
                  ⌘K
                </kbd>
              </button>
            )}

            <button
              type="button"
              onClick={onPrimaryAction}
              className="nb-btn-primary h-9 px-4 text-[13px]"
            >
              <PaperPlaneTilt className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
              <span>{primaryActionLabel}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)]">
        <aside
          aria-label="Primary banking navigation"
          className="hidden border-r border-[var(--border)] bg-[var(--app-bg)] p-4 lg:flex lg:flex-col lg:justify-between"
        >
          <div className="space-y-5">
            <div className="nb-panel p-3.5">
              <div className="flex items-center justify-between text-[11px] text-[var(--muted-foreground)]">
                <span className="nb-mono uppercase tracking-[0.08em]">Consolidated</span>
                <Globe className="h-3.5 w-3.5 text-[var(--highlight)]" weight="regular" aria-hidden="true" />
              </div>
              <p className="nb-mono mt-1.5 text-[22px] font-semibold tracking-[-0.03em] text-[var(--foreground)]">
                {consolidatedBalance}
              </p>
              <p className="nb-mono mt-1 text-[11px] text-[var(--highlight)]">
                4 active currencies · 4.75% APY
              </p>
            </div>

            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = item.id === activeNav;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectNav?.(item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex w-full items-center gap-2.5 rounded-full px-3.5 py-2.5 text-left text-[13.5px] font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--nb-surface-active)] text-[var(--foreground)]"
                        : "text-[var(--muted-foreground)] hover:bg-[var(--nb-surface-hover)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? "text-[var(--accent)]" : "text-[var(--muted-foreground)]"
                      }`}
                      weight={isActive ? "fill" : "regular"}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3 text-[11.5px] text-[var(--muted-foreground)]">
            <p className="font-semibold text-[var(--foreground)]">Interbank Desk Open</p>
            <p className="mt-0.5 leading-[1.45]">
              0 bps weekday FX spread active across USD, EUR, GBP, and JPY rails.
            </p>
          </div>
        </aside>

        <main id="main-content" className="min-w-0 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile banking navigation"
          className="fixed inset-0 z-50 flex lg:hidden"
          style={{ backgroundColor: "var(--backdrop)" }}
          onClick={() => {
            setMobileOpen(false);
            menuBtnRef.current?.focus();
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="nb-sheet-rise flex h-full w-[280px] flex-col justify-between border-r border-[var(--input)] bg-[var(--popover)] p-4 text-[var(--popover-foreground)]"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                <span className="nb-display text-[16px]">Neobank Metal</span>
                <button
                  type="button"
                  aria-label="Close navigation drawer"
                  onClick={() => {
                    setMobileOpen(false);
                    menuBtnRef.current?.focus();
                  }}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                >
                  <X className="h-4 w-4" weight="bold" aria-hidden="true" />
                </button>
              </div>
              <nav className="mt-4 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.id === activeNav;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelectNav?.(item.id);
                        setMobileOpen(false);
                      }}
                      className={`flex w-full items-center gap-2.5 rounded-full px-3.5 py-2.5 text-left text-[13.5px] font-medium ${
                        isActive
                          ? "bg-[var(--nb-surface-active)] text-[var(--foreground)]"
                          : "text-[var(--muted-foreground)] hover:bg-[var(--nb-surface-hover)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" weight={isActive ? "fill" : "regular"} aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
            <p className="nb-mono text-[11px] text-[var(--muted-foreground)]">
              Consolidated: {consolidatedBalance}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
