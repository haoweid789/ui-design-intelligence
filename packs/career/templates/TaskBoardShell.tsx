"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Briefcase,
  CalendarCheck,
  Command,
  FolderSimple,
  List,
  ListChecks,
  MagnifyingGlass,
  Moon,
  Plus,
  SlidersHorizontal,
  Sparkle,
  Sun,
  Tray,
  X,
} from "@phosphor-icons/react";

export interface WorkspaceNavItem {
  id: string;
  label: string;
  count?: number;
  icon?: "today" | "upcoming" | "hiring" | "interviews" | "saved" | "inbox";
}

export interface WorkspaceProject {
  id: string;
  label: string;
  count: number;
}

export interface TaskBoardShellProps {
  brand?: string;
  navItems?: readonly WorkspaceNavItem[];
  projects?: readonly WorkspaceProject[];
  activeId?: string;
  onSelect?: (id: string) => void;
  onOpenCommand?: () => void;
  onQuickAdd?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  dailyGoalLabel?: string;
  children: ReactNode;
}

const DEFAULT_NAV: readonly WorkspaceNavItem[] = [
  { id: "today", label: "Today", count: 6, icon: "today" },
  { id: "inbox", label: "Inbox", count: 3, icon: "inbox" },
  { id: "upcoming", label: "Upcoming", count: 11, icon: "upcoming" },
  { id: "hiring", label: "Hiring Matches", count: 9, icon: "hiring" },
  { id: "interviews", label: "Interview Prep", count: 3, icon: "interviews" },
  { id: "saved", label: "Saved Roles", count: 5, icon: "saved" },
];

const DEFAULT_PROJECTS: readonly WorkspaceProject[] = [
  { id: "proj-portfolio", label: "Portfolio Refresh", count: 4 },
  { id: "proj-systems", label: "System Design Notes", count: 3 },
  { id: "proj-offers", label: "Offer Comparison", count: 2 },
];

function NavGlyph({ icon }: { icon?: WorkspaceNavItem["icon"] }) {
  switch (icon) {
    case "inbox":
      return <Tray className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "upcoming":
      return <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "hiring":
      return <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "interviews":
      return <Sparkle className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case "saved":
      return <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />;
    default:
      return <ListChecks className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
}

/**
 * Calm Career productivity & hiring workspace shell with independently scrollable
 * collapsible desktop sidebar, accessible mobile navigation dialog (Esc + focus restore),
 * tactile Quick Add button, theme switcher, and Cmd/Ctrl+K search pill.
 */
export function TaskBoardShell({
  brand = "Northstar Career",
  navItems = DEFAULT_NAV,
  projects = DEFAULT_PROJECTS,
  activeId = "today",
  onSelect,
  onOpenCommand,
  onQuickAdd,
  theme = "light",
  onToggleTheme,
  dailyGoalLabel = "4/6 daily goal",
  children,
}: TaskBoardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [internalId, setInternalId] = useState(activeId);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const currentId = onSelect ? activeId : internalId;
  const selectView = onSelect ?? setInternalId;

  function closeMobileDrawer() {
    setMobileOpen(false);
    mobileToggleRef.current?.focus();
  }

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setMobileOpen(false);
        mobileToggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  function renderNavList(onAfterSelect?: () => void) {
    return (
      <div className="flex h-full flex-col gap-5 p-3">
        <button
          type="button"
          onClick={() => {
            onQuickAdd?.();
            onAfterSelect?.();
          }}
          className="cr-btn-tactile inline-flex w-full items-center justify-center gap-2 px-3.5 py-2 text-xs font-semibold"
        >
          <Plus className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
          <span>Quick Add Task</span>
        </button>

        <nav aria-label="Primary workspace views" className="space-y-0.5">
          {navItems.map((item) => {
            const isActive = currentId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  selectView(item.id);
                  onAfterSelect?.();
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-[var(--radius-sm)] px-2.5 py-2 text-left text-xs transition-colors ${
                  isActive
                    ? "bg-[var(--card)] font-semibold text-[var(--foreground)] shadow-[var(--cr-shadow-pill)]"
                    : "font-medium text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                }`}
              >
                <span className="inline-flex min-w-0 items-center gap-2">
                  <span
                    className={
                      isActive ? "text-[var(--primary)]" : "text-[var(--muted-foreground)]"
                    }
                  >
                    <NavGlyph icon={item.icon} />
                  </span>
                  <span className="truncate">{item.label}</span>
                </span>
                {typeof item.count === "number" && (
                  <span className="font-mono text-[11px] cr-tabular text-[var(--muted-foreground)]">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="space-y-1.5 border-t border-[var(--border)] pt-4">
          <div className="px-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
            Projects
          </div>
          {projects.map((project) => {
            const isActive = currentId === project.id;
            return (
              <button
                key={project.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  selectView(project.id);
                  onAfterSelect?.();
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-[var(--radius-sm)] px-2.5 py-1.5 text-left text-xs transition-colors ${
                  isActive
                    ? "bg-[var(--cr-highlight-wash)] font-semibold text-[var(--cr-highlight-ink)]"
                    : "font-medium text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                }`}
              >
                <span className="inline-flex min-w-0 items-center gap-2">
                  <FolderSimple className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{project.label}</span>
                </span>
                <span className="font-mono text-[10.5px] cr-tabular opacity-80">
                  {project.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-[var(--foreground)]">Focus Progress</span>
            <span className="font-mono text-[11px] font-semibold cr-tabular text-[var(--cr-highlight-ink)]">
              {dailyGoalLabel}
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--secondary)]">
            <div className="h-full w-2/3 rounded-full bg-[var(--highlight)]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cr-root flex min-h-screen flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[100] focus:rounded-[var(--radius)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--topbar-bg)] px-4 backdrop-blur-md sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            ref={mobileToggleRef}
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle mobile navigation"
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--card)] p-1.5 text-[var(--foreground)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <List className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setSidebarOpen((open) => !open)}
            aria-label={sidebarOpen ? "Collapse workspace sidebar" : "Expand workspace sidebar"}
            aria-expanded={sidebarOpen}
            className="hidden items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--card)] p-1.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)] md:inline-flex"
          >
            <List className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="inline-flex min-w-0 items-center gap-2">
            <span
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--primary)] text-[var(--primary-foreground)]"
              aria-hidden="true"
            >
              <ListChecks className="h-3.5 w-3.5" weight="bold" />
            </span>
            <span className="truncate text-sm font-bold tracking-tight text-[var(--foreground)]">
              {brand}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-xs text-[var(--muted-foreground)] shadow-[var(--cr-shadow-pill)] hover:border-[var(--cr-border-strong)] hover:text-[var(--foreground)]"
          >
            <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Search tasks &amp; roles</span>
            <kbd className="inline-flex items-center gap-0.5 rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--secondary)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--foreground)]">
              <Command className="h-2.5 w-2.5" aria-hidden="true" />K
            </kbd>
          </button>

          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Switch to warm paper light mode" : "Switch to dark mode"}
              className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] p-2 text-[var(--foreground)] shadow-[var(--cr-shadow-pill)] hover:border-[var(--cr-border-strong)]"
            >
              {theme === "dark" ? (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile workspace navigation"
          className="fixed inset-0 z-50 flex bg-[var(--backdrop)] md:hidden"
          onClick={closeMobileDrawer}
        >
          <div
            className="h-full w-72 max-w-[85vw] overflow-y-auto border-r border-[var(--border)] bg-[var(--app-bg)] shadow-[var(--cr-shadow-dialog)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex h-14 items-center justify-between border-b border-[var(--border)] px-4">
              <span className="text-sm font-bold text-[var(--foreground)]">{brand}</span>
              <button
                type="button"
                onClick={closeMobileDrawer}
                aria-label="Close mobile navigation"
                className="rounded-[var(--radius-sm)] p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {renderNavList(closeMobileDrawer)}
          </div>
        </div>
      )}

      <div className="flex min-h-0 flex-1">
        <aside
          aria-label="Workspace sidebar"
          className={`hidden shrink-0 overflow-y-auto border-r border-[var(--border)] bg-[var(--app-bg)] transition-[width] duration-200 md:block ${
            sidebarOpen ? "w-64" : "w-0 overflow-hidden border-r-0"
          }`}
        >
          {sidebarOpen && renderNavList()}
        </aside>

        <main id="main-content" className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-[1200px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
