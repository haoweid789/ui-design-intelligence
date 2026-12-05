"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  CashRegister,
  ChartLineUp,
  CreditCard,
  DeviceTablet,
  GearSix,
  List,
  MagnifyingGlass,
  Receipt,
  Storefront,
  WifiHigh,
  X,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface PosNavItem {
  id: string;
  label: string;
  badgeCount?: number;
  icon?: "terminal" | "sales" | "hardware" | "analytics" | "settings";
}

export interface PosLocationOption {
  id: string;
  name: string;
  registerCode: string;
  online: boolean;
}

export interface PosCommerceShellProps {
  merchantName?: string;
  locations?: PosLocationOption[];
  activeLocationId?: string;
  onSelectLocation?: (locationId: string) => void;
  navItems?: PosNavItem[];
  activeNavId?: string;
  onSelectNav?: (navId: string) => void;
  onOpenCommand?: () => void;
  onPrimaryAction?: () => void;
  primaryActionLabel?: string;
  children: ReactNode;
}

const DEFAULT_LOCATIONS: PosLocationOption[] = [
  { id: "loc-portland", name: "Northstar Flagship", registerCode: "REG-02", online: true },
  { id: "loc-bakery", name: "Northstar Bakery Annex", registerCode: "REG-05", online: true },
  { id: "loc-market", name: "Arbor Weekend Stand", registerCode: "REG-09", online: false },
];

const DEFAULT_NAV: PosNavItem[] = [
  { id: "terminal", label: "Terminal", icon: "terminal" },
  { id: "sales", label: "Daily Sales", badgeCount: 42, icon: "sales" },
  { id: "hardware", label: "Hardware & Rates", icon: "hardware" },
  { id: "analytics", label: "Shift Closeout", icon: "analytics" },
  { id: "settings", label: "Store Settings", icon: "settings" },
];

function renderNavIcon(kind?: PosNavItem["icon"]) {
  switch (kind) {
    case "sales":
      return <Receipt className="h-4 w-4 shrink-0" weight="regular" aria-hidden="true" />;
    case "hardware":
      return <DeviceTablet className="h-4 w-4 shrink-0" weight="regular" aria-hidden="true" />;
    case "analytics":
      return <ChartLineUp className="h-4 w-4 shrink-0" weight="regular" aria-hidden="true" />;
    case "settings":
      return <GearSix className="h-4 w-4 shrink-0" weight="regular" aria-hidden="true" />;
    default:
      return <CashRegister className="h-4 w-4 shrink-0" weight="regular" aria-hidden="true" />;
  }
}

/**
 * Register omni-commerce & POS console shell featuring a skip link, merchant location
 * selector, Cmd+K quick-action trigger, single cobalt pill primary CTA, and accessible
 * mobile navigation drawer with Escape focus restoration.
 */
export function PosCommerceShell({
  merchantName = "Northstar Roasters",
  locations = DEFAULT_LOCATIONS,
  activeLocationId = DEFAULT_LOCATIONS[0].id,
  onSelectLocation,
  navItems = DEFAULT_NAV,
  activeNavId = "terminal",
  onSelectNav,
  onOpenCommand,
  onPrimaryAction,
  primaryActionLabel = "New Charge",
  children,
}: PosCommerceShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedLoc, setSelectedLoc] = useState(activeLocationId);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const currentLoc = locations.find((l) => l.id === selectedLoc) ?? locations[0];

  useEffect(() => {
    setSelectedLoc(activeLocationId);
  }, [activeLocationId]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        setDrawerOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [drawerOpen]);

  function handleLocationChange(locId: string) {
    setSelectedLoc(locId);
    onSelectLocation?.(locId);
  }

  return (
    <div className="rg-root min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-[var(--radius-pill)] focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open merchant navigation"
              aria-expanded={drawerOpen}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] lg:hidden"
            >
              <List className="h-4 w-4" weight="bold" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--highlight)] text-[var(--highlight-foreground)]">
                <Storefront className="h-4 w-4" weight="bold" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block truncate text-[15px] font-semibold tracking-[-0.015em] text-[var(--foreground)]">
                  {merchantName}
                </span>
                <span className="rg-mono hidden text-[11px] text-[var(--muted-foreground)] sm:block">
                  {currentLoc.name} · {currentLoc.registerCode}
                </span>
              </div>
            </div>

            <div className="hidden pl-2 xl:block">
              <StatusBadge
                status={currentLoc.online ? "approved" : "pending"}
                label={currentLoc.online ? "Reader Online" : "Offline Queue"}
                compact
              />
            </div>
          </div>

          <nav aria-label="Merchant primary navigation" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav?.(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? "bg-[var(--rg-surface-active)] font-semibold text-[var(--primary)]"
                      : "text-[var(--rg-ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {renderNavIcon(item.icon)}
                  <span>{item.label}</span>
                  {item.badgeCount !== undefined && (
                    <span className="rg-mono rounded-[var(--radius-pill)] bg-[var(--muted)] px-1.5 py-0.5 text-[10.5px] text-[var(--muted-foreground)]">
                      {item.badgeCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommand}
              className="inline-flex h-9 items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--border)] bg-[var(--surface)] px-3 text-[12.5px] text-[var(--muted-foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--foreground)]"
              aria-label="Open quick command palette"
            >
              <MagnifyingGlass className="h-3.5 w-3.5 shrink-0" weight="bold" aria-hidden="true" />
              <span className="hidden sm:inline">Search items or receipts</span>
              <kbd className="rg-mono hidden rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--foreground)] md:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onPrimaryAction}
              className="rg-btn-primary h-9 px-4 text-[13px]"
            >
              <CreditCard className="h-4 w-4 shrink-0" weight="bold" aria-hidden="true" />
              <span>{primaryActionLabel}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[248px_minmax(0,1fr)]">
        <aside className="hidden flex-col gap-4 lg:flex" aria-label="Counter locations and reader telemetry">
          <div className="rg-card-studio p-4">
            <p className="rg-mono text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
              Active Counter
            </p>
            <div className="mt-3 space-y-1.5">
              {locations.map((loc) => {
                const selected = loc.id === currentLoc.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => handleLocationChange(loc.id)}
                    aria-pressed={selected}
                    className={`flex w-full items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2 text-left text-[13px] transition-colors ${
                      selected
                        ? "border-[var(--accent)] bg-[var(--card)] font-semibold text-[var(--foreground)]"
                        : "border-transparent text-[var(--rg-ink-secondary)] hover:bg-[var(--rg-surface-hover)]"
                    }`}
                  >
                    <span className="min-w-0 truncate">{loc.name}</span>
                    <span className="rg-mono shrink-0 text-[10.5px] text-[var(--muted-foreground)]">
                      {loc.registerCode}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rg-card p-4">
            <div className="flex items-center justify-between">
              <span className="rg-mono text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
                Terminal Link
              </span>
              <WifiHigh className="h-4 w-4 text-[var(--success)]" weight="bold" aria-hidden="true" />
            </div>
            <p className="mt-2 text-[13.5px] font-semibold text-[var(--foreground)]">
              Tap & Chip Dock Ready
            </p>
            <p className="mt-1 text-[12px] leading-[1.45] text-[var(--muted-foreground)]">
              Contactless EMV encrypted link · 99.98% uptime · Battery 94%.
            </p>
          </div>
        </aside>

        <main id="main-content" className="min-w-0">
          {children}
        </main>
      </div>

      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile merchant navigation"
          className="fixed inset-0 z-50 flex lg:hidden"
          style={{ backgroundColor: "var(--backdrop)" }}
          onClick={() => {
            setDrawerOpen(false);
            menuBtnRef.current?.focus();
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="rg-drawer-open flex h-full w-[290px] max-w-[85vw] flex-col justify-between border-r border-[var(--border)] bg-[var(--background)] p-5"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                <span className="text-[15px] font-semibold text-[var(--foreground)]">
                  {merchantName}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    menuBtnRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]"
                >
                  <X className="h-4 w-4" weight="bold" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="mt-4 space-y-1">
                {navItems.map((item) => {
                  const isActive = item.id === activeNavId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelectNav?.(item.id);
                        setDrawerOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-[var(--radius-md)] px-3 py-2.5 text-[14px] font-medium ${
                        isActive
                          ? "bg-[var(--rg-surface-active)] font-semibold text-[var(--primary)]"
                          : "text-[var(--foreground)] hover:bg-[var(--surface)]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {renderNavIcon(item.icon)}
                        <span>{item.label}</span>
                      </span>
                      {item.badgeCount !== undefined && (
                        <span className="rg-mono text-[11px] text-[var(--muted-foreground)]">
                          {item.badgeCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-[var(--border)] pt-4">
              <p className="rg-mono text-[11px] text-[var(--muted-foreground)]">
                Counter: {currentLoc.name} ({currentLoc.registerCode})
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
