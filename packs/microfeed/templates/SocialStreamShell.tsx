"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  At,
  Bell,
  GearSix,
  House,
  List,
  MagnifyingGlass,
  Moon,
  PencilSimple,
  Sun,
  User,
  X,
} from "@phosphor-icons/react";

export type StreamNavKey = "home" | "stream" | "mentions" | "profile" | "settings";

export interface SocialStreamShellProps {
  children: ReactNode;
  sidebar?: ReactNode;
  activeNav?: StreamNavKey;
  onNavigate?: (key: StreamNavKey) => void;
  onOpenCompose?: () => void;
  onOpenCommand?: () => void;
  unreadMentions?: number;
  pageTitle?: string;
}

const NAV_ITEMS: { key: StreamNavKey; label: string; icon: typeof House }[] = [
  { key: "home", label: "Home", icon: House },
  { key: "stream", label: "Stream", icon: At },
  { key: "mentions", label: "Mentions", icon: Bell },
  { key: "profile", label: "Profile", icon: User },
  { key: "settings", label: "Settings", icon: GearSix },
];

/**
 * Three-column monochrome Microfeed reading shell: 224px left navigation rail,
 * centered 640px hairline conversation column, and optional companion context rail.
 */
export function SocialStreamShell({
  children,
  sidebar,
  activeNav = "home",
  onNavigate,
  onOpenCompose,
  onOpenCommand,
  unreadMentions = 3,
  pageTitle = "Home",
}: SocialStreamShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenCommand?.();
      } else if (event.key === "Escape" && drawerOpen) {
        event.stopPropagation();
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen, onOpenCommand]);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  }

  return (
    <div className="mf-root min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      {/* Mobile Sticky Top Chrome */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--topbar-bg)] px-4 backdrop-blur-sm lg:hidden">
        <button
          type="button"
          aria-label="Open navigation menu"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--secondary)] cursor-pointer"
        >
          <List size={18} weight="regular" aria-hidden="true" />
        </button>

        <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-[-0.015em]">
          <At size={18} weight="bold" aria-hidden="true" />
          <span>Microfeed</span>
        </span>

        <button
          type="button"
          onClick={onOpenCompose}
          className="mf-btn-pill inline-flex h-8 items-center gap-1.5 px-3.5 text-xs font-semibold cursor-pointer"
        >
          <PencilSimple size={14} weight="bold" aria-hidden="true" />
          <span>Post</span>
        </button>
      </header>

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-3 py-4 sm:px-6 lg:grid-cols-[224px_minmax(0,640px)_minmax(0,320px)] lg:justify-center lg:py-6">
        {/* Left Navigation Rail */}
        <aside className="hidden lg:flex lg:flex-col lg:justify-between lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)]">
          <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <div className="inline-flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)]">
                  <At size={17} weight="bold" aria-hidden="true" />
                </span>
                <span className="text-[17px] font-bold tracking-[-0.02em]">Microfeed</span>
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--secondary)] cursor-pointer"
              >
                {dark ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
              </button>
            </div>

            <nav aria-label="Primary stream navigation" className="space-y-1">
              {NAV_ITEMS.map(({ key, label, icon: Icon }) => {
                const isActive = activeNav === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => onNavigate?.(key)}
                    className={`flex w-full items-center justify-between rounded-[var(--radius-sm)] px-3 py-2 text-[15px] transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[var(--mf-surface-selected)] font-semibold text-[var(--foreground)]"
                        : "font-normal text-[var(--mf-ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-3">
                      <Icon size={20} weight={isActive ? "fill" : "regular"} aria-hidden="true" />
                      <span>{label}</span>
                    </span>
                    {key === "mentions" && unreadMentions > 0 && (
                      <span className="mf-tabular inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--highlight)] px-1.5 font-mono text-[11px] font-semibold text-[var(--primary-foreground)]">
                        {unreadMentions}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="space-y-2 px-1">
              <button
                type="button"
                onClick={onOpenCompose}
                className="mf-btn-pill flex h-10 w-full items-center justify-center gap-2 px-4 text-sm font-semibold cursor-pointer"
              >
                <PencilSimple size={16} weight="bold" aria-hidden="true" />
                <span>New post</span>
              </button>

              <button
                type="button"
                onClick={onOpenCommand}
                className="flex h-9 w-full items-center justify-between rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-3 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <MagnifyingGlass size={14} aria-hidden="true" />
                  <span>Quick search</span>
                </span>
                <kbd className="rounded border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[10px]">
                  ⌘K
                </kbd>
              </button>
            </div>
          </div>

          <p className="px-3 text-xs text-[var(--muted-foreground)]">
            Microfeed v2.2.0 · Monochrome Stream
          </p>
        </aside>

        {/* Centered 640px Conversation Column */}
        <main id="main-content" className="min-w-0 w-full max-w-[640px] justify-self-center">
          <div className="mb-3 flex items-center justify-between px-2">
            <h1 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.015em] text-[var(--foreground)]">
              {pageTitle}
            </h1>
            <span className="mf-tabular inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--muted-foreground)]">
              <span className="mf-live-dot h-2 w-2 rounded-full bg-[var(--success)]" aria-hidden="true" />
              <span>Stream active</span>
            </span>
          </div>
          <div className="mf-feed-column overflow-hidden">{children}</div>
        </main>

        {/* Companion Context Rail */}
        {sidebar && (
          <aside className="hidden lg:block lg:sticky lg:top-6 lg:self-start">{sidebar}</aside>
        )}
      </div>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Stream navigation"
          className="fixed inset-0 z-50 flex bg-[var(--backdrop)] lg:hidden"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="mf-sheet-rise flex h-full w-72 max-w-[82vw] flex-col justify-between border-r border-[var(--border)] bg-[var(--background)] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-base font-bold">
                  <At size={18} weight="bold" aria-hidden="true" />
                  <span>Microfeed</span>
                </span>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)] cursor-pointer"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
              <nav className="space-y-1">
                {NAV_ITEMS.map(({ key, label, icon: Icon }) => {
                  const isActive = activeNav === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        onNavigate?.(key);
                        setDrawerOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-sm cursor-pointer ${
                        isActive
                          ? "bg-[var(--mf-surface-selected)] font-semibold text-[var(--foreground)]"
                          : "text-[var(--mf-ink-secondary)] hover:bg-[var(--surface)]"
                      }`}
                    >
                      <Icon size={18} weight={isActive ? "fill" : "regular"} aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--foreground)] cursor-pointer"
            >
              {dark ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
              <span>{dark ? "Light theme" : "Dark theme"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
