"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  CreditCard,
  Wallet,
  Users,
  Code as Code2,
  GearSix as Settings,
  List as Menu,
  Plus,
  Vault,
  X,
} from "@phosphor-icons/react";

const NAV = [
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "balances", label: "Balances", icon: Wallet },
  { id: "customers", label: "Customers", icon: Users },
  { id: "developers", label: "Developers", icon: Code2 },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

export function LedgerAppShell({
  title = "Payments Ledger",
  children,
  onPrimaryAction,
}: {
  title?: string;
  children: ReactNode;
  onPrimaryAction?: () => void;
}) {
  const [active, setActive] = useState("payments");
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <div className="min-h-[540px] flex bg-[var(--background)] text-[var(--foreground)] font-sans">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[6px] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-[var(--ld-scrim)] lg:hidden"
          onClick={() => {
            setMobileOpen(false);
            toggleBtnRef.current?.focus();
          }}
          aria-hidden="true"
        />
      )}

      <aside
        role={mobileOpen ? "dialog" : undefined}
        aria-modal={mobileOpen ? "true" : undefined}
        aria-label="Ledger navigation"
        className={`${
          mobileOpen ? "fixed inset-y-0 left-0 z-40 flex" : "hidden lg:flex"
        } w-[224px] shrink-0 flex-col border-r border-[var(--border)] bg-[var(--surface)] p-4`}
      >
        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-[5px] bg-[var(--primary)] text-[var(--primary-foreground)]">
            <Vault className="h-3.5 w-3.5" weight="bold" />
          </span>
          <span>Meridian Treasury</span>
        </div>

        <nav className="mt-5 flex-1 space-y-1">
          {NAV.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === active;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  setActive(item.id);
                  setMobileOpen(false);
                }}
                className={`flex w-full items-center gap-2.5 rounded-[6px] px-2.5 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "border border-[var(--border)] bg-[var(--card)] text-[var(--primary)] shadow-xs"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--card)] hover:text-[var(--foreground)]"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="rounded-[6px] border border-[var(--border)] bg-[var(--card)] p-3 text-xs">
          <div className="font-medium text-[var(--foreground)]">API Mode</div>
          <div className="mt-1 font-mono text-[11px] text-[var(--chart-3)]">● Live keys active</div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b border-[var(--border)] px-5">
          <div className="flex items-center gap-2.5">
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              className="rounded p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] lg:hidden"
              aria-label="Toggle navigation"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <h2 className="text-sm font-semibold text-[var(--foreground)]">{title}</h2>
          </div>

          <button
            type="button"
            onClick={onPrimaryAction}
            className="inline-flex items-center gap-1.5 rounded-[6px] bg-[var(--primary)] px-3 py-1.5 text-xs font-medium text-[var(--primary-foreground)] shadow-[var(--ld-shadow-button)] transition-opacity hover:opacity-95 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Create invoice</span>
          </button>
        </header>
        <main id="main-content" className="flex-1 overflow-auto p-5">
          {children}
        </main>
      </div>
    </div>
  );
}
