"use client";

import { useState, type ReactNode } from "react";
import {
  BookOpen,
  GearSix,
  ListChecks,
  MagnifyingGlass,
  Microphone,
  Moon,
  SidebarSimple,
  SlidersHorizontal,
  Sun,
  Waveform,
  X,
} from "@phosphor-icons/react";

export type StudioNavId = "home" | "voice-lab" | "generations" | "pricing" | "settings" | "docs";

export interface VoiceStudioNavItem {
  id: StudioNavId;
  label: string;
  badge?: string;
}

export interface VoiceStudioShellProps {
  brandName?: string;
  version?: string;
  activeNav: StudioNavId;
  onSelectNav: (id: StudioNavId) => void;
  onOpenPalette?: () => void;
  theme?: "dark" | "light";
  onToggleTheme?: () => void;
  sampleRateLabel?: string;
  children: ReactNode;
}

const DEFAULT_NAV: readonly VoiceStudioNavItem[] = [
  { id: "home", label: "Studio" },
  { id: "voice-lab", label: "Voice Lab" },
  { id: "generations", label: "Generations", badge: "12" },
  { id: "pricing", label: "Pricing" },
  { id: "settings", label: "Settings" },
  { id: "docs", label: "API Docs" },
];

/**
 * Synthesizer responsive audio studio shell with skip-to-content link,
 * collapsible mobile rail, live sample rate badge, theme switcher, and Cmd+K trigger.
 */
export function VoiceStudioShell({
  brandName = "Synthesizer",
  version = "2.2.0",
  activeNav,
  onSelectNav,
  onOpenPalette,
  theme = "dark",
  onToggleTheme,
  sampleRateLabel = "48.0 kHz",
  children,
}: VoiceStudioShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const iconFor = (id: StudioNavId) => {
    switch (id) {
      case "home":
        return Waveform;
      case "voice-lab":
        return SlidersHorizontal;
      case "generations":
        return ListChecks;
      case "pricing":
        return Microphone;
      case "settings":
        return GearSix;
      case "docs":
        return BookOpen;
    }
  };

  return (
    <div
      className="sy-root min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:font-semibold"
        style={{
          backgroundColor: "var(--primary)",
          color: "var(--primary-foreground)",
        }}
      >
        Skip to content
      </a>

      <header
        className="sticky top-0 z-30 border-b"
        style={{
          backgroundColor: "var(--background)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border md:hidden"
              style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
              aria-label={mobileMenuOpen ? "Close studio menu" : "Open studio menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? (
                <X size={16} weight="bold" aria-hidden="true" />
              ) : (
                <SidebarSimple size={16} weight="bold" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onSelectNav("home")}
              className="inline-flex items-center gap-2.5 text-left"
            >
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-full"
                style={{
                  backgroundColor: "var(--primary)",
                  color: "var(--primary-foreground)",
                }}
              >
                <Waveform size={16} weight="bold" aria-hidden="true" />
              </span>
              <span className="sy-display text-xl tracking-tight">{brandName}</span>
            </button>

            <span
              className="sy-mono hidden sm:inline-flex items-center rounded-full border px-2 py-0.5 text-[11px]"
              style={{
                borderColor: "var(--border)",
                color: "var(--muted-foreground)",
              }}
            >
              v{version}
            </span>
          </div>

          <nav aria-label="Studio navigation" className="hidden md:flex items-center gap-1 overflow-x-auto">
            {DEFAULT_NAV.map((item) => {
              const isActive = item.id === activeNav;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors"
                  style={{
                    backgroundColor: isActive ? "var(--sy-surface-active)" : "transparent",
                    color: isActive ? "var(--foreground)" : "var(--muted-foreground)",
                  }}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className="sy-mono rounded-full px-1.5 py-0.2 text-[10px]"
                      style={{
                        backgroundColor: "var(--sy-sky-wash)",
                        color: "var(--highlight)",
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className="sy-mono hidden lg:inline-flex items-center rounded-full border px-2.5 py-1 text-[11px]"
              style={{
                backgroundColor: "var(--sy-sky-wash)",
                borderColor: "var(--sy-sky-border)",
                color: "var(--highlight)",
              }}
            >
              {sampleRateLabel}
            </span>

            {onOpenPalette && (
              <button
                type="button"
                onClick={onOpenPalette}
                className="inline-flex h-9 items-center gap-2 rounded-full border px-3 text-xs font-medium"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                  color: "var(--muted-foreground)",
                }}
                aria-label="Open studio command palette"
              >
                <MagnifyingGlass size={14} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd
                  className="sy-mono hidden sm:inline rounded px-1.5 py-0.5 text-[10px]"
                  style={{
                    backgroundColor: "var(--sy-panel-inset)",
                    color: "var(--foreground)",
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
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                  color: "var(--foreground)",
                }}
                aria-label={theme === "dark" ? "Switch to light studio mode" : "Switch to dark obsidian mode"}
              >
                {theme === "dark" ? (
                  <Sun size={16} weight="bold" aria-hidden="true" />
                ) : (
                  <Moon size={16} weight="bold" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile studio navigation"
            className="border-t px-4 py-3 md:hidden"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="grid gap-1">
              {DEFAULT_NAV.map((item) => {
                const Icon = iconFor(item.id);
                const isActive = item.id === activeNav;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectNav(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center justify-between rounded-[var(--radius-sm)] px-3 py-2 text-sm font-medium"
                    style={{
                      backgroundColor: isActive ? "var(--sy-surface-active)" : "transparent",
                      color: isActive ? "var(--foreground)" : "var(--muted-foreground)",
                    }}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon size={15} aria-hidden="true" />
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="sy-mono text-xs" style={{ color: "var(--highlight)" }}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>
    </div>
  );
}
