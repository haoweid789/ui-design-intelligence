"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowsClockwise,
  ChartLineUp,
  Database,
  GearSix,
  Key,
  Lightning,
  List,
  MagnifyingGlass,
  SlidersHorizontal,
  Sparkle,
  Stack,
  Tag,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type SearchStatus } from "./StatusBadge";

export interface SearchNavItem {
  id: string;
  label: string;
  badge?: string;
}

export interface SearchPlatformShellProps {
  workspaceName?: string;
  activeIndex?: string;
  availableIndices?: string[];
  regionLabel?: string;
  clusterStatus?: SearchStatus;
  edgeLatencyMs?: number;
  navItems?: SearchNavItem[];
  activeNav?: string;
  onSelectNav?: (id: string) => void;
  onIndexChange?: (indexName: string) => void;
  onOpenCommand?: () => void;
  onReindex?: () => void;
  inspector?: ReactNode;
  children: ReactNode;
}

const DEFAULT_INDICES = [
  "northstar_catalog_prod",
  "kestrel_docs_v4",
  "vesper_help_center",
];

const DEFAULT_NAV: SearchNavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "playground", label: "Instant Search", badge: "LIVE" },
  { id: "ranking", label: "Relevance & Ranking" },
  { id: "synonyms", label: "Synonyms & Rules", badge: "42" },
  { id: "analytics", label: "Search Analytics" },
  { id: "keys", label: "API Keys" },
  { id: "settings", label: "Settings" },
];

/**
 * Searchly midnight-navy search platform shell.
 * Features a mandatory skip link, sticky top header with index switcher, search-pill
 * Cmd+K trigger, single electric-blue primary CTA, collapsible left navigation rail,
 * mobile dialog drawer with Escape focus restoration, and independently scrollable panes.
 */
export function SearchPlatformShell({
  workspaceName = "Searchly Cloud",
  activeIndex = DEFAULT_INDICES[0],
  availableIndices = DEFAULT_INDICES,
  regionLabel = "us-east-edge",
  clusterStatus = "live",
  edgeLatencyMs = 4.2,
  navItems = DEFAULT_NAV,
  activeNav = "playground",
  onSelectNav,
  onIndexChange,
  onOpenCommand,
  onReindex,
  inspector,
  children,
}: SearchPlatformShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const iconFor = (id: string) => {
    if (id === "playground") return Sparkle;
    if (id === "ranking") return SlidersHorizontal;
    if (id === "synonyms") return Tag;
    if (id === "analytics") return ChartLineUp;
    if (id === "keys") return Key;
    if (id === "settings") return GearSix;
    return Stack;
  };

  return (
    <div className="sr-root flex min-h-[680px] flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2.5 focus:left-2.5 focus:z-50 focus:rounded-[var(--radius)] focus:bg-[var(--primary)] focus:px-3.5 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--background)] px-4 lg:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Searchly workspace navigation"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:border-[var(--accent)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" weight="bold" aria-hidden="true" />
            ) : (
              <List className="h-4 w-4" weight="bold" aria-hidden="true" />
            )}
          </button>

          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius)] bg-[var(--primary)] text-[var(--primary-foreground)]">
            <Lightning className="h-4 w-4" weight="fill" aria-hidden="true" />
          </span>

          <span
            className="truncate text-[15px] font-bold tracking-[-0.02em] text-[var(--foreground)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {workspaceName}
          </span>

          <span className="hidden text-[var(--sr-faint)] sm:inline" aria-hidden="true">
            /
          </span>

          <label className="hidden items-center gap-1.5 sm:inline-flex">
            <span className="sr-only">Active search index</span>
            <Database className="h-3.5 w-3.5 text-[var(--highlight)]" weight="regular" aria-hidden="true" />
            <select
              value={activeIndex}
              onChange={(e) => onIndexChange?.(e.target.value)}
              className="sr-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-[12px] text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
            >
              {availableIndices.map((idx) => (
                <option key={idx} value={idx}>
                  {idx}
                </option>
              ))}
            </select>
          </label>

          <div className="hidden xl:inline-flex">
            <StatusBadge status={clusterStatus} latencyMs={edgeLatencyMs} compact />
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open Searchly command palette"
            className="sr-search-pill inline-flex h-9 items-center gap-2 px-3.5 text-[12px] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          >
            <MagnifyingGlass className="h-3.5 w-3.5 text-[var(--highlight)]" weight="bold" aria-hidden="true" />
            <span className="hidden md:inline">Search or Ask AI</span>
            <kbd className="sr-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] text-[var(--foreground)]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onReindex}
            className="sr-btn-primary h-9 px-3.5 text-[12px]"
          >
            <ArrowsClockwise className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
            <span>Reindex Snapshot</span>
          </button>
        </div>
      </header>

      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {mobileOpen && (
          <div
            className="fixed inset-0 z-30 lg:hidden"
            style={{ backgroundColor: "var(--backdrop)" }}
            onClick={() => {
              setMobileOpen(false);
              toggleBtnRef.current?.focus();
            }}
            aria-hidden="true"
          />
        )}

        <aside
          role={mobileOpen ? "dialog" : undefined}
          aria-modal={mobileOpen ? "true" : undefined}
          aria-label="Searchly navigation sidebar"
          className={`${
            mobileOpen ? "fixed inset-y-0 left-0 z-40 flex" : "hidden lg:flex"
          } w-[244px] shrink-0 flex-col border-r border-[var(--border)] bg-[var(--app-bg)] p-3.5`}
        >
          <div className="mb-3 flex items-center justify-between lg:hidden">
            <span
              className="text-[14px] font-bold tracking-[-0.02em] text-[var(--foreground)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {workspaceName}
            </span>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                toggleBtnRef.current?.focus();
              }}
              aria-label="Close navigation sidebar"
              className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--muted-foreground)]"
            >
              <X className="h-4 w-4" weight="bold" aria-hidden="true" />
            </button>
          </div>

          <div className="mb-3 sm:hidden">
            <label className="block sr-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
              Active Index
              <select
                value={activeIndex}
                onChange={(e) => onIndexChange?.(e.target.value)}
                className="mt-1 w-full rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5 text-[12px] text-[var(--foreground)]"
              >
                {availableIndices.map((idx) => (
                  <option key={idx} value={idx}>
                    {idx}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mb-2 px-2 sr-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--muted-foreground)]">
            Search Cluster
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto" aria-label="Search platform sections">
            {navItems.map((item) => {
              const Icon = iconFor(item.id);
              const active = item.id === activeNav;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => {
                    onSelectNav?.(item.id);
                    setMobileOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-[var(--radius-sm)] border px-2.5 py-2 text-[13px] transition-colors ${
                    active
                      ? "border-[var(--sr-blue-border)] bg-[var(--sr-surface-active)] font-semibold text-[var(--foreground)]"
                      : "border-transparent text-[var(--muted-foreground)] hover:bg-[var(--sr-surface-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-[var(--highlight)]" : "text-[var(--muted-foreground)]"
                      }`}
                      weight={active ? "fill" : "regular"}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </span>
                  {item.badge && (
                    <span className="sr-mono rounded-[var(--radius-xs)] bg-[var(--sr-cyan-wash)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--highlight)]">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-[var(--border)] pt-3">
            <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="sr-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                  {regionLabel}
                </span>
                <span className="sr-mono text-[11px] font-semibold text-[var(--highlight)]">
                  {edgeLatencyMs.toFixed(1)} ms
                </span>
              </div>
              <p className="mt-1.5 text-[11px] leading-[1.45] text-[var(--muted-foreground)]">
                Global anycast routing across 18 edge nodes. 99.999% SLA active.
              </p>
            </div>
          </div>
        </aside>

        <main id="main-content" className="sr-stage min-w-0 flex-1 overflow-y-auto p-4 lg:p-6">
          {children}
        </main>

        {inspector && (
          <aside
            aria-label="Search telemetry inspector"
            className="hidden w-[320px] shrink-0 overflow-y-auto border-l border-[var(--border)] bg-[var(--surface)] p-4 xl:block"
          >
            {inspector}
          </aside>
        )}
      </div>
    </div>
  );
}
