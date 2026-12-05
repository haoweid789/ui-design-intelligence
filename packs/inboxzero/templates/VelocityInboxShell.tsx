"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  CheckCircle,
  Clock,
  GearSix,
  Hash,
  Keyboard,
  Lightning,
  List,
  MagnifyingGlass,
  PencilSimple,
  Tray,
  VideoCamera,
  X,
} from "@phosphor-icons/react";

export interface InboxNavItem {
  id: string;
  label: string;
  count?: number;
  kind?: "queue" | "channel" | "utility";
}

export interface SplitTabItem {
  id: string;
  label: string;
  count?: number;
}

export interface VelocityInboxShellProps {
  workspaceName?: string;
  navItems?: InboxNavItem[];
  activeNav?: string;
  onSelectNav?: (id: string) => void;
  splitTabs?: SplitTabItem[];
  activeSplit?: string;
  onSelectSplit?: (id: string) => void;
  showShortcutHints?: boolean;
  onOpenCommand?: () => void;
  onCompose?: () => void;
  detailPane?: ReactNode;
  children: ReactNode;
}

const DEFAULT_NAV_ITEMS: InboxNavItem[] = [
  { id: "priority", label: "Priority", count: 4, kind: "queue" },
  { id: "clips", label: "Async Clips", count: 3, kind: "queue" },
  { id: "snoozed", label: "Snoozed", count: 2, kind: "queue" },
  { id: "done", label: "Done", kind: "queue" },
  { id: "release-ops", label: "release-ops", count: 2, kind: "channel" },
  { id: "design-review", label: "design-review", kind: "channel" },
  { id: "settings", label: "Settings", kind: "utility" },
];

const DEFAULT_SPLIT_TABS: SplitTabItem[] = [
  { id: "priority", label: "Priority", count: 4 },
  { id: "team", label: "Team", count: 7 },
  { id: "clips", label: "Clips", count: 3 },
];

function navIconFor(item: InboxNavItem) {
  if (item.kind === "channel") return Hash;
  if (item.id === "clips") return VideoCamera;
  if (item.id === "snoozed") return Clock;
  if (item.id === "done") return CheckCircle;
  if (item.id === "settings") return GearSix;
  return Tray;
}

export function VelocityInboxShell({
  workspaceName = "Northstar Labs",
  navItems = DEFAULT_NAV_ITEMS,
  activeNav = "priority",
  onSelectNav,
  splitTabs = DEFAULT_SPLIT_TABS,
  activeSplit = "priority",
  onSelectSplit,
  showShortcutHints = true,
  onOpenCommand,
  onCompose,
  detailPane,
  children,
}: VelocityInboxShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const crownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const node = crownRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        node.setAttribute("data-offscreen", entry.isIntersecting ? "false" : "true");
      },
      { threshold: 0 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const queues = navItems.filter((item) => item.kind !== "channel" && item.kind !== "utility");
  const channels = navItems.filter((item) => item.kind === "channel");
  const utilities = navItems.filter((item) => item.kind === "utility");

  const renderNavList = (items: InboxNavItem[]) =>
    items.map((item) => {
      const Icon = navIconFor(item);
      const isActive = item.id === activeNav;
      return (
        <button
          key={item.id}
          type="button"
          aria-current={isActive ? "page" : undefined}
          onClick={() => {
            onSelectNav?.(item.id);
            setMobileOpen(false);
          }}
          className={`flex w-full items-center justify-between rounded-[6px] px-2.5 py-1.5 text-[13px] transition-colors ${
            isActive
              ? "bg-[var(--muted)] font-medium text-[var(--foreground)]"
              : "text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
          }`}
        >
          <span className="flex min-w-0 items-center gap-2">
            <Icon className="h-3.5 w-3.5 shrink-0" weight="regular" aria-hidden="true" />
            <span className="truncate">{item.label}</span>
          </span>
          {item.count !== undefined && (
            <span className="font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
              {item.count}
            </span>
          )}
        </button>
      );
    });

  return (
    <div
      ref={crownRef}
      className="iz-root iz-crown-stage relative flex min-h-[600px] w-full overflow-hidden bg-[var(--background)] text-[var(--foreground)]"
    >
      <div
        aria-hidden="true"
        className="iz-crown-breathe pointer-events-none absolute inset-x-0 top-0 h-28"
        style={{ backgroundImage: "var(--iz-crown-glow)" }}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[6px] focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--accent-foreground)]"
      >
        Skip to content
      </a>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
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
        aria-label="Workspace navigation"
        className={`${
          mobileOpen
            ? "fixed inset-y-0 left-0 z-40 flex w-[240px]"
            : sidebarCollapsed
              ? "hidden"
              : "hidden lg:flex lg:w-[240px]"
        } relative z-10 shrink-0 flex-col border-r border-[var(--border)] bg-[var(--surface)] p-3`}
      >
        <div className="flex items-center justify-between gap-2 px-1.5 py-1">
          <div className="flex min-w-0 items-center gap-2">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[var(--accent)] text-[var(--accent-foreground)]">
              <Lightning className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
            </span>
            <span className="truncate text-[13px] font-semibold tracking-[-0.01em] text-[var(--foreground)]">
              {workspaceName}
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command bar"
            className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border)] bg-[var(--secondary)] px-1.5 py-1 text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
          >
            <MagnifyingGlass className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            {showShortcutHints && (
              <kbd className="iz-kbd font-mono text-[10px] text-[var(--muted-foreground)]">⌘K</kbd>
            )}
          </button>
        </div>

        <nav className="mt-4 flex-1 space-y-5 overflow-y-auto" aria-label="Inbox queues and channels">
          <div className="space-y-0.5">{renderNavList(queues)}</div>

          {channels.length > 0 && (
            <div className="space-y-1">
              <p className="px-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-[var(--muted-foreground)]">
                Channels
              </p>
              <div className="space-y-0.5">{renderNavList(channels)}</div>
            </div>
          )}

          {utilities.length > 0 && (
            <div className="space-y-0.5 border-t border-[var(--border)] pt-3">
              {renderNavList(utilities)}
            </div>
          )}
        </nav>

        <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] px-2 pt-3 text-[11px] text-[var(--muted-foreground)]">
          <span className="flex items-center gap-1.5">
            <Keyboard className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            <span>Triage keys</span>
          </span>
          <span className="font-mono text-[10px] text-[var(--foreground)]">J / K · E · H</span>
        </div>
      </aside>

      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4">
          <div className="flex min-w-0 items-center gap-2">
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle workspace navigation"
              aria-expanded={mobileOpen}
              className="rounded-[6px] border border-[var(--border)] bg-[var(--secondary)] p-1.5 text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" weight="regular" aria-hidden="true" />
              ) : (
                <List className="h-4 w-4" weight="regular" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setSidebarCollapsed((prev) => !prev)}
              aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-pressed={sidebarCollapsed}
              className="hidden rounded-[6px] border border-[var(--border)] bg-[var(--secondary)] p-1.5 text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)] lg:inline-flex"
            >
              <List className="h-4 w-4" weight="regular" aria-hidden="true" />
            </button>

            <div role="tablist" aria-label="Split inbox views" className="flex items-center gap-1 overflow-x-auto">
              {splitTabs.map((tab) => {
                const selected = tab.id === activeSplit;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => onSelectSplit?.(tab.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-[6px] px-2.5 py-1 text-xs font-medium transition-colors ${
                      selected
                        ? "bg-[var(--muted)] text-[var(--foreground)]"
                        : "text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    {tab.count !== undefined && (
                      <span className="font-mono text-[10px] tabular-nums text-[var(--muted-foreground)]">
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommand}
              className="hidden items-center gap-2 rounded-[6px] border border-[var(--border)] bg-[var(--secondary)] px-2.5 py-1.5 text-xs text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)] sm:inline-flex"
            >
              <MagnifyingGlass className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
              <span>Jump</span>
              {showShortcutHints && (
                <kbd className="iz-kbd rounded-[4px] border border-[var(--input)] bg-[var(--muted)] px-1 font-mono text-[10px] text-[var(--foreground)]">
                  ⌘K
                </kbd>
              )}
            </button>

            <button
              type="button"
              onClick={onCompose}
              className="iz-cta-primary inline-flex items-center gap-1.5 rounded-[var(--radius)] px-3 py-1.5 text-xs"
            >
              <PencilSimple className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
              <span>Compose</span>
              {showShortcutHints && (
                <kbd className="rounded-[4px] bg-white/15 px-1 font-mono text-[10px] text-[var(--accent-foreground)]">
                  C
                </kbd>
              )}
            </button>
          </div>
        </header>

        <main
          id="main-content"
          className={`flex-1 overflow-auto p-4 ${
            detailPane ? "grid grid-cols-1 gap-4 xl:grid-cols-[minmax(360px,46%)_1fr]" : ""
          }`}
        >
          <div className="min-w-0">{children}</div>
          {detailPane && (
            <section
              aria-label="Conversation split detail"
              className="iz-pane-slide min-w-0"
            >
              {detailPane}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
