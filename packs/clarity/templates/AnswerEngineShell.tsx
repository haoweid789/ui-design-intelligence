"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BookOpen,
  ChartLineUp,
  Clock,
  Command,
  Compass,
  FolderSimple,
  List,
  MagnifyingGlass,
  Moon,
  Plus,
  SidebarSimple,
  SlidersHorizontal,
  Sun,
  X,
} from "@phosphor-icons/react";

export type ClarityNavId = "discover" | "library" | "collections" | "telemetry" | "settings";

export interface SavedBriefItem {
  id: string;
  title: string;
  sourceCount: number;
  updatedAt: string;
}

export interface AnswerEngineShellProps {
  workspaceName?: string;
  activeNav?: ClarityNavId;
  onSelectNav?: (nav: ClarityNavId) => void;
  recentBriefs?: readonly SavedBriefItem[];
  activeBriefId?: string;
  onSelectBrief?: (id: string) => void;
  onNewInquiry?: () => void;
  onOpenCommandPalette?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  topbarSlot?: ReactNode;
  children: ReactNode;
}

const DEFAULT_BRIEFS: readonly SavedBriefItem[] = [
  {
    id: "brief-grid-storage",
    title: "Utility-scale LFP vs. sodium-ion levelized costs",
    sourceCount: 6,
    updatedAt: "14m ago",
  },
  {
    id: "brief-water-reuse",
    title: "Municipal potable water reuse permitting standards",
    sourceCount: 9,
    updatedAt: "3h ago",
  },
  {
    id: "brief-solid-state",
    title: "Thermal runaway test benchmarks in oxide electrolytes",
    sourceCount: 5,
    updatedAt: "Yesterday",
  },
];

const PRIMARY_NAV: ReadonlyArray<{
  id: ClarityNavId;
  label: string;
  icon: "compass" | "library" | "collections" | "telemetry" | "settings";
}> = [
  { id: "discover", label: "Discover", icon: "compass" },
  { id: "library", label: "Library", icon: "library" },
  { id: "collections", label: "Collections", icon: "collections" },
  { id: "telemetry", label: "Telemetry", icon: "telemetry" },
  { id: "settings", label: "Preferences", icon: "settings" },
];

function NavIcon({ kind }: { kind: (typeof PRIMARY_NAV)[number]["icon"] }) {
  if (kind === "compass") return <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />;
  if (kind === "library") return <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />;
  if (kind === "collections") return <FolderSimple className="h-4 w-4 shrink-0" aria-hidden="true" />;
  if (kind === "telemetry") return <ChartLineUp className="h-4 w-4 shrink-0" aria-hidden="true" />;
  return <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />;
}

/**
 * Quiet left-rail Clarity Answer Engine workspace shell with horizontal desktop rail
 * collapse, mobile dialog drawer, skip link, keyboard Escape isolation, and Light/Dark toggle.
 */
export function AnswerEngineShell({
  workspaceName = "Northstar Research",
  activeNav = "discover",
  onSelectNav,
  recentBriefs = DEFAULT_BRIEFS,
  activeBriefId,
  onSelectBrief,
  onNewInquiry,
  onOpenCommandPalette,
  theme = "light",
  onToggleTheme,
  topbarSlot,
  children,
}: AnswerEngineShellProps) {
  const [railOpen, setRailOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    window.requestAnimationFrame(() => mobileCloseRef.current?.focus());

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.stopPropagation();
        setMobileOpen(false);
        mobileTriggerRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [mobileOpen]);

  const railBody = (
    <div className="flex h-full flex-col justify-between bg-[var(--app-bg)] text-[var(--foreground)]">
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex h-[52px] items-center justify-between border-b border-[var(--border)] px-3.5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--cl-accent-soft)] text-[var(--cl-accent-ink)]">
              <Compass className="h-4 w-4" weight="fill" aria-hidden="true" />
            </span>
            <span className="cl-display truncate text-lg text-[var(--foreground)]">
              {workspaceName}
            </span>
          </div>
          <button
            type="button"
            aria-label="Collapse navigation rail"
            onClick={() => setRailOpen(false)}
            className="hidden h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-[var(--muted-foreground)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--foreground)] md:inline-flex"
          >
            <SidebarSimple className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            ref={mobileCloseRef}
            type="button"
            aria-label="Close navigation menu"
            onClick={() => {
              setMobileOpen(false);
              mobileTriggerRef.current?.focus();
            }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-[var(--muted-foreground)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--foreground)] md:hidden"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-3">
          <button
            type="button"
            onClick={() => {
              onNewInquiry?.();
              setMobileOpen(false);
            }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-3.5 py-2 text-xs font-medium text-[var(--accent-foreground)] transition-colors hover:bg-[var(--cl-accent-hover)]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>New inquiry</span>
          </button>
        </div>

        <nav aria-label="Primary workspace navigation" className="space-y-0.5 px-2.5">
          {PRIMARY_NAV.map((item) => {
            const isCurrent = item.id === activeNav;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isCurrent ? "page" : undefined}
                onClick={() => {
                  onSelectNav?.(item.id);
                  setMobileOpen(false);
                }}
                className={`flex w-full items-center gap-2.5 rounded-[var(--radius-sm)] px-2.5 py-2 text-left text-[13.5px] transition-colors ${
                  isCurrent
                    ? "bg-[var(--surface)] font-medium text-[var(--foreground)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--surface)]/70 hover:text-[var(--foreground)]"
                }`}
              >
                <NavIcon kind={item.icon} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-5 flex min-h-0 flex-1 flex-col border-t border-[var(--border)] px-2.5 pt-4">
          <div className="flex items-center justify-between px-2 pb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            <span>Recent briefs</span>
            <Clock className="h-3 w-3" aria-hidden="true" />
          </div>
          <div className="min-h-0 flex-1 space-y-1 overflow-y-auto pb-3">
            {recentBriefs.map((brief) => {
              const selected = brief.id === activeBriefId;
              return (
                <button
                  key={brief.id}
                  type="button"
                  onClick={() => {
                    onSelectBrief?.(brief.id);
                    setMobileOpen(false);
                  }}
                  className={`block w-full rounded-[var(--radius-sm)] px-2.5 py-2 text-left transition-colors ${
                    selected
                      ? "bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)]"
                      : "border border-transparent text-[var(--cl-ink-secondary)] hover:bg-[var(--surface)]"
                  }`}
                >
                  <div className="line-clamp-1 text-xs font-medium text-[var(--foreground)]">
                    {brief.title}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-[var(--muted-foreground)] cl-tabular">
                    <span>{brief.sourceCount} sources</span>
                    <span aria-hidden="true">·</span>
                    <span>{brief.updatedAt}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border)] p-3">
        <div className="flex items-center justify-between gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] px-3 py-2">
          <div className="min-w-0">
            <div className="truncate text-xs font-medium text-[var(--foreground)]">
              Grounded Corpus
            </div>
            <div className="font-mono text-[10px] text-[var(--muted-foreground)] cl-tabular">
              Synced · 48.2K docs
            </div>
          </div>
          <span className="rounded-full bg-[var(--cl-accent-soft)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--cl-accent-ink)]">
            Pro
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="cl-root flex h-screen min-h-[600px] w-full overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[var(--accent-foreground)]"
      >
        Skip to content
      </a>

      {railOpen && (
        <aside
          aria-label="Research navigation"
          className="hidden h-full w-[264px] shrink-0 border-r border-[var(--border)] md:block"
        >
          {railBody}
        </aside>
      )}

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-[var(--cl-backdrop)] backdrop-blur-xs md:hidden"
          onClick={() => {
            setMobileOpen(false);
            mobileTriggerRef.current?.focus();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Research navigation drawer"
            onClick={(event) => event.stopPropagation()}
            className="cl-source-card h-full w-[280px] max-w-[85vw] border-r border-[var(--border)] shadow-[var(--cl-shadow-elevated)]"
          >
            {railBody}
          </div>
        </div>
      )}

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-[52px] shrink-0 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--cl-topbar-bg)] px-4 backdrop-blur-xs">
          <div className="flex items-center gap-2">
            <button
              ref={mobileTriggerRef}
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] md:hidden"
            >
              <List className="h-4 w-4" aria-hidden="true" />
            </button>

            {!railOpen && (
              <button
                type="button"
                aria-label="Expand navigation rail"
                onClick={() => setRailOpen(true)}
                className="hidden h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)] md:inline-flex"
              >
                <SidebarSimple className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs text-[var(--muted-foreground)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
              >
                <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Jump to brief or source...</span>
                <kbd className="inline-flex items-center gap-0.5 rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                  <Command className="h-2.5 w-2.5" aria-hidden="true" />K
                </kbd>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {topbarSlot}
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Switch to light paper theme" : "Switch to dark slate theme"}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </header>

        <main
          id="main-content"
          tabIndex={-1}
          className="min-h-0 flex-1 overflow-y-auto px-4 py-6 outline-none sm:px-6 lg:px-10"
        >
          <div className="mx-auto w-full max-w-[1040px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
