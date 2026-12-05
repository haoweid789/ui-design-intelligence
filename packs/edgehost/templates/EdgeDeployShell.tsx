"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { GlobeHemisphereWest, List, MagnifyingGlass, RocketLaunch, X } from "@phosphor-icons/react";

export interface EdgeNavItem {
  id: string;
  label: string;
  badge?: string;
}

const DEFAULT_NAV: EdgeNavItem[] = [
  { id: "deployments", label: "Deployments", badge: "14" },
  { id: "functions", label: "Edge Functions", badge: "6" },
  { id: "domains", label: "Domains" },
  { id: "logs", label: "Runtime Logs" },
  { id: "settings", label: "Settings" },
];

export interface EdgeDeployShellProps {
  brand?: string;
  projectSlug?: string;
  activeRegion?: string;
  popCount?: number;
  navItems?: EdgeNavItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  onOpenCommand?: () => void;
  children: ReactNode;
}

/**
 * Token-driven Edgehost Web Edge Cloud workspace shell featuring a sticky frosted top bar,
 * segmented pill navigation, live PoP region beacon, Cmd/Ctrl+K command trigger, skip link,
 * and an accessible mobile navigation dialog with nested Escape handling and focus restoration.
 */
export function EdgeDeployShell({
  brand = "Edgehost",
  projectSlug = "northstar-storefront",
  activeRegion = "iad1",
  popCount = 38,
  navItems = DEFAULT_NAV,
  activeId = "deployments",
  onSelect,
  onOpenCommand,
  children,
}: EdgeDeployShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [internalId, setInternalId] = useState(activeId);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const currentId = onSelect ? activeId : internalId;
  const selectTab = onSelect ?? setInternalId;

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
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2.5 focus:left-2.5 focus:z-[100] focus:rounded-full focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)] focus:shadow-[var(--eh-shadow-float)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--topbar-bg)] backdrop-blur-md px-4 sm:px-6">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle workspace navigation"
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <List className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--eh-contrast-card)] text-[var(--eh-electric-cyan)]">
              <RocketLaunch className="h-4 w-4" weight="fill" aria-hidden="true" />
            </span>
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-semibold tracking-tight text-sm truncate">{brand}</span>
              <span className="hidden sm:inline text-[var(--muted-foreground)]" aria-hidden="true">
                /
              </span>
              <span className="hidden sm:inline font-mono text-xs text-[var(--muted-foreground)] truncate">
                {projectSlug}
              </span>
            </div>
          </div>
        </div>

        <nav
          className="hidden md:flex items-center gap-1 rounded-full bg-[var(--secondary)] p-1"
          aria-label="Edge cloud navigation"
        >
          {navItems.map((item) => {
            const isActive = currentId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => selectTab(item.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                  isActive
                    ? "bg-[var(--card)] text-[var(--foreground)] font-semibold shadow-[var(--eh-shadow-stage)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="ml-1.5 font-mono text-[10px] tabular-nums text-[var(--primary)]">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden lg:inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 font-mono text-[11px] tabular-nums text-[var(--foreground)]">
            <span className="eh-region-dot h-2 w-2 rounded-full bg-[var(--highlight)]" aria-hidden="true" />
            <GlobeHemisphereWest className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
            <span>
              {activeRegion} · {popCount} PoPs
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open edge command palette"
            className="inline-flex h-9 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 font-mono text-[11px] text-[var(--muted-foreground)] hover:border-[var(--eh-border-strong)] hover:text-[var(--foreground)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--secondary)] px-1.5 py-0.5 text-[10px] text-[var(--foreground)]">
              ⌘K
            </kbd>
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile workspace navigation"
          className="md:hidden border-b border-[var(--border)] bg-[var(--card)] p-4 space-y-1.5 shadow-[var(--eh-shadow-float)]"
        >
          <div className="mb-2 flex items-center justify-between px-2 font-mono text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
            <span>{projectSlug}</span>
            <span>
              {activeRegion} · {popCount} PoPs
            </span>
          </div>
          {navItems.map((item) => {
            const isActive = currentId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  selectTab(item.id);
                  closeMobileDrawer();
                }}
                className={`flex w-full items-center justify-between rounded-full px-4 py-2.5 text-left text-xs font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                  isActive
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold"
                    : "text-[var(--foreground)] hover:bg-[var(--secondary)]"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="font-mono text-[10px] tabular-nums opacity-85">{item.badge}</span>
                )}
              </button>
            );
          })}
        </div>
      )}

      <main id="main-content" className="flex-1 mx-auto w-full max-w-[1440px] p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
