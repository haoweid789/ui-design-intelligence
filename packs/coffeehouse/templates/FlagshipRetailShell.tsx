"use client";

import { useState, type ReactNode } from "react";
import {
  Coffee,
  List,
  MagnifyingGlass,
  MapPin,
  ShoppingBag,
  Star,
  X,
} from "@phosphor-icons/react";

export interface RetailNavItem {
  id: string;
  label: string;
  href?: string;
}

export interface FlagshipRetailShellProps {
  brandName?: string;
  storeName?: string;
  pickupEta?: string;
  navItems: readonly RetailNavItem[];
  activeNavId: string;
  onSelectNav?: (id: string) => void;
  bagCount?: number;
  starBalance?: number;
  onOpenCommand?: () => void;
  onOpenBag?: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

export function FlagshipRetailShell({
  brandName = "Coffeehouse Craft",
  storeName = "Alder St. Flagship",
  pickupEta = "4 min",
  navItems,
  activeNavId,
  onSelectNav,
  bagCount = 0,
  starBalance = 340,
  onOpenCommand,
  onOpenBag,
  children,
  footer,
}: FlagshipRetailShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div
      className="cf-root min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 cf-btn-pill cf-btn-primary px-4 py-2 text-sm"
      >
        Skip to content
      </a>

      <div
        className="cf-house-band text-xs px-4 py-2"
        style={{
          backgroundColor: "var(--cf-house-green)",
          color: "var(--cf-ink-on-dark)",
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <MapPin size={14} weight="bold" aria-hidden="true" />
            <span>{storeName}</span>
            <span aria-hidden="true">·</span>
            <span className="cf-mono">Ready in {pickupEta}</span>
          </span>
          <span
            className="inline-flex items-center gap-1.5 cf-mono font-semibold"
            style={{ color: "var(--cf-gold)" }}
          >
            <Star size={14} weight="fill" aria-hidden="true" />
            <span>{starBalance.toLocaleString("en-US")} Stars</span>
          </span>
        </div>
      </div>

      <header
        className="sticky top-0 z-40 border-b"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
          boxShadow: "var(--cf-shadow-nav)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border"
              style={{ borderColor: "var(--border-strong, var(--border))", color: "var(--foreground)" }}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X size={18} /> : <List size={18} />}
            </button>
            <span
              className="inline-flex items-center justify-center w-8 h-8 rounded-full shrink-0"
              style={{
                backgroundColor: "var(--primary)",
                color: "var(--primary-foreground)",
              }}
              aria-hidden="true"
            >
              <Coffee size={17} weight="bold" />
            </span>
            <span className="font-bold tracking-tight text-base truncate">{brandName}</span>
          </div>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const active = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => onSelectNav?.(item.id)}
                  className="px-3.5 py-1.5 rounded-full text-sm font-semibold transition-colors"
                  style={{
                    backgroundColor: active ? "var(--cf-surface-active)" : "transparent",
                    color: active ? "var(--accent)" : "var(--foreground)",
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenCommand && (
              <button
                type="button"
                onClick={onOpenCommand}
                className="cf-btn-pill cf-btn-outline h-9 px-3 text-xs"
                aria-label="Open menu command palette"
              >
                <MagnifyingGlass size={15} aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd
                  className="hidden sm:inline cf-mono text-[11px] px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: "var(--muted)", color: "var(--muted-foreground)" }}
                >
                  ⌘K
                </kbd>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenBag}
              className="cf-btn-pill cf-btn-primary h-9 px-3.5 text-xs"
              aria-label={`Pickup bag with ${bagCount} items`}
            >
              <ShoppingBag size={15} weight="bold" aria-hidden="true" />
              <span className="hidden sm:inline">Bag</span>
              <span
                key={bagCount}
                className="cf-mono cf-bag-pop px-1.5 py-0.5 rounded-full text-[11px] font-bold"
                style={{
                  backgroundColor: "var(--cf-house-green)",
                  color: "var(--cf-ink-on-dark)",
                }}
              >
                {bagCount}
              </span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t px-4 py-3 flex flex-wrap gap-2"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            {navItems.map((item) => {
              const active = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => {
                    onSelectNav?.(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className="px-3.5 py-1.5 rounded-full text-sm font-semibold"
                  style={{
                    backgroundColor: active ? "var(--primary)" : "var(--muted)",
                    color: active ? "var(--primary-foreground)" : "var(--foreground)",
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>

      {footer ?? (
        <footer
          className="cf-house-band border-t mt-12"
          style={{
            backgroundColor: "var(--cf-house-green)",
            color: "var(--cf-ink-on-dark)",
            borderColor: "var(--cf-uplift-green)",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 py-8 flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Coffee size={18} weight="bold" aria-hidden="true" />
              <span className="font-semibold">{brandName}</span>
            </div>
            <p className="text-xs" style={{ color: "var(--cf-ink-on-dark-soft)" }}>
              Roasted daily in small batches · coffeehouse.example.com
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}
