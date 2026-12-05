"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Compass,
  Globe,
  MagnifyingGlass,
  SlidersHorizontal,
  X,
} from "@phosphor-icons/react";

export interface MarketplaceNavItem {
  id: string;
  label: string;
  badge?: string;
}

export interface CategoryRibbonItem {
  id: string;
  label: string;
}

const DEFAULT_NAV: MarketplaceNavItem[] = [
  { id: "homes", label: "Homes" },
  { id: "retreats", label: "Retreats", badge: "NEW" },
  { id: "guides", label: "Local Guides", badge: "NEW" },
];

const DEFAULT_CATEGORIES: CategoryRibbonItem[] = [
  { id: "all", label: "All Stays" },
  { id: "coastal", label: "Coastal" },
  { id: "cabins", label: "Timber Cabins" },
  { id: "architectural", label: "Design Homes" },
  { id: "wellness", label: "Wellness Retreats" },
  { id: "vineyards", label: "Hillside Estates" },
];

export interface StayMarketplaceShellProps {
  brand?: string;
  navItems?: MarketplaceNavItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  categories?: CategoryRibbonItem[];
  activeCategoryId?: string;
  onSelectCategory?: (id: string) => void;
  showTaxToggle?: boolean;
  includeTaxes?: boolean;
  onToggleTaxes?: (next: boolean) => void;
  onOpenCommand?: () => void;
  searchSlot?: ReactNode;
  children: ReactNode;
}

/**
 * Token-driven Haven Hospitality Marketplace shell featuring 3-tab product navigation
 * (Homes, Retreats, Local Guides), category ribbon, transparent total-with-taxes toggle,
 * accessible mobile dialog drawer with Escape focus restore, and ⌘K search trigger.
 */
export function StayMarketplaceShell({
  brand = "Haven",
  navItems = DEFAULT_NAV,
  activeId = "homes",
  onSelect,
  categories = DEFAULT_CATEGORIES,
  activeCategoryId = "all",
  onSelectCategory,
  showTaxToggle = true,
  includeTaxes,
  onToggleTaxes,
  onOpenCommand,
  searchSlot,
  children,
}: StayMarketplaceShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [internalNavId, setInternalNavId] = useState(activeId);
  const [internalCatId, setInternalCatId] = useState(activeCategoryId);
  const [internalTaxes, setInternalTaxes] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const currentNavId = onSelect ? activeId : internalNavId;
  const selectNav = onSelect ?? setInternalNavId;
  const currentCatId = onSelectCategory ? activeCategoryId : internalCatId;
  const selectCategory = onSelectCategory ?? setInternalCatId;
  const taxesEnabled = includeTaxes !== undefined ? includeTaxes : internalTaxes;

  function toggleTaxes() {
    const next = !taxesEnabled;
    if (onToggleTaxes) {
      onToggleTaxes(next);
    } else {
      setInternalTaxes(next);
    }
  }

  function closeMobileDrawer() {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }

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
    <div className="hv-root min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius-btn)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-[var(--hv-hairline-soft)] bg-[var(--topbar-bg)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle marketplace navigation"
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)]">
              <Compass className="h-4 w-4" weight="fill" aria-hidden="true" />
            </span>
            <span className="font-bold tracking-[-0.02em] text-base truncate text-[var(--foreground)]">
              {brand}
            </span>
          </div>

          <nav
            className="hidden md:flex items-center gap-6 h-full"
            aria-label="Hospitality marketplace sections"
          >
            {navItems.map((item) => {
              const isActive = currentNavId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => selectNav(item.id)}
                  className={`relative inline-flex h-full items-center gap-1.5 text-sm transition-colors ${
                    isActive
                      ? "font-semibold text-[var(--foreground)]"
                      : "font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="rounded-full bg-[var(--highlight)] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.06em] text-[var(--highlight-foreground)]">
                      {item.badge}
                    </span>
                  )}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-[var(--foreground)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenCommand && (
              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Open quick destination search"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 font-mono text-[11px] text-[var(--muted-foreground)] shadow-[var(--hv-shadow-pill)] hover:text-[var(--foreground)] transition-colors"
              >
                <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Destinations</span>
                <kbd className="rounded border border-[var(--border)] px-1 text-[10px]">
                  ⌘K
                </kbd>
              </button>
            )}
            <span
              aria-label="Currency USD"
              className="hidden lg:inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--foreground)]"
            >
              <Globe className="h-3.5 w-3.5 text-[var(--muted-foreground)]" aria-hidden="true" />
              <span className="font-mono tabular-nums">USD</span>
            </span>
          </div>
        </div>

        {searchSlot && (
          <div className="mx-auto max-w-[1280px] px-4 pb-4 sm:px-6 lg:px-8">
            {searchSlot}
          </div>
        )}

        {categories.length > 0 && (
          <div className="border-t border-[var(--hv-hairline-soft)] bg-[var(--background)]">
            <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
              <div
                role="tablist"
                aria-label="Stay category ribbon"
                className="flex items-center gap-5 overflow-x-auto py-3"
              >
                {categories.map((cat) => {
                  const selected = currentCatId === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => selectCategory(cat.id)}
                      className={`relative shrink-0 pb-1 text-xs transition-colors ${
                        selected
                          ? "font-semibold text-[var(--foreground)]"
                          : "font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      <span>{cat.label}</span>
                      {selected && (
                        <span
                          aria-hidden="true"
                          className="absolute right-0 -bottom-0.5 left-0 h-0.5 rounded-full bg-[var(--foreground)]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {showTaxToggle && (
                <div className="hidden sm:flex shrink-0 items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5">
                  <span className="text-xs font-medium text-[var(--foreground)] whitespace-nowrap">
                    Display total with taxes
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={taxesEnabled}
                    aria-label="Display total price including taxes and fees"
                    onClick={toggleTaxes}
                    className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                      taxesEnabled
                        ? "bg-[var(--highlight)]"
                        : "bg-[var(--muted)] border border-[var(--border)]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-4 w-4 rounded-full bg-[var(--background)] shadow-[var(--hv-shadow-pill)] transition-transform ${
                        taxesEnabled ? "translate-x-4" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile marketplace navigation"
          className="hv-sheet-glide md:hidden border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3 space-y-1.5 shadow-[var(--hv-shadow-float)]"
        >
          {navItems.map((item) => {
            const isActive = currentNavId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  selectNav(item.id);
                  closeMobileDrawer();
                }}
                className={`flex w-full items-center justify-between rounded-[var(--radius-btn)] px-3 py-2.5 text-left text-sm font-medium ${
                  isActive
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold"
                    : "text-[var(--foreground)] hover:bg-[var(--card)]"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="rounded-full bg-[var(--highlight)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[var(--highlight-foreground)]">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          {showTaxToggle && (
            <div className="flex items-center justify-between rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--card)] px-3 py-2.5 mt-2">
              <span className="text-xs font-medium text-[var(--foreground)]">
                Display total with taxes
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={taxesEnabled}
                aria-label="Display total price including taxes and fees"
                onClick={toggleTaxes}
                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                  taxesEnabled
                    ? "bg-[var(--highlight)]"
                    : "bg-[var(--muted)] border border-[var(--border)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`block h-4 w-4 rounded-full bg-[var(--background)] transition-transform ${
                    taxesEnabled ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          )}
        </div>
      )}

      <main
        id="main-content"
        className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 sm:px-6 lg:px-8"
      >
        {children}
      </main>
    </div>
  );
}
