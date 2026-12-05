"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowsLeftRight,
  Bank,
  BookOpen,
  Command,
  GearSix,
  List,
  LockSimple,
  Moon,
  Receipt,
  ShieldCheck,
  Sun,
  Wallet,
  X,
} from "@phosphor-icons/react";

export type BanklinePersona = "Personal" | "Business" | "Wealth";

export interface BankingNavItem {
  id: string;
  label: string;
  icon: "accounts" | "transfer" | "statements" | "tiers" | "settings" | "docs";
}

export interface BankingPortalShellProps {
  children: ReactNode;
  activeNavId?: string;
  onSelectNav?: (id: string) => void;
  persona?: BanklinePersona;
  onChangePersona?: (persona: BanklinePersona) => void;
  onOpenCommand?: () => void;
  darkMode?: boolean;
  onToggleTheme?: () => void;
  memberName?: string;
  memberId?: string;
  navItems?: BankingNavItem[];
}

const DEFAULT_NAV: BankingNavItem[] = [
  { id: "accounts", label: "Accounts", icon: "accounts" },
  { id: "transfer", label: "Transfer", icon: "transfer" },
  { id: "statements", label: "Statements", icon: "statements" },
  { id: "tiers", label: "Account Tiers", icon: "tiers" },
  { id: "settings", label: "Settings", icon: "settings" },
  { id: "docs", label: "Docs", icon: "docs" },
];

const PERSONAS: BanklinePersona[] = ["Personal", "Business", "Wealth"];

function NavIcon({ kind }: { kind: BankingNavItem["icon"] }) {
  const cls = "h-4 w-4 shrink-0";
  switch (kind) {
    case "accounts":
      return <Wallet className={cls} weight="regular" aria-hidden="true" />;
    case "transfer":
      return <ArrowsLeftRight className={cls} weight="regular" aria-hidden="true" />;
    case "statements":
      return <Receipt className={cls} weight="regular" aria-hidden="true" />;
    case "tiers":
      return <ShieldCheck className={cls} weight="regular" aria-hidden="true" />;
    case "settings":
      return <GearSix className={cls} weight="regular" aria-hidden="true" />;
    case "docs":
      return <BookOpen className={cls} weight="regular" aria-hidden="true" />;
  }
}

/**
 * Bankline responsive retail banking portal shell.
 * Includes skip navigation, persona switcher tabs (Personal | Business | Wealth),
 * mobile focus-restoring drawer, quick command trigger, and regulator disclosure footer.
 */
export function BankingPortalShell({
  children,
  activeNavId = "accounts",
  onSelectNav,
  persona = "Personal",
  onChangePersona,
  onOpenCommand,
  darkMode = false,
  onToggleTheme,
  memberName = "Claire Bennett",
  memberId = "BK-40928",
  navItems = DEFAULT_NAV,
}: BankingPortalShellProps) {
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
      className="bk-root min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-3.5 focus:py-2 focus:text-xs focus:font-semibold"
        style={{
          backgroundColor: "var(--primary)",
          color: "var(--primary-foreground)",
          borderRadius: "var(--radius-xs)",
        }}
      >
        Skip to main content
      </a>

      {/* Persona Utility Rail */}
      <div
        className="border-b"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-1" role="tablist" aria-label="Customer segment">
            {PERSONAS.map((segment) => {
              const active = segment === persona;
              return (
                <button
                  key={segment}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangePersona?.(segment)}
                  className="relative px-3 py-2 text-xs font-semibold transition-colors"
                  style={{
                    color: active ? "var(--bk-blue-link)" : "var(--muted-foreground)",
                  }}
                >
                  {segment}
                  {active && (
                    <span
                      className="bk-tab-glide absolute inset-x-2 bottom-0 h-[2px]"
                      style={{ backgroundColor: "var(--primary)" }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="hidden items-center gap-4 text-xs sm:flex" style={{ color: "var(--muted-foreground)" }}>
            <span className="inline-flex items-center gap-1.5">
              <LockSimple className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
              Encrypted Session
            </span>
            <span className="bk-mono font-medium">
              {memberName} · {memberId}
            </span>
          </div>
        </div>
      </div>

      {/* Primary Institutional Header */}
      <header
        className="sticky top-0 z-30 border-b"
        style={{
          backgroundColor: "var(--background)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center border md:hidden"
              style={{
                borderColor: "var(--border)",
                borderRadius: "var(--radius-xs)",
                color: "var(--foreground)",
              }}
            >
              <List className="h-4 w-4" weight="bold" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex h-8 w-8 items-center justify-center"
                style={{
                  backgroundColor: "var(--primary)",
                  color: "var(--primary-foreground)",
                  borderRadius: "var(--radius-xs)",
                }}
              >
                <Bank className="h-4 w-4" weight="bold" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <div className="text-base font-bold tracking-tight">Bankline</div>
                <div className="text-[11px]" style={{ color: "var(--muted-foreground)" }}>
                  Consumer Banking
                </div>
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Banking screens">
            {navItems.map((item) => {
              const active = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => onSelectNav?.(item.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors"
                  style={{
                    borderRadius: "var(--radius-sm)",
                    backgroundColor: active ? "var(--bk-blue-wash)" : "transparent",
                    color: active ? "var(--bk-blue-link)" : "var(--foreground)",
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
                className="inline-flex h-9 items-center gap-2 border px-3 text-xs font-medium"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                  color: "var(--muted-foreground)",
                  borderRadius: "var(--radius-xs)",
                }}
                aria-label="Open banking command palette"
              >
                <Command className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Quick jump</span>
                <kbd
                  className="bk-mono border px-1.5 py-0.5 text-[10px]"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--card)",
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
                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                className="inline-flex h-9 w-9 items-center justify-center border"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--card)",
                  color: "var(--foreground)",
                  borderRadius: "var(--radius-xs)",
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
          aria-label="Banking navigation drawer"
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
            className="relative z-10 flex w-72 max-w-[82vw] flex-col border-r p-4"
            style={{
              backgroundColor: "var(--card)",
              borderColor: "var(--border)",
              boxShadow: "var(--bk-shadow-drawer)",
            }}
          >
            <div className="mb-4 flex items-center justify-between border-b pb-3" style={{ borderColor: "var(--border)" }}>
              <span className="text-sm font-bold">Bankline Retail</span>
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
                  borderRadius: "var(--radius-xs)",
                }}
              >
                <X className="h-4 w-4" weight="bold" aria-hidden="true" />
              </button>
            </div>
            <div className="flex flex-col gap-1">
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
                    className="flex items-center gap-2.5 px-3 py-2.5 text-left text-sm font-medium"
                    style={{
                      borderRadius: "var(--radius-xs)",
                      backgroundColor: active ? "var(--bk-blue-wash)" : "transparent",
                      color: active ? "var(--bk-blue-link)" : "var(--foreground)",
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
      <main id="main-content" className="mx-auto w-full max-w-[1360px] flex-1 px-4 py-6 sm:px-6">
        {children}
      </main>

      {/* Regulator-Conscious Footer */}
      <footer
        className="mt-10 border-t py-6"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto max-w-[1360px] space-y-4 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
              <span
                className="border px-2 py-1"
                style={{
                  borderColor: "var(--foreground)",
                  color: "var(--foreground)",
                }}
              >
                Member Deposit Protection
              </span>
              <span
                className="border px-2 py-1"
                style={{
                  borderColor: "var(--border-strong)",
                  color: "var(--muted-foreground)",
                }}
              >
                Equal Housing Lender
              </span>
            </div>
            <div className="bk-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
              support@bankline.example.com · Routing 021000048
            </div>
          </div>
          <p className="bk-disclosure py-3">
            Deposit accounts are insured up to $250,000.00 per depositor, per ownership category. Annual Percentage
            Yields (APY) shown in sample calculators are illustrative and subject to change after account opening.
          </p>
        </div>
      </footer>
    </div>
  );
}
