"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  BookOpen,
  Command,
  Cube,
  GitDiff,
  HardDrives,
  List,
  Moon,
  SlidersHorizontal,
  Stack,
  Sun,
  X,
} from "@phosphor-icons/react";

export interface InfraNavItem {
  id: string;
  label: string;
  count?: number;
}

export interface InfraControlShellProps {
  brandName?: string;
  organization?: string;
  activeWorkspace?: string;
  activeNavId: string;
  navItems?: InfraNavItem[];
  onSelectNav: (id: string) => void;
  onOpenPalette?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  children: ReactNode;
}

const DEFAULT_NAV: InfraNavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "plans", label: "Plans", count: 3 },
  { id: "state", label: "State" },
  { id: "pricing", label: "Pricing" },
  { id: "settings", label: "Settings" },
  { id: "docs", label: "Docs" },
];

/**
 * Bedrock enterprise 48px carbon-grid infrastructure control plane shell.
 * Enforces 0px sharp geometry, skip link, mobile drawer, and Cmd/Ctrl+K binding.
 */
export function InfraControlShell({
  brandName = "Bedrock Infra",
  organization = "kestrel-platform",
  activeWorkspace = "kestrel-prod-net",
  activeNavId,
  navItems = DEFAULT_NAV,
  onSelectNav,
  onOpenPalette,
  theme = "light",
  onToggleTheme,
  children,
}: InfraControlShellProps) {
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
    if (id.includes("plan")) return GitDiff;
    if (id.includes("state")) return HardDrives;
    if (id.includes("set")) return SlidersHorizontal;
    if (id.includes("doc")) return BookOpen;
    return Cube;
  };

  return (
    <div className="bd-root min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 rounded-none bg-[var(--primary)] px-3 py-2 text-[12px] font-medium text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--background)]">
        <div className="mx-auto flex h-12 w-full max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation drawer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-none border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] lg:hidden"
            >
              {mobileOpen ? (
                <X size={16} weight="bold" aria-hidden="true" />
              ) : (
                <List size={16} weight="bold" aria-hidden="true" />
              )}
            </button>

            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-none bg-[var(--primary)] text-[var(--primary-foreground)]">
                <Stack size={15} weight="bold" aria-hidden="true" />
              </span>
              <span className="text-[14px] font-semibold tracking-[-0.01em] text-[var(--foreground)]">
                {brandName}
              </span>
            </div>
          </div>

          <nav aria-label="Infrastructure sections" className="hidden h-full items-stretch lg:flex">
            {navItems.map((item) => {
              const active = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-none border-b-2 px-4 text-[13px] transition-colors ${
                    active
                      ? "border-[var(--primary)] font-semibold text-[var(--foreground)]"
                      : "border-transparent font-normal text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.count !== undefined && (
                    <span className="bd-mono bg-[var(--surface)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--foreground)]">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {onOpenPalette && (
              <button
                type="button"
                onClick={onOpenPalette}
                aria-label="Open infrastructure command palette"
                className="inline-flex h-8 items-center gap-2 rounded-none border border-[var(--border)] bg-[var(--surface)] px-3 text-[12px] text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--foreground)]"
              >
                <Command size={13} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Search state</span>
                <kbd className="bd-mono border border-[var(--border)] bg-[var(--background)] px-1 text-[10px] text-[var(--foreground)]">
                  ⌘K
                </kbd>
              </button>
            )}

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Switch to Light Grid theme" : "Switch to Dark Carbon theme"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-none border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--primary)]"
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
          <div className="mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[12px] text-[var(--muted-foreground)] sm:px-6">
            <div className="bd-mono flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[var(--foreground)]">{organization}</span>
              <span aria-hidden="true">/</span>
              <span className="text-[var(--bd-link)] font-medium">{activeWorkspace}</span>
            </div>
            <div className="bd-mono flex items-center gap-2">
              <span className="bd-status-pulse inline-block h-2 w-2 bg-[var(--success)]" aria-hidden="true" />
              <span className="text-[var(--foreground)]">Remote state lock: ready</span>
            </div>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile infrastructure menu"
            className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 lg:hidden"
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
                    className={`flex items-center justify-between rounded-none border px-3 py-2 text-left text-[13px] ${
                      active
                        ? "border-[var(--primary)] bg-[var(--primary)] font-semibold text-[var(--primary-foreground)]"
                        : "border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon size={14} weight="regular" aria-hidden="true" />
                      {item.label}
                    </span>
                    {item.count !== undefined && <span className="bd-mono text-[11px]">{item.count}</span>}
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="mx-auto w-full max-w-[1360px] flex-1 px-4 py-6 sm:px-6">
        {children}
      </main>
    </div>
  );
}
