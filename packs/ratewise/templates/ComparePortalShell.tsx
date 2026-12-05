"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BookOpen,
  Calculator,
  GearSix,
  House,
  Info,
  List,
  MagnifyingGlass,
  Percent,
  PiggyBank,
  Scales,
  X,
} from "@phosphor-icons/react";

export type RatewiseNavId =
  | "home"
  | "compare"
  | "guides"
  | "disclosure"
  | "settings"
  | "docs";

export interface ComparePortalShellProps {
  activeNav?: RatewiseNavId;
  onSelectNav?: (id: RatewiseNavId) => void;
  activeCategory?: "Savings" | "CDs" | "Mortgages" | "Credit";
  onSelectCategory?: (category: "Savings" | "CDs" | "Mortgages" | "Credit") => void;
  onOpenCommandPalette?: () => void;
  onPrimaryAction?: () => void;
  primaryActionLabel?: string;
  children: ReactNode;
}

const NAV_ITEMS: Array<{ id: RatewiseNavId; label: string; icon: typeof Scales }> = [
  { id: "home", label: "Rates Home", icon: PiggyBank },
  { id: "compare", label: "Compare Matrix", icon: Scales },
  { id: "guides", label: "Rate Guides", icon: BookOpen },
  { id: "disclosure", label: "Disclosure", icon: Info },
  { id: "settings", label: "Settings", icon: GearSix },
  { id: "docs", label: "Docs", icon: Calculator },
];

const CATEGORIES: Array<"Savings" | "CDs" | "Mortgages" | "Credit"> = [
  "Savings",
  "CDs",
  "Mortgages",
  "Credit",
];

/**
 * Ratewise editorial finance comparison portal shell with pure-white sticky header,
 * skip link, quick product category tabs, Cmd/Ctrl+K rate lookup, crisp 4px spruce CTA,
 * and mobile dialog drawer with Escape focus restoration.
 */
export function ComparePortalShell({
  activeNav = "compare",
  onSelectNav,
  activeCategory = "Savings",
  onSelectCategory,
  onOpenCommandPalette,
  onPrimaryAction,
  primaryActionLabel = "Compare rates",
  children,
}: ComparePortalShellProps) {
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
    <div className="rw-root min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-[var(--radius)] focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-[13px] focus:font-bold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              ref={menuBtnRef}
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] lg:hidden"
            >
              <List className="h-4 w-4" weight="bold" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius)] bg-[var(--primary)] text-[var(--primary-foreground)]">
                <Percent className="h-4 w-4" weight="bold" aria-hidden="true" />
              </span>
              <span className="rw-display text-[18px] tracking-[-0.025em] text-[var(--primary)]">
                Ratewise
              </span>
              <span className="rw-mono hidden rounded-[var(--radius-xs)] border border-[var(--rw-spruce-border)] bg-[var(--surface)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--primary)] sm:inline-flex">
                Verified APY
              </span>
            </div>
          </div>

          <nav aria-label="Primary portal sections" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeNav;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav?.(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-[var(--radius)] px-3 py-2 text-[13.5px] font-semibold transition-colors ${
                    isActive
                      ? "bg-[var(--surface)] text-[var(--primary)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--rw-surface-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Search financial rates and guides"
                className="inline-flex h-9 items-center gap-2 rounded-[var(--radius)] border border-[var(--input)] bg-[var(--rw-panel-inset)] px-3 text-[12.5px] text-[var(--muted-foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--foreground)]"
              >
                <MagnifyingGlass className="h-3.5 w-3.5 text-[var(--primary)]" weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Search rates...</span>
                <kbd className="rw-mono hidden rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5 text-[10px] text-[var(--foreground)] sm:inline">
                  ⌘K
                </kbd>
              </button>
            )}

            <button
              type="button"
              onClick={onPrimaryAction}
              className="rw-btn-primary h-9 px-4 text-[13px]"
            >
              <span>{primaryActionLabel}</span>
            </button>
          </div>
        </div>

        <div className="border-t border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-3 overflow-x-auto px-4 py-2 sm:px-6">
            <div className="flex items-center gap-1.5" role="group" aria-label="Product category rail">
              {CATEGORIES.map((cat) => {
                const isActive = cat === activeCategory;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onSelectCategory?.(cat)}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-[var(--radius)] px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${
                      isActive
                        ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                        : "bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--rw-surface-active)]"
                    }`}
                  >
                    {cat === "Mortgages" ? (
                      <House className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <PiggyBank className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{cat}</span>
                  </button>
                );
              })}
            </div>
            <span className="rw-mono hidden whitespace-nowrap text-[11px] text-[var(--muted-foreground)] md:inline">
              Rates verified daily · Editorial independence guaranteed
            </span>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 lg:py-8">
        {children}
      </main>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex lg:hidden"
          style={{ backgroundColor: "var(--backdrop)" }}
          onClick={() => {
            setMobileOpen(false);
            menuBtnRef.current?.focus();
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="rw-mint-fade flex h-full w-[280px] flex-col justify-between border-r border-[var(--input)] bg-[var(--popover)] p-4 text-[var(--popover-foreground)]"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                <span className="rw-display text-[17px] text-[var(--primary)]">Ratewise Compare</span>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => {
                    setMobileOpen(false);
                    menuBtnRef.current?.focus();
                  }}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] text-[var(--muted-foreground)]"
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
                      className={`flex w-full items-center gap-2.5 rounded-[var(--radius)] px-3 py-2.5 text-left text-[13.5px] font-semibold ${
                        isActive
                          ? "bg-[var(--surface)] text-[var(--primary)]"
                          : "text-[var(--muted-foreground)] hover:bg-[var(--rw-surface-hover)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
            <p className="rw-mono text-[11px] text-[var(--muted-foreground)]">
              Independent APR & APY scoring
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
