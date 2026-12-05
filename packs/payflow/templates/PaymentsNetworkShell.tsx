"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BookOpen,
  Command,
  CreditCard,
  GearSix,
  Globe,
  List,
  Moon,
  PaperPlaneTilt,
  Receipt,
  Sun,
  Wallet,
  X,
} from "@phosphor-icons/react";

export interface PaymentsNavItem {
  id: string;
  label: string;
  icon: "home" | "send" | "wallet" | "fees" | "settings" | "docs";
}

export interface PaymentsNetworkShellProps {
  children: ReactNode;
  activeNavId?: string;
  onSelectNav?: (id: string) => void;
  onOpenCommand?: () => void;
  darkMode?: boolean;
  onToggleTheme?: () => void;
  handle?: string;
  navItems?: PaymentsNavItem[];
}

const DEFAULT_NAV: PaymentsNavItem[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "send", label: "Send & Split", icon: "send" },
  { id: "wallet", label: "Wallet", icon: "wallet" },
  { id: "fees", label: "Merchant Fees", icon: "fees" },
  { id: "settings", label: "Settings", icon: "settings" },
  { id: "docs", label: "Docs", icon: "docs" },
];

function NavIcon({ kind }: { kind: PaymentsNavItem["icon"] }) {
  const cls = "h-4 w-4 shrink-0";
  switch (kind) {
    case "home":
      return <Globe className={cls} weight="bold" aria-hidden="true" />;
    case "send":
      return <PaperPlaneTilt className={cls} weight="bold" aria-hidden="true" />;
    case "wallet":
      return <Wallet className={cls} weight="bold" aria-hidden="true" />;
    case "fees":
      return <CreditCard className={cls} weight="bold" aria-hidden="true" />;
    case "settings":
      return <GearSix className={cls} weight="bold" aria-hidden="true" />;
    case "docs":
      return <BookOpen className={cls} weight="bold" aria-hidden="true" />;
  }
}

/**
 * Payflow monochrome-first global payments shell with floating pill header,
 * skip link, mobile focus-restoring drawer, and full-bleed obsidian footer.
 */
export function PaymentsNetworkShell({
  children,
  activeNavId = "home",
  onSelectNav,
  onOpenCommand,
  darkMode = false,
  onToggleTheme,
  handle = "@jordan.reed",
  navItems = DEFAULT_NAV,
}: PaymentsNetworkShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    closeBtnRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        triggerRef.current?.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <div
      className="pf-root min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:text-xs focus:font-bold"
        style={{
          backgroundColor: "var(--primary)",
          color: "var(--primary-foreground)",
          borderRadius: "var(--radius-pill)",
        }}
      >
        Skip to main content
      </a>

      {/* Floating Capsule Header */}
      <header className="sticky top-0 z-30 px-4 pt-3 sm:px-6">
        <div
          className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 border px-4 sm:px-6"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border)",
            borderRadius: "var(--radius-pill)",
            boxShadow: "var(--pf-shadow-nav)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center border md:hidden"
              style={{
                borderColor: "var(--border)",
                borderRadius: "var(--radius-pill)",
              }}
            >
              <List className="h-4 w-4" weight="bold" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2.5">
              <span
                className="relative inline-flex h-8 w-8 items-center justify-center"
                style={{
                  backgroundColor: "var(--primary)",
                  color: "var(--primary-foreground)",
                  borderRadius: "var(--radius-pill)",
                }}
              >
                <PaperPlaneTilt className="h-4 w-4" weight="fill" aria-hidden="true" />
              </span>
              <span className="text-base font-extrabold tracking-tight">Payflow</span>
            </div>
          </div>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Payments screens">
            {navItems.map((item) => {
              const active = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => onSelectNav?.(item.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold transition-colors"
                  style={{
                    borderRadius: "var(--radius-pill)",
                    backgroundColor: active ? "var(--primary)" : "transparent",
                    color: active ? "var(--primary-foreground)" : "var(--foreground)",
                  }}
                >
                  <NavIcon kind={item.icon} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {onOpenCommand && (
              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Open payments command palette"
                className="inline-flex h-9 items-center gap-2 border px-3 text-xs font-semibold"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--background)",
                  color: "var(--muted-foreground)",
                  borderRadius: "var(--radius-pill)",
                }}
              >
                <Command className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd
                  className="pf-mono border px-1.5 py-0.5 text-[10px]"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
                    color: "var(--foreground)",
                    borderRadius: "var(--radius-xs)",
                  }}
                >
                  ⌘K
                </kbd>
              </button>
            )}

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={darkMode ? "Switch to warm cream light mode" : "Switch to dark mode"}
                className="inline-flex h-9 w-9 items-center justify-center border"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--surface)",
                  color: "var(--foreground)",
                  borderRadius: "var(--radius-pill)",
                }}
              >
                {darkMode ? (
                  <Sun className="h-4 w-4" weight="bold" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" weight="bold" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Payflow mobile navigation"
        >
          <div
            className="fixed inset-0"
            style={{ backgroundColor: "var(--backdrop)" }}
            onClick={() => {
              setMobileOpen(false);
              triggerRef.current?.focus();
            }}
          />
          <div
            className="relative z-10 flex w-72 max-w-[82vw] flex-col border-r p-5"
            style={{
              backgroundColor: "var(--card)",
              borderColor: "var(--border)",
              boxShadow: "var(--pf-shadow-drawer)",
            }}
          >
            <div className="mb-4 flex items-center justify-between border-b pb-3" style={{ borderColor: "var(--border)" }}>
              <span className="text-base font-extrabold">Payflow</span>
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setMobileOpen(false);
                  triggerRef.current?.focus();
                }}
                className="inline-flex h-8 w-8 items-center justify-center border"
                style={{
                  borderColor: "var(--border)",
                  borderRadius: "var(--radius-pill)",
                }}
              >
                <X className="h-4 w-4" weight="bold" aria-hidden="true" />
              </button>
            </div>
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => {
                const active = item.id === activeNavId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={active ? "page" : undefined}
                    onClick={() => {
                      onSelectNav?.(item.id);
                      setMobileOpen(false);
                      triggerRef.current?.focus();
                    }}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-left text-sm font-semibold"
                    style={{
                      borderRadius: "var(--radius-pill)",
                      backgroundColor: active ? "var(--primary)" : "transparent",
                      color: active ? "var(--primary-foreground)" : "var(--foreground)",
                    }}
                  >
                    <NavIcon kind={item.icon} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main id="main-content" className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>

      {/* Full-Bleed Obsidian Footer Slab */}
      <footer className="pf-band-ink mt-12 py-10">
        <div className="mx-auto max-w-[1280px] space-y-6 px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest opacity-70">Payflow Global Mesh</p>
              <h2 className="pf-display mt-2 text-2xl sm:text-3xl">
                Built to settle at the pace of everyday life.
              </h2>
            </div>
            <div className="pf-mono text-xs opacity-80">
              Active handle {handle} · help@payflow.example.com
            </div>
          </div>
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-t pt-5 text-xs opacity-75"
            style={{ borderColor: "var(--border-strong)" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <Receipt className="h-3.5 w-3.5" aria-hidden="true" />
              Zero hidden spreads · Sample payments network by uikits.tech
            </span>
            <span className="pf-mono">135+ currencies · 0.4s average settlement</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
