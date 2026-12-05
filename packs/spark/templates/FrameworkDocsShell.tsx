"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BookOpen,
  Code,
  Cpu,
  GearSix,
  Lightning,
  List,
  MagnifyingGlass,
  Moon,
  Package,
  SidebarSimple,
  Sun,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface DocsNavItem {
  id: string;
  label: string;
  group: string;
  badge?: string;
}

export interface DocsOutlineItem {
  id: string;
  label: string;
}

export interface FrameworkDocsShellProps {
  brandName?: string;
  version?: string;
  targetLabel?: string;
  navItems?: DocsNavItem[];
  activeNavId?: string;
  onSelectNav?: (id: string) => void;
  outlineItems?: DocsOutlineItem[];
  activeOutlineId?: string;
  theme?: "dark" | "light";
  onToggleTheme?: () => void;
  onOpenCommandPalette?: () => void;
  children: ReactNode;
}

const DEFAULT_NAV_ITEMS: DocsNavItem[] = [
  { id: "getting-started", label: "Getting Started", group: "Guide" },
  { id: "hmr-architecture", label: "HMR Architecture", group: "Guide", badge: "14 ms" },
  { id: "module-graph", label: "Module Graph", group: "Guide" },
  { id: "config-reference", label: "spark.config.ts", group: "Reference" },
  { id: "plugin-api", label: "Plugin Hooks", group: "Reference" },
  { id: "compiler-settings", label: "Compiler Settings", group: "Workspace" },
];

const DEFAULT_OUTLINE: DocsOutlineItem[] = [
  { id: "overview", label: "Overview" },
  { id: "install", label: "Quick Install" },
  { id: "hmr-pipeline", label: "HMR Pipeline" },
  { id: "configuration", label: "Configuration" },
];

function navIconFor(id: string) {
  if (id.includes("hmr")) return Lightning;
  if (id.includes("module")) return Package;
  if (id.includes("config")) return Code;
  if (id.includes("plugin")) return Cpu;
  if (id.includes("setting")) return GearSix;
  if (id.includes("cli")) return TerminalWindow;
  return BookOpen;
}

export function FrameworkDocsShell({
  brandName = "Spark",
  version = "v4.2",
  targetLabel = "ES2024 · ESM",
  navItems = DEFAULT_NAV_ITEMS,
  activeNavId = "getting-started",
  onSelectNav,
  outlineItems = DEFAULT_OUTLINE,
  activeOutlineId = "overview",
  theme = "dark",
  onToggleTheme,
  onOpenCommandPalette,
  children,
}: FrameworkDocsShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileDrawerOpen(false);
        mobileToggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileDrawerOpen]);

  const groups = Array.from(new Set(navItems.map((item) => item.group)));

  const renderSidebarNav = (onAfterSelect?: () => void) => (
    <nav aria-label="Documentation navigation" className="space-y-5 px-3 py-4">
      {groups.map((group) => (
        <div key={group} className="space-y-1">
          <div className="sp-eyebrow px-2.5 pb-1 text-[11px]">{group}</div>
          {navItems
            .filter((item) => item.group === group)
            .map((item) => {
              const Icon = navIconFor(item.id);
              const isActive = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    onSelectNav?.(item.id);
                    onAfterSelect?.();
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-[var(--radius-sm)] px-2.5 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[var(--sp-violet-wash)] font-medium text-[var(--foreground)] border border-[var(--sp-violet-border)]"
                      : "border border-transparent text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isActive ? "text-[var(--sp-violet-text)]" : "text-[var(--muted-foreground)]"
                      }`}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge ? (
                    <span className="sp-mono shrink-0 rounded-[var(--radius-xs)] bg-[var(--sp-mint-wash)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--sp-mint-text)]">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
        </div>
      ))}
    </nav>
  );

  return (
    <div className="sp-root min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[var(--radius-sm)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--sp-topbar-bg)] px-4 lg:px-6 backdrop-blur-sm">
        <div className="flex items-center gap-2.5">
          <button
            ref={mobileToggleRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileDrawerOpen}
            onClick={() => setMobileDrawerOpen(true)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--secondary)] lg:hidden cursor-pointer"
          >
            <List className="h-4 w-4" weight="regular" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={sidebarOpen ? "Collapse documentation sidebar" : "Expand documentation sidebar"}
            aria-expanded={sidebarOpen}
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="hidden h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)] lg:inline-flex cursor-pointer"
          >
            <SidebarSimple className="h-4 w-4" weight="regular" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--primary)] text-[var(--primary-foreground)]">
              <Lightning className="h-4 w-4" weight="bold" aria-hidden="true" />
            </span>
            <span className="sp-display text-[15px] font-semibold text-[var(--foreground)]">
              {brandName}
            </span>
            <StatusBadge tone="mint" size="sm">
              {version}
            </StatusBadge>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="sp-mono hidden rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] text-[var(--muted-foreground)] md:inline-flex">
            {targetLabel}
          </span>

          {onOpenCommandPalette ? (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Search documentation and commands"
              className="inline-flex h-9 items-center gap-2 rounded-[var(--radius)] border border-[var(--input)] bg-[var(--surface)] px-3 text-xs text-[var(--muted-foreground)] transition-colors hover:border-[var(--sp-violet-border)] hover:text-[var(--foreground)] cursor-pointer"
            >
              <MagnifyingGlass className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
              <span className="hidden sm:inline">Search docs</span>
              <kbd className="sp-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--muted)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
                ⌘K
              </kbd>
            </button>
          ) : null}

          {onToggleTheme ? (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Switch to editorial paper light mode" : "Switch to dark ruled mode"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] transition-colors hover:bg-[var(--secondary)] hover:text-[var(--foreground)] cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" weight="regular" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" weight="regular" aria-hidden="true" />
              )}
            </button>
          ) : null}
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        <aside
          aria-label="Sidebar"
          className={`hidden shrink-0 border-r border-[var(--border)] bg-[var(--app-bg)] transition-[width,opacity] duration-200 lg:block ${
            sidebarOpen ? "w-[264px] opacity-100" : "w-0 overflow-hidden border-r-0 opacity-0"
          }`}
        >
          <div className="sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto">
            {renderSidebarNav()}
          </div>
        </aside>

        <main
          id="main-content"
          className="min-w-0 flex-1 overflow-y-auto px-5 py-8 sm:px-8 lg:px-12"
        >
          <div className="mx-auto max-w-[920px]">{children}</div>
        </main>

        {outlineItems.length > 0 ? (
          <aside
            aria-label="On this page"
            className="hidden w-[216px] shrink-0 border-l border-[var(--border)] px-5 py-8 xl:block"
          >
            <div className="sticky top-24 space-y-3">
              <div className="sp-eyebrow text-[11px]">On this page</div>
              <ul className="space-y-1.5 border-l border-[var(--border)] pl-3">
                {outlineItems.map((entry) => {
                  const active = entry.id === activeOutlineId;
                  return (
                    <li key={entry.id}>
                      <a
                        href={`#${entry.id}`}
                        className={`block py-1 text-[13px] transition-colors ${
                          active
                            ? "font-medium text-[var(--sp-violet-text)]"
                            : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                        }`}
                      >
                        {entry.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        ) : null}
      </div>

      {mobileDrawerOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Documentation navigation"
          className="fixed inset-0 z-40 flex bg-[var(--backdrop)] backdrop-blur-xs lg:hidden"
          onClick={() => {
            setMobileDrawerOpen(false);
            mobileToggleRef.current?.focus();
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-[280px] max-w-[85vw] flex-col border-r border-[var(--border)] bg-[var(--surface)] shadow-[var(--sp-shadow-overlay)]"
          >
            <div className="flex h-16 items-center justify-between border-b border-[var(--border)] px-4">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-[var(--radius-xs)] bg-[var(--primary)] text-[var(--primary-foreground)]">
                  <Lightning className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
                </span>
                <span className="sp-display text-sm font-semibold text-[var(--foreground)]">
                  {brandName} {version}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setMobileDrawerOpen(false);
                  mobileToggleRef.current?.focus();
                }}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--secondary)] text-[var(--foreground)] cursor-pointer"
              >
                <X className="h-4 w-4" weight="regular" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              {renderSidebarNav(() => setMobileDrawerOpen(false))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
