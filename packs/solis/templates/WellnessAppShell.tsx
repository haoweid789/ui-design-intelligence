"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BookOpen,
  Calendar,
  Command,
  Heart,
  Lightning,
  MagnifyingGlass,
  Moon,
  Plus,
  Pulse,
  SlidersHorizontal,
  Sun,
  X,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export type WellnessNavIcon =
  | "readiness"
  | "sleep"
  | "heart"
  | "strain"
  | "journal"
  | "settings";

export interface WellnessNavItem {
  id: string;
  label: string;
  badge?: string;
  icon: WellnessNavIcon;
}

export interface WellnessAppShellProps {
  brandName?: string;
  memberName?: string;
  dateLabel?: string;
  syncStatus?: string;
  batteryPct?: number;
  navItems?: readonly WellnessNavItem[];
  activeNavId?: string;
  onSelectNav?: (id: string) => void;
  themeMode?: "light" | "dark";
  onToggleTheme?: () => void;
  onPrimaryAction?: () => void;
  primaryActionLabel?: string;
  onOpenCommandPalette?: () => void;
  children: ReactNode;
}

const DEFAULT_NAV_ITEMS: readonly WellnessNavItem[] = [
  { id: "readiness", label: "Daily Readiness", badge: "88", icon: "readiness" },
  { id: "sleep", label: "Sleep Architecture", badge: "7h 48m", icon: "sleep" },
  { id: "heart", label: "Heart & HRV", badge: "68 ms", icon: "heart" },
  { id: "strain", label: "Movement & Strain", icon: "strain" },
  { id: "journal", label: "Journal & Tags", icon: "journal" },
  { id: "settings", label: "Calibration & Settings", icon: "settings" },
];

function NavIcon({ icon, active }: { icon: WellnessNavIcon; active: boolean }) {
  const cls = "h-4 w-4 shrink-0";
  const weight = active ? "fill" : "regular";
  if (icon === "readiness") return <Heart className={cls} weight={weight} aria-hidden="true" />;
  if (icon === "sleep") return <Moon className={cls} weight={weight} aria-hidden="true" />;
  if (icon === "heart") return <Pulse className={cls} aria-hidden="true" />;
  if (icon === "strain") return <Lightning className={cls} weight={weight} aria-hidden="true" />;
  if (icon === "journal") return <BookOpen className={cls} weight={weight} aria-hidden="true" />;
  return <SlidersHorizontal className={cls} aria-hidden="true" />;
}

function SolisEmblem() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle
        cx="12"
        cy="12"
        r="9.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.28"
      />
      <path
        d="M5.2 14.8A7.2 7.2 0 1 1 18.8 14.8"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.2" fill="var(--success)" />
    </svg>
  );
}

/**
 * Calm Solis biometric wellness workspace shell featuring a horizontally collapsible
 * desktop rail, accessible mobile slide-over drawer (closed by default, nested-Escape safe),
 * warm parchment sticky top bar, and decisive cobalt primary check-in CTA.
 */
export function WellnessAppShell({
  brandName = "Solis",
  memberName = "Clara Vance",
  dateLabel = "Thu, Dec 04",
  syncStatus = "Synced · 06:42",
  batteryPct = 84,
  navItems = DEFAULT_NAV_ITEMS,
  activeNavId = "readiness",
  onSelectNav,
  themeMode = "light",
  onToggleTheme,
  onPrimaryAction,
  primaryActionLabel = "Log Check-In",
  onOpenCommandPalette,
  children,
}: WellnessAppShellProps) {
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const mobileMenuBtnRef = useRef<HTMLButtonElement>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (mobileDrawerOpen) {
      window.requestAnimationFrame(() => mobileCloseBtnRef.current?.focus());
    } else if (mobileMenuBtnRef.current && document.activeElement === document.body) {
      mobileMenuBtnRef.current.focus();
    }
  }, [mobileDrawerOpen]);

  function handleMobileDrawerKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      setMobileDrawerOpen(false);
      window.requestAnimationFrame(() => mobileMenuBtnRef.current?.focus());
    }
  }

  function renderNavList(closeDrawerOnSelect: boolean) {
    return (
      <nav aria-label="Biometric sections" className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive = item.id === activeNavId;
          return (
            <button
              key={item.id}
              type="button"
              aria-current={isActive ? "page" : undefined}
              onClick={() => {
                onSelectNav?.(item.id);
                if (closeDrawerOnSelect) {
                  setMobileDrawerOpen(false);
                }
              }}
              className={`flex w-full items-center justify-between gap-2 rounded-[var(--radius-md)] border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                isActive
                  ? "border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] shadow-[var(--sl-shadow-pill)]"
                  : "border-transparent text-[var(--sl-ink-soft)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
              }`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  className={
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-[var(--muted-foreground)]"
                  }
                >
                  <NavIcon icon={item.icon} active={isActive} />
                </span>
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge && (
                <span className="shrink-0 font-mono text-[10.5px] tabular-nums text-[var(--muted-foreground)]">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    );
  }

  const clampedBattery = Math.max(0, Math.min(100, Math.round(batteryPct)));

  return (
    <div className="sl-root flex min-h-screen flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to biometric overview
      </a>

      {/* Sticky Parchment Top Bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--topbar-bg)] px-4 backdrop-blur-sm sm:px-6">
        <div className="flex items-center gap-3">
          {/* Mobile Drawer Trigger */}
          <button
            ref={mobileMenuBtnRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileDrawerOpen}
            onClick={() => setMobileDrawerOpen(true)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          </button>

          {/* Desktop Horizontal Sidebar Collapse Trigger */}
          <button
            type="button"
            aria-label={desktopSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            aria-expanded={desktopSidebarOpen}
            onClick={() => setDesktopSidebarOpen((prev) => !prev)}
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)] lg:inline-flex"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2">
            <SolisEmblem />
            <span className="sl-display text-[22px] leading-none text-[var(--foreground)]">
              {brandName}
            </span>
          </div>

          <span className="hidden h-4 w-px bg-[var(--border)] sm:inline-block" aria-hidden="true" />

          <span className="hidden items-center gap-1.5 font-mono text-xs tabular-nums text-[var(--muted-foreground)] sm:inline-flex">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{dateLabel}</span>
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="hidden items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 text-xs text-[var(--muted-foreground)] shadow-[var(--sl-shadow-pill)] transition-colors hover:text-[var(--foreground)] md:inline-flex"
            >
              <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Quick jump...</span>
              <kbd className="inline-flex items-center gap-0.5 rounded-full border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[10px]">
                <Command className="h-2.5 w-2.5" aria-hidden="true" />K
              </kbd>
            </button>
          )}

          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                themeMode === "dark"
                  ? "Switch to warm parchment light mode"
                  : "Switch to espresso-night dark mode"
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] transition-colors hover:bg-[var(--secondary)]"
            >
              {themeMode === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onPrimaryAction}
            className="sl-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
          >
            <Plus className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
            <span>{primaryActionLabel}</span>
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        {/* Horizontally Collapsible Desktop Navigation Rail */}
        <aside
          aria-label="Primary biometric navigation"
          className={`hidden shrink-0 flex-col border-r border-[var(--border)] bg-[var(--app-bg)] transition-[width,opacity] duration-200 lg:flex ${
            desktopSidebarOpen
              ? "w-64 opacity-100"
              : "w-0 overflow-hidden border-r-0 opacity-0"
          }`}
        >
          <div className="border-b border-[var(--border)] px-4 py-3.5">
            <p className="text-xs font-medium text-[var(--foreground)]">
              {memberName}
            </p>
            <div className="mt-2">
              <StatusBadge tone="synced" label={syncStatus} live />
            </div>
          </div>

          {renderNavList(false)}

          <div className="border-t border-[var(--border)] p-4">
            <div className="flex items-center justify-between font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
              <span>Sensor Battery</span>
              <span className="font-medium text-[var(--foreground)]">
                {clampedBattery}%
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Wearable sensor battery level"
              aria-valuenow={clampedBattery}
              aria-valuemin={0}
              aria-valuemax={100}
              className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]"
            >
              <div
                style={{ width: `${clampedBattery}%` }}
                className="h-full rounded-full bg-[var(--success)]"
              />
            </div>
          </div>
        </aside>

        {/* Mobile Slide-Over Navigation Drawer */}
        {mobileDrawerOpen && (
          <div
            className="fixed inset-0 z-50 flex bg-[var(--backdrop)] backdrop-blur-xs lg:hidden"
            onClick={() => setMobileDrawerOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              onKeyDown={handleMobileDrawerKeyDown}
              onClick={(event) => event.stopPropagation()}
              className="sl-card-settle flex h-full w-72 max-w-[85vw] flex-col border-r border-[var(--border)] bg-[var(--app-bg)] shadow-[var(--sl-shadow-float)]"
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3.5">
                <div className="flex items-center gap-2">
                  <SolisEmblem />
                  <span className="sl-display text-xl text-[var(--foreground)]">
                    {brandName}
                  </span>
                </div>
                <button
                  ref={mobileCloseBtnRef}
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => {
                    setMobileDrawerOpen(false);
                    window.requestAnimationFrame(() =>
                      mobileMenuBtnRef.current?.focus()
                    );
                  }}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="border-b border-[var(--border)] px-4 py-3">
                <p className="text-xs font-medium text-[var(--foreground)]">
                  {memberName}
                </p>
                <div className="mt-2">
                  <StatusBadge tone="synced" label={syncStatus} live />
                </div>
              </div>

              {renderNavList(true)}
            </div>
          </div>
        )}

        {/* Independently Scrollable Workspace Content */}
        <main
          id="main-content"
          tabIndex={-1}
          className="min-w-0 flex-1 overflow-y-auto px-4 py-6 outline-none sm:px-6 lg:px-8"
        >
          <div className="mx-auto w-full max-w-[1400px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
