"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  Bag,
  MagnifyingGlass,
  Moon,
  Plus,
  Sun,
  X,
} from "@phosphor-icons/react";

export interface StorefrontNavItem {
  id: string;
  label: string;
}

const DEFAULT_NAV: StorefrontNavItem[] = [
  { id: "new-arrivals", label: "New Arrivals" },
  { id: "lookbook", label: "Lookbook" },
  { id: "objects", label: "Objects" },
  { id: "maison", label: "La Maison" },
];

const FOOTER_COLUMNS = [
  {
    heading: "Client Services",
    links: ["Private Appointments", "Archival Care", "Shipping & Delivery", "Returns & Exchanges"],
  },
  {
    heading: "The Maison",
    links: ["Autumn Archive", "Craft Provenance", "Exhibition Monograph", "Salons Worldwide"],
  },
  {
    heading: "Legal Notices",
    links: ["Terms of Sale", "Privacy Policy", "Accessibility Statement", "Authenticity Ledger"],
  },
];

export interface MaisonStorefrontShellProps {
  brand?: string;
  navItems?: StorefrontNavItem[];
  activeId?: string;
  bagCount?: number;
  theme?: "light" | "dark";
  showFooter?: boolean;
  onSelectNav?: (id: string) => void;
  onOpenSearch?: () => void;
  onOpenBag?: () => void;
  onToggleTheme?: () => void;
  children: ReactNode;
}

/**
 * Three-zone 80px luxury gallery storefront shell with 0px sharp geometry,
 * hairline-draw navigation, accessible mobile drawer (Esc + focus restore),
 * global Cmd/Ctrl+K search trigger, bag count utility, and 4-column editorial footer.
 */
export function MaisonStorefrontShell({
  brand = "MAISON VESPER",
  navItems = DEFAULT_NAV,
  activeId = "new-arrivals",
  bagCount = 0,
  theme = "light",
  showFooter = true,
  onSelectNav,
  onOpenSearch,
  onOpenBag,
  onToggleTheme,
  children,
}: MaisonStorefrontShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [internalId, setInternalId] = useState(activeId);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterNotice, setNewsletterNotice] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const currentId = onSelectNav ? activeId : internalId;
  const selectNav = onSelectNav ?? setInternalId;

  function closeMobileMenu() {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }

  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && onOpenSearch) {
        e.preventDefault();
        onOpenSearch();
      }
    };
    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, [onOpenSearch]);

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

  function handleNewsletterSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !trimmed.includes("@")) {
      setNewsletterNotice("ENTER A VALID CLIENT EMAIL ADDRESS.");
      return;
    }
    setNewsletterNotice("DISPATCH SUBSCRIPTION CONFIRMED.");
    setNewsletterEmail("");
  }

  return (
    <div className="at-root min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-none focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-[11px] focus:font-medium focus:uppercase focus:tracking-[0.12em] focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 h-20 border-b border-[var(--border)] bg-[var(--topbar-bg)] backdrop-blur-md">
        <div className="mx-auto grid h-full max-w-[1440px] grid-cols-3 items-center px-4 sm:px-8">
          {/* Left Zone: Navigation / Mobile Menu Trigger */}
          <div className="flex items-center">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle gallery navigation"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex min-h-[44px] items-center gap-2 rounded-none px-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
            >
              {mobileOpen ? (
                <X className="h-3.5 w-3.5" weight="light" aria-hidden="true" />
              ) : (
                <Plus className="h-3.5 w-3.5" weight="light" aria-hidden="true" />
              )}
              <span>{mobileOpen ? "Close" : "Menu"}</span>
            </button>

            <nav className="hidden lg:flex items-center gap-6" aria-label="Primary collection navigation">
              {navItems.map((item) => {
                const isActive = currentId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? "page" : undefined}
                    data-active={isActive ? "true" : "false"}
                    onClick={() => selectNav(item.id)}
                    className="at-hairline-link min-h-[36px] rounded-none py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Center Zone: Architectural Wordmark */}
          <div className="flex justify-center">
            <a
              href="#main-content"
              className="truncate text-center text-[13px] sm:text-[14px] font-medium uppercase tracking-[0.26em] text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
            >
              {brand}
            </a>
          </div>

          {/* Right Zone: Search, Theme & Bag Utilities */}
          <div className="flex items-center justify-end gap-3 sm:gap-5">
            {onOpenSearch && (
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search archive"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-none px-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--foreground)] hover:text-[var(--muted-foreground)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <MagnifyingGlass className="h-4 w-4" weight="light" aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden md:inline-block rounded-none border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] tracking-normal text-[var(--muted-foreground)]">
                  ⌘K
                </kbd>
              </button>
            )}

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Switch to daylight gallery" : "Switch to gallery night"}
                className="inline-flex min-h-[44px] min-w-[36px] items-center justify-center rounded-none text-[var(--foreground)] hover:text-[var(--muted-foreground)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4" weight="light" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" weight="light" aria-hidden="true" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag (${bagCount} items)`}
              className="at-hairline-link inline-flex min-h-[44px] items-center gap-2 rounded-none px-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
            >
              <Bag className="h-4 w-4" weight="light" aria-hidden="true" />
              <span className="hidden sm:inline">Bag</span>
              <span className="font-mono text-[11px] at-tabular">({bagCount})</span>
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile gallery navigation"
          className="lg:hidden border-b border-[var(--border)] bg-[var(--background)] px-6 py-6"
        >
          <div className="space-y-2">
            {navItems.map((item) => {
              const isActive = currentId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    selectNav(item.id);
                    closeMobileMenu();
                  }}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-none border-b border-[var(--border)] py-3 text-left text-[11px] uppercase tracking-[0.12em] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                    isActive
                      ? "font-semibold text-[var(--foreground)]"
                      : "font-normal text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" weight="light" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {showFooter && (
        <footer className="border-t border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]">
          <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {FOOTER_COLUMNS.map((column) => (
                <div key={column.heading}>
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]">
                    {column.heading}
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {column.links.map((label) => (
                      <li key={label}>
                        <a
                          href="#main-content"
                          className="at-hairline-link text-[11px] uppercase tracking-[0.10em] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div>
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]">
                  Archive Dispatch
                </h2>
                <p className="mt-5 text-xs leading-relaxed text-[var(--muted-foreground)]">
                  Receive private lookbook previews and numbered object allocations from {brand}.
                </p>
                <form onSubmit={handleNewsletterSubmit} className="mt-6 flex items-end gap-3" noValidate>
                  <label htmlFor="at-footer-email" className="sr-only">
                    Client email address
                  </label>
                  <input
                    id="at-footer-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="CONCIERGE@EXAMPLE.COM"
                    className="at-input-underline w-full py-2.5 text-[11px] uppercase tracking-[0.10em] placeholder:text-[var(--muted-foreground)]"
                  />
                  <button
                    type="submit"
                    className="at-hairline-link shrink-0 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
                  >
                    Subscribe
                  </button>
                </form>
                {newsletterNotice && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="mt-3 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--at-highlight-ink)]"
                  >
                    {newsletterNotice}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-16 flex flex-col gap-3 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--muted-foreground)]">
                © 2026 {brand} · ATELIER ARCHIVE
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--muted-foreground)]">
                SHIPPING TO INTERNATIONAL · USD ($)
              </span>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
