"use client";

import { useState, type ReactNode } from "react";
import {
  FloppyDisk,
  GameController,
  List,
  MagnifyingGlass,
  X,
} from "@phosphor-icons/react";

export interface PortalNavItem {
  id: string;
  label: string;
}

export interface ChromePortalShellProps {
  brandName?: string;
  systemBadge?: string;
  navItems: readonly PortalNavItem[];
  activeNavId: string;
  onSelectNav?: (id: string) => void;
  usedBlocks?: number;
  totalBlocks?: number;
  showHalftone?: boolean;
  amberLedGlow?: boolean;
  onOpenCommand?: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

export function ChromePortalShell({
  brandName = "CONSOLE01",
  systemBadge = "C01-X 64-BIT",
  navItems,
  activeNavId,
  onSelectNav,
  usedBlocks = 7,
  totalBlocks = 16,
  showHalftone = true,
  amberLedGlow = true,
  onOpenCommand,
  children,
  footer,
}: ChromePortalShellProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div
      className={`c1-root min-h-screen flex flex-col ${showHalftone ? "c1-halftone" : ""}`.trim()}
      style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 c1-btn-bevel c1-btn-primary px-3 py-1.5 text-xs"
      >
        Skip to content
      </a>

      <header
        className="sticky top-0 z-40 border-b"
        style={{
          backgroundColor: "var(--app-bg)",
          borderColor: "var(--border-strong, var(--border))",
          boxShadow: "inset 0 -1px 0 var(--c1-bevel-dark)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              className="md:hidden c1-btn-bevel w-9 h-9"
              style={{ backgroundColor: "var(--surface)", color: "var(--foreground)" }}
              aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen((prev) => !prev)}
            >
              {mobileNavOpen ? <X size={16} weight="bold" /> : <List size={16} weight="bold" />}
            </button>
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0 c1-led-pulse"
              style={{
                backgroundColor: "var(--c1-amber-led)",
                boxShadow: amberLedGlow ? "var(--c1-amber-glow)" : "none",
              }}
              aria-hidden="true"
            />
            <span className="c1-display text-2xl font-extrabold tracking-wider truncate">
              {brandName}
            </span>
            <span
              className="hidden sm:inline c1-mono text-[11px] font-bold px-2 py-0.5 rounded"
              style={{
                backgroundColor: "var(--c1-panel-inset)",
                color: "var(--highlight)",
                border: "1px solid var(--border)",
              }}
            >
              {systemBadge}
            </span>
          </div>

          <nav aria-label="Primary portal navigation" className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const active = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => onSelectNav?.(item.id)}
                  className="c1-btn-bevel px-3 py-1.5 text-xs uppercase"
                  style={{
                    backgroundColor: active ? "var(--primary)" : "var(--surface)",
                    color: active ? "var(--primary-foreground)" : "var(--foreground)",
                    border: "1px solid var(--border)",
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenCommand && (
              <button
                type="button"
                onClick={onOpenCommand}
                className="c1-btn-bevel h-9 px-3 text-xs"
                style={{
                  backgroundColor: "var(--surface)",
                  color: "var(--foreground)",
                  border: "1px solid var(--border)",
                }}
                aria-label="Open portal command palette"
              >
                <MagnifyingGlass size={14} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">Search</span>
                <kbd
                  className="hidden sm:inline c1-mono text-[10px] px-1.5 py-0.5 rounded"
                  style={{ backgroundColor: "var(--c1-panel-inset)", color: "var(--muted-foreground)" }}
                >
                  ⌘K
                </kbd>
              </button>
            )}
            <div
              className="c1-mono text-xs font-bold px-2.5 h-9 inline-flex items-center gap-1.5 rounded border"
              style={{
                backgroundColor: "var(--c1-panel-inset)",
                color: "var(--c1-amber-led)",
                borderColor: "var(--c1-amber-border)",
              }}
              aria-label={`Memory card usage ${usedBlocks} of ${totalBlocks} blocks`}
            >
              <FloppyDisk size={14} weight="bold" aria-hidden="true" />
              <span>
                {usedBlocks}/{totalBlocks} BLK
              </span>
            </div>
          </div>
        </div>

        {mobileNavOpen && (
          <nav
            aria-label="Mobile portal navigation"
            className="md:hidden border-t px-4 py-3 flex flex-wrap gap-2"
            style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
          >
            {navItems.map((item) => {
              const active = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => {
                    onSelectNav?.(item.id);
                    setMobileNavOpen(false);
                  }}
                  className="c1-btn-bevel px-3 py-1.5 text-xs uppercase"
                  style={{
                    backgroundColor: active ? "var(--primary)" : "var(--c1-panel-inset)",
                    color: active ? "var(--primary-foreground)" : "var(--foreground)",
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>

      {footer ?? (
        <footer
          className="border-t mt-12"
          style={{
            backgroundColor: "var(--app-bg)",
            borderColor: "var(--border)",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 py-6 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="inline-flex items-center gap-2 font-bold uppercase tracking-wider">
              <GameController size={16} weight="bold" style={{ color: "var(--c1-amber-led)" }} aria-hidden="true" />
              <span>Console01 Interactive</span>
            </span>
            <span className="c1-mono" style={{ color: "var(--muted-foreground)" }}>
              Y2K Chrome Faceplate · console01.example.com
            </span>
          </div>
        </footer>
      )}
    </div>
  );
}
