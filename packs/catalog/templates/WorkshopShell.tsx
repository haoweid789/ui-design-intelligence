"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  BookmarkSimple,
  CaretDown,
  CaretRight,
  Cube,
  Folder,
  FolderOpen,
  GitBranch,
  List,
  MagnifyingGlass,
  Moon,
  SidebarSimple,
  Sun,
  X,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface StoryTreeItem {
  id: string;
  title: string;
  pinned?: boolean;
}

export interface StoryTreeGroup {
  id: string;
  label: string;
  items: StoryTreeItem[];
}

export interface WorkshopShellProps {
  children: ReactNode;
  workspaceName?: string;
  branchName?: string;
  groups?: StoryTreeGroup[];
  activeStoryId?: string;
  onSelectStory?: (storyId: string) => void;
  onOpenCommandPalette?: () => void;
  themeMode?: "dark" | "light";
  onToggleTheme?: () => void;
  headerActions?: ReactNode;
}

const DEFAULT_GROUPS: StoryTreeGroup[] = [
  {
    id: "primitives",
    label: "Primitives",
    items: [
      { id: "action-button", title: "ActionButton", pinned: true },
      { id: "status-badge", title: "StatusBadge" },
      { id: "input-field", title: "InputField" },
    ],
  },
  {
    id: "patterns",
    label: "Workshop Patterns",
    items: [
      { id: "prop-stage", title: "ComponentPropStage", pinned: true },
      { id: "device-frame", title: "ViewportDeviceFrame" },
      { id: "command-palette", title: "CommandPalette" },
    ],
  },
  {
    id: "telemetry",
    label: "Telemetry & Tokens",
    items: [
      { id: "sparkline", title: "CoverageSparkline" },
      { id: "token-matrix", title: "ColorTokenMatrix" },
    ],
  },
];

/**
 * Responsive component workshop shell with universal skip link, collapsible story-tree
 * sidebar (with live story search), mobile modal drawer, translucent toolbar header,
 * theme switch, and Cmd+K trigger.
 */
export function WorkshopShell({
  children,
  workspaceName = "Northstar Workshop",
  branchName = "main · v2.2.0",
  groups = DEFAULT_GROUPS,
  activeStoryId = "action-button",
  onSelectStory,
  onOpenCommandPalette,
  themeMode = "dark",
  onToggleTheme,
  headerActions,
}: WorkshopShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [filterText, setFilterText] = useState("");
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(groups.map((g) => [g.id, true]))
  );

  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => mobileCloseRef.current?.focus());

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileNavOpen(false);
        mobileTriggerRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileNavOpen]);

  const filteredGroups = useMemo(() => {
    const needle = filterText.trim().toLowerCase();
    if (!needle) return groups;
    return groups
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            item.title.toLowerCase().includes(needle) ||
            group.label.toLowerCase().includes(needle)
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [groups, filterText]);

  function toggleGroup(groupId: string) {
    setOpenGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  }

  function handleSelectStory(storyId: string) {
    onSelectStory?.(storyId);
    if (mobileNavOpen) {
      setMobileNavOpen(false);
    }
  }

  function renderTreeContent() {
    return (
      <div className="flex h-full flex-col">
        {/* Sidebar Filter Input */}
        <div className="border-b border-[var(--border)] p-3">
          <div className="flex items-center gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5">
            <MagnifyingGlass
              className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={filterText}
              onChange={(event) => setFilterText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape" && filterText) {
                  event.preventDefault();
                  event.stopPropagation();
                  setFilterText("");
                }
              }}
              aria-label="Filter component stories"
              placeholder="Filter stories..."
              className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--ct-ink-faint)] focus:outline-none"
            />
            {filterText && (
              <button
                type="button"
                onClick={() => setFilterText("")}
                aria-label="Clear story filter"
                className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Story Folder Tree */}
        <nav aria-label="Component story explorer" className="flex-1 overflow-y-auto p-2.5">
          {filteredGroups.length === 0 ? (
            <p className="px-2 py-6 text-center font-mono text-[11px] text-[var(--muted-foreground)]">
              No stories match &ldquo;{filterText}&rdquo;
            </p>
          ) : (
            <ul className="space-y-2">
              {filteredGroups.map((group) => {
                const expanded = filterText.trim().length > 0 || (openGroups[group.id] ?? true);
                return (
                  <li key={group.id}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => toggleGroup(group.id)}
                      className="flex w-full items-center gap-1.5 rounded-[6px] px-2 py-1 text-left font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--ct-surface-hover)] hover:text-[var(--foreground)]"
                    >
                      {expanded ? (
                        <CaretDown className="h-3 w-3 shrink-0" aria-hidden="true" />
                      ) : (
                        <CaretRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                      )}
                      {expanded ? (
                        <FolderOpen className="h-3.5 w-3.5 shrink-0 text-[var(--ct-cyan)]" aria-hidden="true" />
                      ) : (
                        <Folder className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span className="truncate">{group.label}</span>
                    </button>

                    {expanded && (
                      <ul className="ct-tree-reveal mt-1 space-y-0.5 pl-4">
                        {group.items.map((item) => {
                          const active = item.id === activeStoryId;
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                aria-current={active ? "page" : undefined}
                                onClick={() => handleSelectStory(item.id)}
                                style={
                                  active
                                    ? {
                                        backgroundColor: "var(--ct-surface-active)",
                                        color: "var(--ct-cyan)",
                                      }
                                    : undefined
                                }
                                className={`flex w-full items-center justify-between gap-2 rounded-[6px] px-2.5 py-1.5 text-left text-[13px] transition-colors duration-150 ${
                                  active
                                    ? "font-medium"
                                    : "text-[var(--muted-foreground)] hover:bg-[var(--ct-surface-hover)] hover:text-[var(--foreground)]"
                                }`}
                              >
                                <span className="inline-flex min-w-0 items-center gap-2">
                                  <Cube className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                  <span className="truncate">{item.title}</span>
                                </span>
                                {item.pinned && (
                                  <BookmarkSimple
                                    className="h-3 w-3 shrink-0 text-[var(--ct-coral)]"
                                    weight="fill"
                                    aria-label="Pinned story"
                                  />
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </nav>

        {/* Branch Status Footer */}
        <div className="border-t border-[var(--border)] bg-[var(--ct-footer-bg)] px-3 py-2.5">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--muted-foreground)]">
            <span className="inline-flex items-center gap-1.5 truncate">
              <GitBranch className="h-3.5 w-3.5 shrink-0 text-[var(--ct-coral)]" aria-hidden="true" />
              <span className="truncate">{branchName}</span>
            </span>
            <StatusBadge tone="passed" label="Synced" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ct-root flex min-h-screen flex-col bg-[var(--app-bg)] text-[var(--foreground)]">
      {/* Mandatory Universal Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-[8px] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:font-mono focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      {/* Sticky Translucent Workshop Topbar */}
      <header className="ct-chrome sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-x-0 border-t-0 px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            ref={mobileTriggerRef}
            type="button"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open component explorer"
            aria-expanded={mobileNavOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] lg:hidden"
          >
            <List className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setSidebarCollapsed((prev) => !prev)}
            aria-label={sidebarCollapsed ? "Expand component sidebar" : "Collapse component sidebar"}
            aria-expanded={!sidebarCollapsed}
            className="hidden h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] transition-colors duration-150 hover:text-[var(--foreground)] lg:inline-flex"
          >
            <SidebarSimple className="h-4 w-4" aria-hidden="true" />
          </button>

          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--ct-button-inset)]"
          >
            <Cube className="h-4 w-4" weight="fill" />
          </span>
          <span className="ct-display truncate text-sm font-semibold tracking-[-0.02em] text-[var(--foreground)]">
            {workspaceName}
          </span>
          <StatusBadge tone="coral" label="Workshop" className="hidden sm:inline-flex" />
        </div>

        <div className="flex items-center gap-2">
          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--muted-foreground)] transition-colors duration-150 hover:border-[var(--ct-border-strong)] hover:text-[var(--foreground)]"
            >
              <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Search stories</span>
              <kbd className="ct-kbd">⌘K</kbd>
            </button>
          )}

          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${themeMode === "dark" ? "light" : "dark"} mode`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors duration-150 hover:border-[var(--ct-border-strong)]"
            >
              {themeMode === "dark" ? (
                <Sun className="h-4 w-4 text-[var(--ct-amber)]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--ct-cyan)]" aria-hidden="true" />
              )}
            </button>
          )}

          {headerActions}
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="flex flex-1">
        {!sidebarCollapsed && (
          <aside
            aria-label="Workshop story tree"
            className="hidden w-64 shrink-0 border-r border-[var(--border)] bg-[var(--ct-sidebar-bg)] lg:block"
          >
            {renderTreeContent()}
          </aside>
        )}

        <main id="main-content" className="min-w-0 flex-1 bg-[var(--background)] p-4 sm:p-6">
          {children}
        </main>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileNavOpen && (
        <div
          role="presentation"
          onClick={() => {
            setMobileNavOpen(false);
            mobileTriggerRef.current?.focus();
          }}
          style={{
            backgroundColor: "color-mix(in srgb, var(--app-bg) 70%, transparent)",
          }}
          className="fixed inset-0 z-40 backdrop-blur-xs lg:hidden"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Component story explorer"
            onClick={(event) => event.stopPropagation()}
            className="flex h-full w-72 max-w-[85vw] flex-col border-r border-[var(--border)] bg-[var(--ct-sidebar-bg)] shadow-[var(--ct-chrome-shadow)]"
          >
            <div className="flex h-14 items-center justify-between border-b border-[var(--border)] px-4">
              <span className="ct-display text-sm font-semibold text-[var(--foreground)]">
                {workspaceName}
              </span>
              <button
                ref={mobileCloseRef}
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  mobileTriggerRef.current?.focus();
                }}
                aria-label="Close component explorer"
                className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] text-[var(--muted-foreground)] hover:bg-[var(--ct-surface-hover)] hover:text-[var(--foreground)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="min-h-0 flex-1">{renderTreeContent()}</div>
          </div>
        </div>
      )}
    </div>
  );
}
