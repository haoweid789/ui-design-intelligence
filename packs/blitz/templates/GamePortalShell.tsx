"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Compass,
  Fire,
  GameController,
  Heart,
  List,
  MagnifyingGlass,
  Trophy,
  UsersThree,
  X,
} from "@phosphor-icons/react";

const CATEGORIES = [
  { id: "discover", label: "Discover", icon: Compass },
  { id: "trending", label: "Trending", icon: Fire },
  { id: "multiplayer", label: ".IO Multiplayer", icon: UsersThree },
  { id: "tournaments", label: "Tournaments", icon: Trophy },
  { id: "favorites", label: "Favorites", icon: Heart },
];

export function GamePortalShell({
  brand = "Blitz",
  xpPercent = 68,
  level = 12,
  onOpenSearch,
  children,
}: {
  brand?: string;
  xpPercent?: number;
  level?: number;
  onOpenSearch?: () => void;
  children: ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("discover");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusables = drawerRef.current?.querySelectorAll<HTMLElement>(
      'button, a[href], input, [tabindex]:not([tabindex="-1"])',
    );
    focusables?.[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setMobileOpen(false);
        return;
      }
      if (e.key === "Tab" && focusables && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      menuButtonRef.current?.focus();
    };
  }, [mobileOpen]);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius-sm)] focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--accent-foreground)]"
      >
        Skip to games
      </a>

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--topbar-bg)] backdrop-blur-md px-4 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle category menu"
            aria-expanded={mobileOpen}
            className="md:hidden rounded-[var(--radius-sm)] p-1.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <List className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label="Collapse sidebar"
            aria-expanded={!collapsed}
            className="hidden md:inline-flex rounded-[var(--radius-sm)] p-1.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <List className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="inline-flex items-center gap-2 font-display font-bold tracking-tight text-base truncate">
            <GameController className="h-5 w-5 shrink-0 text-[var(--accent)]" weight="fill" aria-hidden="true" />
            <span className="truncate">{brand}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenSearch}
          className="inline-flex items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 font-mono text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
        >
          <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Search games</span>
          <kbd className="hidden sm:inline rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 text-[10px]">
            ⌘K
          </kbd>
        </button>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden sm:flex items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1">
            <span className="font-mono text-[11px] font-semibold text-[var(--highlight)] tabular-nums">
              LVL {level}
            </span>
            <div
              role="progressbar"
              aria-label="Player XP progress"
              aria-valuenow={xpPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-1.5 w-16 overflow-hidden rounded-full bg-[var(--background)]"
            >
              <div className="h-full bg-[var(--highlight)]" style={{ width: `${xpPercent}%` }} />
            </div>
          </div>
          <button
            type="button"
            className="rounded-[var(--radius)] bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-foreground)] cursor-pointer"
          >
            Guest Play
          </button>
        </div>
      </header>

      <div className="relative flex flex-1 min-h-0">
        {mobileOpen && (
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-[var(--backdrop)] backdrop-blur-sm md:hidden"
          />
        )}

        <aside
          ref={drawerRef}
          role={mobileOpen ? "dialog" : undefined}
          aria-modal={mobileOpen ? "true" : undefined}
          aria-label="Game categories"
          className={`${
            mobileOpen ? "fixed inset-y-0 left-0 z-50 flex w-60 flex-col bz-drawer-enter" : "hidden"
          } md:static md:z-auto md:flex md:flex-col shrink-0 border-r border-[var(--border)] bg-[var(--surface)] transition-all ${
            collapsed ? "md:w-16" : "md:w-52"
          }`}
        >
          {mobileOpen && (
            <div className="flex h-14 items-center justify-between border-b border-[var(--border)] px-4 md:hidden">
              <span className="font-display text-sm font-bold">{brand}</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close category menu"
                className="rounded-[var(--radius-sm)] p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}

          <nav aria-label="Game categories" className="p-2 space-y-1 flex-1 overflow-y-auto">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setMobileOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 rounded-[var(--radius)] px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--accent-wash)] text-[var(--accent)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--surface-2)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" weight={active ? "fill" : "regular"} aria-hidden="true" />
                  {(!collapsed || mobileOpen) && <span className="truncate">{cat.label}</span>}
                </button>
              );
            })}
          </nav>
        </aside>

        <main id="main-content" className="flex-1 min-w-0 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
