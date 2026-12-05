"use client";

import { useState, type ReactNode } from "react";
import {
  BookOpen,
  Cpu,
  GearSix,
  ListChecks,
  MagnifyingGlass,
  Moon,
  ShieldCheck,
  SidebarSimple,
  Sun,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";

export type AgentopsNavId = "home" | "supervisor" | "traces" | "pricing" | "settings" | "docs";

export interface TerminalNavItem {
  id: AgentopsNavId;
  label: string;
  badge?: string;
}

export interface TerminalAgentShellProps {
  brandName?: string;
  version?: string;
  activeNav: AgentopsNavId;
  onSelectNav: (id: AgentopsNavId) => void;
  onOpenPalette?: () => void;
  theme?: "dark" | "light";
  onToggleTheme?: () => void;
  verbosityLabel?: "Compact" | "Verbose";
  children: ReactNode;
}

const DEFAULT_NAV: readonly TerminalNavItem[] = [
  { id: "home", label: "Cockpit" },
  { id: "supervisor", label: "Supervisor" },
  { id: "traces", label: "Traces", badge: "5" },
  { id: "pricing", label: "Pricing" },
  { id: "settings", label: "Settings" },
  { id: "docs", label: "CLI Docs" },
];

/**
 * Agentops responsive terminal-native application shell with skip link,
 * collapsible mobile rail, active verbosity indicator, theme toggle, and Cmd+K trigger.
 */
export function TerminalAgentShell({
  brandName = "agentops",
  version = "2.2.0",
  activeNav,
  onSelectNav,
  onOpenPalette,
  theme = "dark",
  onToggleTheme,
  verbosityLabel = "Compact",
  children,
}: TerminalAgentShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const iconFor = (id: AgentopsNavId) => {
    switch (id) {
      case "home":
        return TerminalWindow;
      case "supervisor":
        return Cpu;
      case "traces":
        return ListChecks;
      case "pricing":
        return ShieldCheck;
      case "settings":
        return GearSix;
      case "docs":
        return BookOpen;
    }
  };

  return (
    <div
      className="ao-root min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[var(--radius)] focus:font-semibold"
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius)] border md:hidden"
              style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
              aria-label={mobileMenuOpen ? "Close CLI navigation" : "Open CLI navigation"}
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
                className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius)]"
                style={{
                  backgroundColor: "var(--primary)",
                  color: "var(--primary-foreground)",
                }}
              >
                <TerminalWindow size={16} weight="bold" aria-hidden="true" />
              </span>
              <span className="ao-display text-base">{brandName}</span>
            </button>

            <span
              className="ao-mono hidden sm:inline-flex items-center rounded-[var(--radius)] border px-2 py-0.5 text-[11px]"
              style={{
                borderColor: "var(--border)",
                color: "var(--muted-foreground)",
              }}
            >
              v{version}
            </span>
          </div>

          <nav aria-label="Agentops navigation" className="hidden md:flex items-center gap-1 overflow-x-auto">
            {DEFAULT_NAV.map((item) => {
              const isActive = item.id === activeNav;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className="ao-mono inline-flex items-center gap-1.5 rounded-[var(--radius)] px-3 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: isActive ? "var(--ao-surface-active)" : "transparent",
                    color: isActive ? "var(--highlight)" : "var(--muted-foreground)",
                  }}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className="rounded-full px-1.5 py-0.2 text-[10px]"
                      style={{
                        backgroundColor: "var(--ao-emerald-wash)",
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
              className="ao-mono hidden lg:inline-flex items-center rounded-[var(--radius)] border px-2.5 py-1 text-[11px]"
              style={{
                backgroundColor: "var(--ao-emerald-wash)",
                borderColor: "var(--ao-emerald-border)",
                color: "var(--highlight)",
              }}
            >
              logs:{verbosityLabel.toLowerCase()}
            </span>

            {onOpenPalette && (
              <button
                type="button"
                onClick={onOpenPalette}
                className="ao-mono inline-flex h-9 items-center gap-2 rounded-[var(--radius)] border px-3 text-xs font-medium"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                  color: "var(--muted-foreground)",
                }}
                aria-label="Open CLI command palette"
              >
                <MagnifyingGlass size={14} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Cmd</span>
                <kbd
                  className="hidden sm:inline rounded-[var(--radius-xs)] px-1.5 py-0.5 text-[10px]"
                  style={{
                    backgroundColor: "var(--ao-panel-inset)",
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
                className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius)] border"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                  color: "var(--foreground)",
                }}
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to void-black dark mode"}
              >
                {theme === "dark" ? (
                  <Sun size={15} weight="bold" aria-hidden="true" />
                ) : (
                  <Moon size={15} weight="bold" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Agentops navigation"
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
                    className="ao-mono flex items-center justify-between rounded-[var(--radius)] px-3 py-2 text-xs font-medium"
                    style={{
                      backgroundColor: isActive ? "var(--ao-surface-active)" : "transparent",
                      color: isActive ? "var(--highlight)" : "var(--muted-foreground)",
                    }}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon size={14} aria-hidden="true" />
                      {item.label}
                    </span>
                    {item.badge && <span>{item.badge}</span>}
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
