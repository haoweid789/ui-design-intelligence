"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  BookOpen,
  Command,
  Database,
  GitBranch,
  HardDrives,
  List,
  Moon,
  SlidersHorizontal,
  Sun,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";

export interface ManualNavItem {
  id: string;
  label: string;
  badge?: string;
}

export interface ManualInfraShellProps {
  brandName?: string;
  clusterName?: string;
  activeBranch?: string;
  activeNavId: string;
  navItems?: ManualNavItem[];
  onSelectNav: (id: string) => void;
  onOpenPalette?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  announcement?: string;
  children: ReactNode;
}

const DEFAULT_NAV: ManualNavItem[] = [
  { id: "manual", label: "Manual" },
  { id: "branches", label: "Branches", badge: "3" },
  { id: "revisions", label: "Revisions" },
  { id: "pricing", label: "Pricing" },
  { id: "settings", label: "Settings" },
  { id: "docs", label: "CLI Docs" },
];

/**
 * Monograph plain-text database console shell with piped header navigation,
 * active branch telemetry strip, mobile drawer, and skip-to-content landmark.
 */
export function ManualInfraShell({
  brandName = "Monograph DB",
  clusterName = "northstar-prod-us",
  activeBranch = "feat/billing-index",
  activeNavId,
  navItems = DEFAULT_NAV,
  onSelectNav,
  onOpenPalette,
  theme = "light",
  onToggleTheme,
  announcement = "RELEASE v2.2.0 :: Online non-blocking DDL cutover with zero replica stall.",
  children,
}: ManualInfraShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && onOpenPalette) {
        e.preventDefault();
        onOpenPalette();
      } else if (e.key === "Escape" && mobileOpen) {
        e.preventDefault();
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpenPalette, mobileOpen]);

  const iconForNav = (id: string) => {
    if (id.includes("branch")) return GitBranch;
    if (id.includes("rev")) return HardDrives;
    if (id.includes("set")) return SlidersHorizontal;
    if (id.includes("doc")) return BookOpen;
    return TerminalWindow;
  };

  return (
    <div className="mg-root min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 rounded-none border border-[var(--mg-rule-strong)] bg-[var(--primary)] px-3 py-1.5 text-[12px] font-semibold text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      {announcement && (
        <div
          className="border-b border-[var(--mg-rule-strong)] px-4 py-1.5 text-center text-[12px] font-medium"
          style={{
            backgroundColor: "var(--mg-announcement)",
            color: "var(--mg-announcement-ink)",
          }}
        >
          <span>{announcement}</span>
        </div>
      )}

      <header className="sticky top-0 z-30 border-b border-[var(--mg-rule)] bg-[var(--background)]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-none border border-[var(--mg-rule)] bg-[var(--surface)] text-[var(--foreground)] lg:hidden"
            >
              {mobileOpen ? <X size={16} weight="bold" aria-hidden="true" /> : <List size={16} weight="bold" aria-hidden="true" />}
            </button>

            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-none border border-[var(--mg-rule-strong)] bg-[var(--highlight)] text-[var(--highlight-foreground)]">
                <Database size={15} weight="bold" aria-hidden="true" />
              </span>
              <span className="text-[14px] font-bold tracking-[-0.02em] text-[var(--foreground)]">
                {brandName}
              </span>
            </div>
          </div>

          <nav aria-label="Primary manual sections" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item, idx) => {
              const active = item.id === activeNavId;
              return (
                <div key={item.id} className="flex items-center">
                  {idx > 0 && (
                    <span className="px-1.5 text-[12px] text-[var(--mg-hairline)]" aria-hidden="true">
                      |
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectNav(item.id)}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-none px-2.5 py-1 text-[13px] font-semibold transition-colors ${
                      active
                        ? "bg-[var(--highlight)] text-[var(--highlight-foreground)]"
                        : "text-[var(--mg-ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="ml-1.5 border border-current px-1 text-[10px]">
                        {item.badge}
                      </span>
                    )}
                  </button>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {onOpenPalette && (
              <button
                type="button"
                onClick={onOpenPalette}
                aria-label="Open command palette"
                className="inline-flex h-8 items-center gap-2 rounded-none border border-[var(--mg-rule)] bg-[var(--surface)] px-2.5 text-[12px] text-[var(--muted-foreground)] hover:border-[var(--mg-rule-strong)] hover:text-[var(--foreground)]"
              >
                <Command size={13} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Search manual</span>
                <kbd className="border border-[var(--border)] bg-[var(--background)] px-1 text-[10px] text-[var(--foreground)]">
                  ⌘K
                </kbd>
              </button>
            )}

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Switch to Light Manual theme" : "Switch to Dark Terminal theme"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-none border border-[var(--mg-rule)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--mg-rule-strong)]"
              >
                {theme === "dark" ? (
                  <Sun size={14} weight="bold" aria-hidden="true" />
                ) : (
                  <Moon size={14} weight="bold" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>

        <div className="border-t border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[12px] text-[var(--muted-foreground)] sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[var(--foreground)]">cluster:</span>
              <span>{clusterName}</span>
              <span aria-hidden="true">|</span>
              <span className="font-semibold text-[var(--foreground)]">branch:</span>
              <span className="inline-flex items-center gap-1 text-[var(--mg-link)]">
                <GitBranch size={12} weight="bold" aria-hidden="true" />
                {activeBranch}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[var(--success)] font-semibold">[ONLINE · 0 ms LOCK]</span>
              <span className="mg-cursor-blink inline-block h-3 w-1.5 bg-[var(--primary)]" aria-hidden="true" />
            </div>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile manual navigation"
            className="border-t border-[var(--mg-rule)] bg-[var(--background)] px-4 py-3 lg:hidden"
          >
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {navItems.map((item) => {
                const Icon = iconForNav(item.id);
                const active = item.id === activeNavId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectNav(item.id);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-none border px-3 py-2 text-left text-[13px] font-semibold ${
                      active
                        ? "border-[var(--mg-rule-strong)] bg-[var(--highlight)] text-[var(--highlight-foreground)]"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon size={14} weight="regular" aria-hidden="true" />
                      {item.label}
                    </span>
                    {item.badge && <span className="text-[11px]">{item.badge}</span>}
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 sm:px-6">
        {children}
      </main>
    </div>
  );
}
