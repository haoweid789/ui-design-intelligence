"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Briefcase,
  Command,
  List,
  Moon,
  Sun,
  X,
} from "@phosphor-icons/react";

export interface BriefingNavItem {
  id: string;
  label: string;
  count?: number;
}

export interface ExecutiveBriefingShellProps {
  brandName?: string;
  editionLabel?: string;
  navItems: BriefingNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onOpenPalette?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Advisory institutional charcoal-chrome application shell with 0px geometry,
 * accessible skip link, Escape-managed mobile drawer, and Light/Dark toggle.
 */
export function ExecutiveBriefingShell({
  brandName = "Advisory Partners",
  editionLabel = "Q4 2026 Briefing",
  navItems,
  activeNavId,
  onSelectNav,
  onOpenPalette,
  theme = "light",
  onToggleTheme,
  children,
  footer,
}: ExecutiveBriefingShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileMenuOpen(false);
        triggerRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div
      data-theme={theme}
      className="av-root min-h-screen flex flex-col"
      style={{
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 rounded-none px-4 py-2 text-sm font-medium"
        style={{
          backgroundColor: "var(--primary)",
          color: "var(--primary-foreground)",
        }}
      >
        Skip to content
      </a>

      <header
        className="sticky top-0 z-40 border-b"
        style={{
          backgroundColor: "var(--av-charcoal)",
          color: "var(--av-charcoal-ink)",
          borderColor: "var(--av-code-border)",
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-none border"
              style={{
                borderColor: "var(--primary)",
                backgroundColor: "var(--av-teal-wash)",
                color: "var(--av-charcoal-ink)",
              }}
              aria-hidden="true"
            >
              <Briefcase size={16} weight="regular" />
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold tracking-tight">
                {brandName}
              </div>
              <div
                className="av-mono truncate text-[11px] uppercase tracking-wider"
                style={{ opacity: 0.72 }}
              >
                {editionLabel}
              </div>
            </div>
          </div>

          <nav
            aria-label="Primary sections"
            className="hidden lg:flex items-center gap-1 overflow-x-auto"
          >
            {navItems.map((item) => {
              const active = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav(item.id)}
                  aria-current={active ? "page" : undefined}
                  className="inline-flex items-center gap-2 rounded-none border-b-2 px-3 py-2 text-xs font-medium uppercase tracking-wider transition-colors"
                  style={{
                    borderBottomColor: active ? "var(--primary)" : "transparent",
                    color: "var(--av-charcoal-ink)",
                    opacity: active ? 1 : 0.78,
                  }}
                >
                  <span>{item.label}</span>
                  {typeof item.count === "number" && (
                    <span
                      className="av-mono px-1.5 py-0.5 text-[10px]"
                      style={{
                        backgroundColor: "var(--av-charcoal-soft)",
                        color: "var(--av-charcoal-ink)",
                      }}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenPalette && (
              <button
                type="button"
                onClick={onOpenPalette}
                className="inline-flex items-center gap-2 rounded-none border px-2.5 py-1.5 text-xs font-medium"
                style={{
                  borderColor: "var(--av-code-border)",
                  backgroundColor: "var(--av-charcoal-soft)",
                  color: "var(--av-charcoal-ink)",
                }}
              >
                <Command size={14} weight="regular" aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="av-mono text-[10px] opacity-80">⌘K</kbd>
              </button>
            )}

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "light" ? "Switch to dark charcoal mode" : "Switch to editorial light mode"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-none border"
                style={{
                  borderColor: "var(--av-code-border)",
                  backgroundColor: "transparent",
                  color: "var(--av-charcoal-ink)",
                }}
              >
                {theme === "light" ? (
                  <Moon size={15} weight="regular" aria-hidden="true" />
                ) : (
                  <Sun size={15} weight="regular" aria-hidden="true" />
                )}
              </button>
            )}

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-none border"
              style={{
                borderColor: "var(--av-code-border)",
                color: "var(--av-charcoal-ink)",
              }}
            >
              {mobileMenuOpen ? (
                <X size={16} weight="bold" aria-hidden="true" />
              ) : (
                <List size={16} weight="bold" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            role="dialog"
            aria-label="Mobile navigation"
            className="av-drawer-enter lg:hidden border-t px-5 py-3"
            style={{
              borderColor: "var(--av-code-border)",
              backgroundColor: "var(--av-charcoal)",
            }}
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = item.id === activeNavId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectNav(item.id);
                      setMobileMenuOpen(false);
                    }}
                    aria-current={active ? "page" : undefined}
                    className="flex items-center justify-between rounded-none border-l-2 px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wider"
                    style={{
                      borderLeftColor: active ? "var(--primary)" : "transparent",
                      backgroundColor: active ? "var(--av-charcoal-soft)" : "transparent",
                      color: "var(--av-charcoal-ink)",
                    }}
                  >
                    <span>{item.label}</span>
                    {typeof item.count === "number" && (
                      <span className="av-mono text-[11px] opacity-80">{item.count}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {footer && (
        <footer
          className="border-t"
          style={{
            backgroundColor: "var(--av-charcoal)",
            color: "var(--av-charcoal-ink)",
            borderColor: "var(--av-code-border)",
          }}
        >
          {footer}
        </footer>
      )}
    </div>
  );
}
