"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Buildings,
  Command,
  List,
  Moon,
  Sun,
  X,
} from "@phosphor-icons/react";

export interface FrameNavItem {
  id: string;
  label: string;
  badge?: number;
}

export interface EnterpriseFrameShellProps {
  brandName?: string;
  entityLabel?: string;
  navItems: FrameNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onOpenPalette?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

/**
 * Erpgrid quiet application-frame shell pairing warm-neutral canvas,
 * pure white top bar, flat cobalt active tab bar, and Escape-managed mobile drawer.
 */
export function EnterpriseFrameShell({
  brandName = "Erpgrid Cloud",
  entityLabel = "FY2026 · P11 Close",
  navItems,
  activeNavId,
  onSelectNav,
  onOpenPalette,
  theme = "light",
  onToggleTheme,
  children,
  footer,
}: EnterpriseFrameShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <div
      data-theme={theme}
      className="ep-root min-h-screen flex flex-col"
      style={{
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 rounded-[var(--radius)] px-3.5 py-2 text-sm font-medium"
        style={{
          backgroundColor: "var(--ep-charcoal)",
          color: "var(--ep-charcoal-ink)",
        }}
      >
        Skip to content
      </a>

      <header
        className="sticky top-0 z-40 border-b"
        style={{
          backgroundColor: "var(--ep-chrome-bar)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius)]"
              style={{
                backgroundColor: "var(--ep-cobalt)",
                color: "var(--ep-cobalt-ink)",
              }}
              aria-hidden="true"
            >
              <Buildings size={16} weight="bold" />
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold tracking-tight">
                {brandName}
              </div>
              <div
                className="ep-mono truncate text-[11px]"
                style={{ color: "var(--muted-foreground)" }}
              >
                {entityLabel}
              </div>
            </div>
          </div>

          <nav
            aria-label="Application modules"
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
                  className="inline-flex items-center gap-2 border-b-2 px-3 py-2 text-[13px] font-medium transition-colors"
                  style={{
                    borderBottomColor: active ? "var(--primary)" : "transparent",
                    color: active ? "var(--foreground)" : "var(--muted-foreground)",
                  }}
                >
                  <span>{item.label}</span>
                  {typeof item.badge === "number" && item.badge > 0 && (
                    <span
                      className="ep-mono rounded-[var(--radius-xs)] px-1.5 py-0.5 text-[10px] font-semibold"
                      style={{
                        backgroundColor: "var(--ep-crimson-wash)",
                        color: "var(--destructive)",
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
            {onOpenPalette && (
              <button
                type="button"
                onClick={onOpenPalette}
                className="inline-flex items-center gap-2 rounded-[var(--radius)] border px-2.5 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor: "var(--background)",
                  borderColor: "var(--border-strong)",
                  color: "var(--foreground)",
                }}
              >
                <Command size={14} aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd
                  className="ep-mono text-[10px]"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  ⌘K
                </kbd>
              </button>
            )}

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "light" ? "Switch to dark charcoal mode" : "Switch to warm light mode"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius)] border"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border-strong)",
                  color: "var(--foreground)",
                }}
              >
                {theme === "light" ? (
                  <Moon size={15} aria-hidden="true" />
                ) : (
                  <Sun size={15} aria-hidden="true" />
                )}
              </button>
            )}

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Toggle module navigation"
              className="inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-[var(--radius)] border"
              style={{
                borderColor: "var(--border-strong)",
                color: "var(--foreground)",
              }}
            >
              {menuOpen ? (
                <X size={16} weight="bold" aria-hidden="true" />
              ) : (
                <List size={16} weight="bold" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            role="dialog"
            aria-label="Mobile module menu"
            className="ep-drawer-open lg:hidden border-t px-5 py-3"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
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
                      setMenuOpen(false);
                    }}
                    aria-current={active ? "page" : undefined}
                    className="flex items-center justify-between rounded-[var(--radius)] px-3 py-2 text-left text-sm font-medium"
                    style={{
                      backgroundColor: active ? "var(--ep-cobalt-wash)" : "transparent",
                      color: active ? "var(--primary)" : "var(--foreground)",
                    }}
                  >
                    <span>{item.label}</span>
                    {typeof item.badge === "number" && item.badge > 0 && (
                      <span className="ep-mono text-xs">{item.badge}</span>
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
            backgroundColor: "var(--app-bg)",
            borderColor: "var(--border)",
            color: "var(--muted-foreground)",
          }}
        >
          {footer}
        </footer>
      )}
    </div>
  );
}
