"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BookOpen,
  ChartBar,
  Command,
  Compass,
  Gauge,
  Moon,
  RocketLaunch,
  SlidersHorizontal,
  Sun,
  X,
} from "@phosphor-icons/react";
import { CommandPalette, type CommandAction } from "./CommandPalette";
import { StatusBadge } from "./StatusBadge";

export interface NavItem {
  id: string;
  label: string;
  code: string;
  icon: "mission" | "vehicle" | "trajectory" | "telemetry" | "settings" | "docs";
}

export interface MissionShowcaseShellProps {
  brand?: string;
  missionClock?: string;
  navItems?: NavItem[];
  activeNavId?: string;
  onNavigate?: (id: string) => void;
  units?: "metric" | "imperial";
  onUnitsChange?: (units: "metric" | "imperial") => void;
  theme?: "dark" | "light";
  onThemeChange?: (theme: "dark" | "light") => void;
  commands?: CommandAction[];
  onCommandSelect?: (id: string) => void;
  children: ReactNode;
}

const DEFAULT_NAV: NavItem[] = [
  { id: "showcase", label: "Mission Showcase", code: "01", icon: "mission" },
  { id: "configurator", label: "Spec Configurator", code: "02", icon: "vehicle" },
  { id: "trajectory", label: "Orbital Envelope", code: "03", icon: "trajectory" },
  { id: "telemetry", label: "Fleet Telemetry", code: "04", icon: "telemetry" },
  { id: "docs", label: "Flight Manual", code: "05", icon: "docs" },
  { id: "settings", label: "Console Settings", code: "06", icon: "settings" },
];

function RailIcon({ kind }: { kind: NavItem["icon"] }) {
  const cls = "h-4 w-4 shrink-0";
  if (kind === "mission") return <RocketLaunch className={cls} aria-hidden="true" />;
  if (kind === "vehicle") return <Gauge className={cls} aria-hidden="true" />;
  if (kind === "trajectory") return <Compass className={cls} aria-hidden="true" />;
  if (kind === "telemetry") return <ChartBar className={cls} aria-hidden="true" />;
  if (kind === "docs") return <BookOpen className={cls} aria-hidden="true" />;
  return <SlidersHorizontal className={cls} aria-hidden="true" />;
}

/**
 * Dual-mode Apex application shell with skip link, collapsible desktop mission rail,
 * focus-trapped mobile drawer, nested Escape dismissal, global Cmd/Ctrl+K command palette,
 * unit toggle, and Cinema-Black / Daylight Hangar theme switching.
 */
export function MissionShowcaseShell({
  brand = "NORTHSTAR APEX",
  missionClock = "T-00:14:22",
  navItems = DEFAULT_NAV,
  activeNavId = "showcase",
  onNavigate,
  units: controlledUnits,
  onUnitsChange,
  theme: controlledTheme,
  onThemeChange,
  commands,
  onCommandSelect,
  children,
}: MissionShowcaseShellProps) {
  const [railCollapsed, setRailCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [internalUnits, setInternalUnits] = useState<"metric" | "imperial">("metric");
  const [internalTheme, setInternalTheme] = useState<"dark" | "light">("dark");

  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);

  const units = controlledUnits ?? internalUnits;
  const theme = controlledTheme ?? internalTheme;

  const handleThemeToggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setInternalTheme(next);
    onThemeChange?.(next);
  };

  const handleUnitsToggle = () => {
    const next = units === "metric" ? "imperial" : "metric";
    setInternalUnits(next);
    onUnitsChange?.(next);
  };

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, []);

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    mobileCloseRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !paletteOpen) {
        e.preventDefault();
        setMobileDrawerOpen(false);
        mobileTriggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileDrawerOpen, paletteOpen]);

  const handleCommandAction = (id: string) => {
    if (id === "cmd-units-toggle") {
      handleUnitsToggle();
      return;
    }
    if (id === "cmd-theme-toggle") {
      handleThemeToggle();
      return;
    }
    onCommandSelect?.(id);
  };

  return (
    <div
      data-theme={theme}
      className="ax-root flex min-h-screen w-full bg-[var(--background)] text-[var(--foreground)]"
    >
      {/* Universal keyboard skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:border focus:border-[var(--ax-ghost-border)] focus:bg-[var(--background)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:text-[var(--foreground)]"
      >
        Skip to main content
      </a>

      {/* Desktop collapsible mission rail */}
      <aside
        aria-label="Primary mission navigation"
        className={`hidden shrink-0 flex-col border-r border-[var(--border)] bg-[var(--app-bg)] transition-[width] duration-200 lg:flex ${
          railCollapsed ? "w-[68px]" : "w-[248px]"
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-[var(--border)] px-4">
          {!railCollapsed && (
            <div className="flex items-center gap-2 overflow-hidden">
              <span className="inline-block h-2.5 w-2.5 shrink-0 bg-[var(--accent)]" aria-hidden="true" />
              <span className="ax-display truncate text-lg tracking-[0.08em] text-[var(--foreground)]">
                {brand}
              </span>
            </div>
          )}
          <button
            type="button"
            onClick={() => setRailCollapsed((c) => !c)}
            aria-label={railCollapsed ? "Expand navigation rail" : "Collapse navigation rail"}
            aria-expanded={!railCollapsed}
            className="flex h-8 w-8 items-center justify-center border border-[var(--border)] bg-[var(--surface)] font-mono text-[10px] text-[var(--muted-foreground)] hover:border-[var(--ax-border-strong)] hover:text-[var(--foreground)]"
          >
            {railCollapsed ? ">>" : "<<"}
          </button>
        </div>

        <nav className="flex-1 divide-y divide-[var(--border)]">
          {navItems.map((item) => {
            const active = item.id === activeNavId;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => onNavigate?.(item.id)}
                className={`flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors ${
                  active
                    ? "border-l-2 border-l-[var(--accent)] bg-[var(--surface)] text-[var(--foreground)]"
                    : "border-l-2 border-l-transparent text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                }`}
              >
                <RailIcon kind={item.icon} />
                {!railCollapsed && (
                  <span className="flex min-w-0 flex-1 items-center justify-between gap-2">
                    <span className="truncate font-mono text-[11px] uppercase tracking-[0.08em]">
                      {item.label}
                    </span>
                    <span className="font-mono text-[10px] tabular-nums text-[var(--ax-faint)]">
                      {item.code}
                    </span>
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {!railCollapsed && (
          <div className="border-t border-[var(--border)] p-4">
            <div className="ax-eyebrow">RANGE DOWNLINK</div>
            <div className="mt-1.5 flex items-center justify-between font-mono text-xs tabular-nums">
              <span className="text-[var(--success)]">PAD 39B NOMINAL</span>
              <span className="text-[var(--muted-foreground)]">{missionClock}</span>
            </div>
          </div>
        )}
      </aside>

      {/* Mobile slide-over navigation drawer */}
      {mobileDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile mission navigation"
          className="fixed inset-0 z-40 flex bg-[var(--backdrop)] lg:hidden"
          onClick={() => {
            setMobileDrawerOpen(false);
            mobileTriggerRef.current?.focus();
          }}
        >
          <div
            className="flex h-full w-72 max-w-[85vw] flex-col border-r border-[var(--ax-border-strong)] bg-[var(--app-bg)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-14 items-center justify-between border-b border-[var(--border)] px-4">
              <span className="ax-display text-lg tracking-[0.08em] text-[var(--foreground)]">
                {brand}
              </span>
              <button
                ref={mobileCloseRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setMobileDrawerOpen(false);
                  mobileTriggerRef.current?.focus();
                }}
                className="flex h-9 w-9 items-center justify-center border border-[var(--border)] text-[var(--foreground)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 divide-y divide-[var(--border)] overflow-y-auto">
              {navItems.map((item) => {
                const active = item.id === activeNavId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={active ? "page" : undefined}
                    onClick={() => {
                      onNavigate?.(item.id);
                      setMobileDrawerOpen(false);
                      mobileTriggerRef.current?.focus();
                    }}
                    className={`flex min-h-[44px] w-full items-center gap-3 px-4 py-3 text-left font-mono text-xs uppercase tracking-[0.08em] ${
                      active
                        ? "border-l-2 border-l-[var(--accent)] bg-[var(--surface)] text-[var(--foreground)]"
                        : "text-[var(--muted-foreground)]"
                    }`}
                  >
                    <RailIcon kind={item.icon} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--ax-topbar-bg)] px-4 backdrop-blur-xs sm:px-6">
          <div className="flex items-center gap-3">
            <button
              ref={mobileTriggerRef}
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileDrawerOpen}
              className="flex h-9 items-center border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--foreground)] lg:hidden"
            >
              MENU
            </button>
            <StatusBadge tone="nominal" label="GO FOR LAUNCH" pulse />
            <span className="hidden font-mono text-xs tabular-nums text-[var(--muted-foreground)] sm:inline">
              {missionClock}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleUnitsToggle}
              aria-label={`Switch telemetry units (currently ${units})`}
              className="hidden h-9 items-center border border-[var(--border)] bg-[var(--surface)] px-2.5 font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--foreground)] hover:border-[var(--ax-border-strong)] sm:inline-flex"
            >
              {units === "metric" ? "SI · METRIC" : "US · IMPERIAL"}
            </button>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="inline-flex h-9 items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--muted-foreground)] hover:border-[var(--ax-border-strong)] hover:text-[var(--foreground)]"
            >
              <Command className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">CMD</span>
              <kbd className="border border-[var(--border)] bg-[var(--app-bg)] px-1 py-0.5 text-[9px] text-[var(--foreground)]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={handleThemeToggle}
              aria-label={
                theme === "dark"
                  ? "Switch to Daylight Hangar light mode"
                  : "Switch to Cinema Black dark mode"
              }
              className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--ax-border-strong)]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </header>

        <main id="main-content" className="ax-telemetry-grid flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1440px]">{children}</div>
        </main>
      </div>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        items={commands}
        onSelect={handleCommandAction}
      />
    </div>
  );
}
