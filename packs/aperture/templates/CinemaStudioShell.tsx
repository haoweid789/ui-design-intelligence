"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Aperture,
  CaretLeft,
  CaretRight,
  FilmSlate,
  FolderOpen,
  GearSix,
  MagnifyingGlass,
  Moon,
  Rows,
  Sparkle,
  Sun,
  X,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export type StudioRouteId = "reel" | "studio" | "queue" | "library" | "settings" | "docs";

export interface StudioNavEntry {
  id: StudioRouteId;
  label: string;
  href?: string;
}

export interface CinemaStudioShellProps {
  studioName?: string;
  reelTitle?: string;
  activeRoute?: StudioRouteId;
  creditsRemaining?: number;
  themeMode?: "dark" | "light";
  onSelectRoute?: (route: StudioRouteId) => void;
  onToggleTheme?: (next: "dark" | "light") => void;
  onOpenCommandPalette?: () => void;
  onPrimaryAction?: () => void;
  primaryActionLabel?: string;
  children: ReactNode;
}

const NAV_ENTRIES: StudioNavEntry[] = [
  { id: "reel", label: "Showreel" },
  { id: "studio", label: "Studio Deck" },
  { id: "queue", label: "Render Queue" },
  { id: "library", label: "Shot Library" },
  { id: "docs", label: "Prompt Docs" },
  { id: "settings", label: "Settings" },
];

function RouteIcon({ id }: { id: StudioRouteId }) {
  switch (id) {
    case "reel":
      return <FilmSlate className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "studio":
      return <Sparkle className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "queue":
      return <Rows className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "library":
      return <FolderOpen className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "settings":
      return <GearSix className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "docs":
      return <Aperture className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
}

/**
 * Responsive Aperture Generative Cinema studio shell featuring a universal skip link,
 * translucent frosted topbar, horizontally collapsible desktop sidebar, mobile dialog drawer,
 * GPU credit meter, and seamless Theater Dark / Editorial Paper Light toggle.
 */
export function CinemaStudioShell({
  studioName = "Northstar Pictures",
  reelTitle = "Nocturne in Rain · Reel 04",
  activeRoute = "studio",
  creditsRemaining = 1840,
  themeMode,
  onSelectRoute,
  onToggleTheme,
  onOpenCommandPalette,
  onPrimaryAction,
  primaryActionLabel = "New Shot",
  children,
}: CinemaStudioShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [internalTheme, setInternalTheme] = useState<"dark" | "light">(themeMode ?? "dark");

  const resolvedTheme = themeMode ?? internalTheme;

  useEffect(() => {
    if (themeMode) setInternalTheme(themeMode);
  }, [themeMode]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileMenuOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen]);

  function handleThemeSwitch() {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    setInternalTheme(next);
    if (typeof document !== "undefined") {
      document.documentElement.dataset.theme = next;
    }
    onToggleTheme?.(next);
  }

  function renderNavList(closeMobile?: boolean) {
    return (
      <nav aria-label="Studio navigation" className="flex flex-col gap-1">
        {NAV_ENTRIES.map((entry) => {
          const active = activeRoute === entry.id;
          return (
            <button
              key={entry.id}
              type="button"
              aria-current={active ? "page" : undefined}
              onClick={() => {
                onSelectRoute?.(entry.id);
                if (closeMobile) setMobileMenuOpen(false);
              }}
              style={
                active
                  ? {
                      backgroundColor: "var(--ap-pill-indigo-bg)",
                      borderColor: "var(--ap-pill-indigo-border)",
                      color: "var(--ap-pill-indigo-ink)",
                    }
                  : undefined
              }
              className={`flex items-center gap-2.5 rounded-[8px] border px-3 py-2 text-left text-xs font-medium transition-colors duration-150 ${
                active
                  ? ""
                  : "border-transparent text-[var(--muted-foreground)] hover:bg-[var(--ap-surface-hover)] hover:text-[var(--foreground)]"
              }`}
            >
              <RouteIcon id={entry.id} />
              <span>{entry.label}</span>
            </button>
          );
        })}
      </nav>
    );
  }

  return (
    <div
      data-theme={resolvedTheme}
      className="ap-root flex min-h-screen flex-col bg-[var(--background)] text-[var(--foreground)]"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="ap-glass sticky top-0 z-30 border-x-0 border-t-0">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open studio navigation"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] lg:hidden"
            >
              <Rows className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label={sidebarOpen ? "Collapse sidebar rail" : "Expand sidebar rail"}
              className="hidden h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] lg:inline-flex"
            >
              {sidebarOpen ? (
                <CaretLeft className="h-4 w-4" aria-hidden="true" />
              ) : (
                <CaretRight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <div className="flex min-w-0 items-center gap-2">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-[var(--primary)] text-[var(--primary-foreground)]">
                <Aperture className="h-4 w-4" weight="bold" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block truncate font-[var(--font-display)] text-sm font-semibold tracking-[-0.02em]">
                  Aperture
                </span>
                <span className="hidden truncate font-mono text-[10.5px] text-[var(--muted-foreground)] sm:block">
                  {studioName} · {reelTitle}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open studio command palette"
                className="ap-pill hidden px-3 py-1.5 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] sm:inline-flex"
              >
                <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Commands</span>
                <kbd className="ap-kbd ml-1">⌘K</kbd>
              </button>
            )}

            <button
              type="button"
              onClick={handleThemeSwitch}
              aria-label={
                resolvedTheme === "dark"
                  ? "Switch to editorial paper light mode"
                  : "Switch to theater dark mode"
              }
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] transition-colors duration-150 hover:border-[var(--ap-border-strong)]"
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onPrimaryAction}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--primary)] px-3.5 py-1.5 text-xs font-semibold text-[var(--primary-foreground)] transition-opacity duration-150 hover:opacity-95"
            >
              <Sparkle className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
              <span>{primaryActionLabel}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1440px] flex-1">
        {sidebarOpen && (
          <aside className="hidden w-[224px] shrink-0 flex-col justify-between border-r border-[var(--border)] bg-[var(--app-bg)] p-4 lg:flex">
            <div>
              <p className="mb-2 px-3 font-mono text-[10px] font-medium uppercase tracking-[0.09em] text-[var(--ap-ink-faint)]">
                Workspace
              </p>
              {renderNavList(false)}
            </div>

            <div className="rounded-[8px] border border-[var(--border)] bg-[var(--card)] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                  GPU Credits
                </span>
                <StatusBadge tone="rendered" label="Nominal" />
              </div>
              <p className="mt-1.5 font-mono text-lg font-semibold text-[var(--foreground)] tabular-nums">
                {creditsRemaining.toLocaleString()}
              </p>
              <p className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                Director Pool · 24 fps priority
              </p>
            </div>
          </aside>
        )}

        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 px-4 py-6 sm:px-6">
          {children}
        </main>
      </div>

      {mobileMenuOpen && (
        <div
          role="presentation"
          onClick={() => setMobileMenuOpen(false)}
          style={{ backgroundColor: "rgba(5, 7, 14, 0.64)" }}
          className="fixed inset-0 z-40 flex lg:hidden"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile studio navigation"
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-[260px] flex-col justify-between border-r border-[var(--border)] bg-[var(--app-bg)] p-4"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="font-[var(--font-display)] text-sm font-semibold">
                  Aperture Studio
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close studio navigation"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {renderNavList(true)}
            </div>
            <div className="rounded-[8px] border border-[var(--border)] bg-[var(--card)] p-3 font-mono text-xs tabular-nums">
              <span className="text-[var(--muted-foreground)]">GPU Credits: </span>
              <span className="font-semibold text-[var(--foreground)]">
                {creditsRemaining.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
