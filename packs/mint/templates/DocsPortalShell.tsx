"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  BookOpen,
  CaretDown,
  Code,
  Command,
  MagnifyingGlass,
  Moon,
  SlidersHorizontal,
  Sun,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type MintBadgeTone } from "./StatusBadge";

export interface DocsNavItem {
  id: string;
  label: string;
  method?: Extract<MintBadgeTone, "get" | "post" | "put" | "patch" | "delete">;
}

export interface DocsNavGroup {
  title: string;
  items: DocsNavItem[];
}

export interface DocsTocHeading {
  id: string;
  label: string;
  depth?: 2 | 3;
}

export interface DocsPortalShellProps {
  brandName?: string;
  versionLabel?: string;
  versions?: string[];
  navGroups: DocsNavGroup[];
  activeDocId: string;
  onSelectDoc: (id: string) => void;
  tocHeadings?: DocsTocHeading[];
  activeTocId?: string;
  onSelectToc?: (id: string) => void;
  onOpenCommandPalette?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  rightRailExtra?: ReactNode;
  children: ReactNode;
}

/**
 * Reading-optimized 3-column Mint Developer Docs portal shell featuring:
 * - Universal skip link to #main-content
 * - Sticky drafting topbar with version selector, Cmd/Ctrl+K search trigger, and theme toggle
 * - Horizontally collapsible left sidebar navigation (defaults closed on mobile) with emerald active rail
 * - 68ch centered prose main canvas on pure white / deep pine-slate drafting sheet
 * - Sticky right rail for On-This-Page TOC and interactive Try-It API playground slot
 */
export function DocsPortalShell({
  brandName = "Northstar Docs",
  versionLabel = "v2.4",
  versions = ["v2.4", "v2.3", "v1.9 LTS"],
  navGroups,
  activeDocId,
  onSelectDoc,
  tocHeadings = [],
  activeTocId,
  onSelectToc,
  onOpenCommandPalette,
  theme = "light",
  onToggleTheme,
  rightRailExtra,
  children,
}: DocsPortalShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [selectedVersion, setSelectedVersion] = useState(versionLabel);
  const [versionMenuOpen, setVersionMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenCommandPalette?.();
      } else if (e.key === "Escape") {
        if (versionMenuOpen) {
          setVersionMenuOpen(false);
        } else if (mobileNavOpen) {
          setMobileNavOpen(false);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpenCommandPalette, versionMenuOpen, mobileNavOpen]);

  const renderNavList = (closeMobileOnPick: boolean) => (
    <nav aria-label="Documentation navigation" className="space-y-5 px-3 py-4">
      {navGroups.map((group) => (
        <div key={group.title}>
          <div className="mb-1.5 px-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
            {group.title}
          </div>
          <ul className="space-y-0.5">
            {group.items.map((item) => {
              const active = item.id === activeDocId;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    data-active={active ? "true" : "false"}
                    aria-current={active ? "page" : undefined}
                    onClick={() => {
                      onSelectDoc(item.id);
                      if (closeMobileOnPick) setMobileNavOpen(false);
                    }}
                    className="mt-rail-item flex w-full items-center justify-between gap-2 px-3 py-1.5 text-left text-[13px] text-[var(--muted-foreground)]"
                  >
                    {active && <span className="mt-rail-indicator" aria-hidden="true" />}
                    <span className="truncate">{item.label}</span>
                    {item.method && (
                      <StatusBadge
                        tone={item.method}
                        label={item.method.toUpperCase()}
                        compact
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <div
      data-theme={theme}
      className="mt-root min-h-screen bg-[var(--background)] text-[var(--foreground)]"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-[var(--radius-btn)] focus:bg-[var(--primary)] focus:px-3.5 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 h-14 border-b border-[var(--border)] bg-[var(--mt-topbar-bg)] backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Toggle mobile navigation"
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen((open) => !open)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:bg-[var(--mt-surface-hover)] hover:text-[var(--foreground)] lg:hidden"
            >
              {mobileNavOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              aria-label={sidebarOpen ? "Collapse documentation sidebar" : "Expand documentation sidebar"}
              aria-expanded={sidebarOpen}
              onClick={() => setSidebarOpen((open) => !open)}
              className="hidden h-8 w-8 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:bg-[var(--mt-surface-hover)] hover:text-[var(--foreground)] lg:inline-flex"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-btn)] bg-[var(--accent-wash)] text-[var(--mt-emerald-deep)] border border-[var(--success-border)]">
                <BookOpen className="h-4 w-4" weight="bold" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold tracking-tight text-[var(--foreground)]">
                {brandName}
              </span>
            </div>

            <div className="relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={versionMenuOpen}
                onClick={() => setVersionMenuOpen((open) => !open)}
                className="mt-mono inline-flex items-center gap-1 rounded-[var(--radius-pill)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--muted-foreground)] hover:border-[var(--mt-border-strong)] hover:text-[var(--foreground)]"
              >
                <span>{selectedVersion}</span>
                <CaretDown className="h-3 w-3" aria-hidden="true" />
              </button>
              {versionMenuOpen && (
                <div
                  role="listbox"
                  aria-label="API documentation version"
                  className="absolute left-0 top-8 z-40 w-32 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--popover)] p-1 shadow-[var(--mt-shadow-elevated)]"
                >
                  {versions.map((ver) => (
                    <button
                      key={ver}
                      type="button"
                      role="option"
                      aria-selected={ver === selectedVersion}
                      onClick={() => {
                        setSelectedVersion(ver);
                        setVersionMenuOpen(false);
                      }}
                      className={`mt-mono flex w-full items-center justify-between rounded-[var(--radius-btn)] px-2.5 py-1.5 text-left text-[11px] ${
                        ver === selectedVersion
                          ? "bg-[var(--mt-surface-active)] font-semibold text-[var(--mt-emerald-deep)]"
                          : "text-[var(--foreground)] hover:bg-[var(--mt-surface-hover)]"
                      }`}
                    >
                      <span>{ver}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Search documentation and endpoints"
              className="flex h-8 w-44 items-center justify-between gap-2 rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs text-[var(--muted-foreground)] hover:border-[var(--mt-border-strong)] hover:text-[var(--foreground)] sm:w-64"
            >
              <span className="inline-flex items-center gap-1.5 truncate">
                <MagnifyingGlass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">Search docs or API...</span>
              </span>
              <kbd className="mt-mono hidden items-center gap-0.5 rounded border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)] sm:inline-flex">
                <Command className="h-2.5 w-2.5" aria-hidden="true" />K
              </kbd>
            </button>

            <div className="hidden items-center gap-1 md:flex">
              <span className="inline-flex items-center gap-1 rounded-[var(--radius-btn)] px-2 py-1 text-xs font-medium text-[var(--muted-foreground)]">
                <Code className="h-3.5 w-3.5 text-[var(--mt-emerald-deep)]" aria-hidden="true" />
                SDKs
              </span>
              <span className="inline-flex items-center gap-1 rounded-[var(--radius-btn)] px-2 py-1 text-xs font-medium text-[var(--muted-foreground)]">
                <TerminalWindow className="h-3.5 w-3.5 text-[var(--mt-sky-deep)]" aria-hidden="true" />
                REST
              </span>
            </div>

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Switch to light drafting sheet" : "Switch to dark pine-slate mode"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:bg-[var(--mt-surface-hover)] hover:text-[var(--foreground)]"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      {mobileNavOpen && (
        <div
          className="fixed inset-0 top-14 z-40 bg-[var(--backdrop)] lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        >
          <aside
            aria-label="Mobile documentation navigation"
            className="h-full w-72 max-w-[85vw] overflow-y-auto border-r border-[var(--border)] bg-[var(--surface)] shadow-[var(--mt-shadow-dialog)]"
            onClick={(e) => e.stopPropagation()}
          >
            {renderNavList(true)}
          </aside>
        </div>
      )}

      <div className="mx-auto flex max-w-[1440px]">
        {sidebarOpen && (
          <aside
            aria-label="Sidebar documentation navigation"
            className="hidden w-64 shrink-0 border-r border-[var(--border)] bg-[var(--surface)] lg:block"
          >
            <div className="sticky top-14 max-h-[calc(100vh-3.5rem)] overflow-y-auto">
              {renderNavList(false)}
            </div>
          </aside>
        )}

        <main
          id="main-content"
          className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-12"
        >
          <div className="mx-auto max-w-[74ch]">{children}</div>
        </main>

        {(tocHeadings.length > 0 || rightRailExtra) && (
          <aside
            aria-label="On this page and interactive playground"
            className="hidden w-72 shrink-0 border-l border-[var(--border)] bg-[var(--background)] px-5 py-8 xl:block xl:w-80"
          >
            <div className="sticky top-20 space-y-6">
              {tocHeadings.length > 0 && (
                <div>
                  <div className="mb-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
                    On this page
                  </div>
                  <ul className="space-y-1 border-l border-[var(--border)] pl-3">
                    {tocHeadings.map((heading) => {
                      const active = heading.id === activeTocId;
                      return (
                        <li key={heading.id}>
                          <button
                            type="button"
                            onClick={() => onSelectToc?.(heading.id)}
                            className={`block w-full py-1 text-left text-xs transition-colors ${
                              heading.depth === 3 ? "pl-3" : ""
                            } ${
                              active
                                ? "mt-toc-active font-semibold text-[var(--mt-emerald-deep)]"
                                : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                            }`}
                          >
                            {heading.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {rightRailExtra && <div>{rightRailExtra}</div>}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
