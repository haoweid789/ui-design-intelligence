"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Database,
  GearSix,
  GitBranch,
  List,
  MagnifyingGlass,
  RocketLaunch,
  ShieldCheck,
  Stack,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type OpsStatus } from "./StatusBadge";

export interface ConsoleNavItem {
  id: string;
  label: string;
  count?: number;
}

export interface InternalOpsShellProps {
  workspaceName?: string;
  activeApp?: string;
  environment?: "production" | "staging";
  clusterStatus?: OpsStatus;
  statusSummary?: string;
  navItems?: ConsoleNavItem[];
  activeNav?: string;
  onSelectNav?: (id: string) => void;
  onEnvironmentChange?: (env: "production" | "staging") => void;
  onOpenCommand?: () => void;
  onDeploy?: () => void;
  inspector?: ReactNode;
  children: ReactNode;
}

const DEFAULT_NAV: ConsoleNavItem[] = [
  { id: "apps", label: "Internal Apps", count: 12 },
  { id: "queries", label: "SQL & API Queries", count: 34 },
  { id: "pipelines", label: "Build Matrix", count: 18 },
  { id: "workflows", label: "Cron & Webhooks", count: 9 },
  { id: "audit", label: "RBAC & Audit Log" },
  { id: "settings", label: "Settings" },
];

/**
 * Console primary internal-ops application shell.
 * Pairs a warm charcoal operational top chrome with a collapsible warm bone
 * left rail, independently scrollable main workbench, mobile dialog drawer
 * with Escape focus restoration, and optional right inspector slot.
 */
export function InternalOpsShell({
  workspaceName = "Northstar Ops",
  activeApp = "core-billing-console",
  environment = "production",
  clusterStatus = "passed",
  statusSummary = "14/16 runners · us-east-1",
  navItems = DEFAULT_NAV,
  activeNav = "queries",
  onSelectNav,
  onEnvironmentChange,
  onOpenCommand,
  onDeploy,
  inspector,
  children,
}: InternalOpsShellProps) {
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
    if (id === "queries") return Database;
    if (id === "pipelines") return GitBranch;
    if (id === "workflows") return TerminalWindow;
    if (id === "audit") return ShieldCheck;
    if (id === "settings") return GearSix;
    return Stack;
  };

  return (
    <div className="cn-root flex min-h-[640px] flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-[var(--primary)] focus:px-3.5 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="cn-chrome sticky top-0 z-20 flex h-12 shrink-0 items-center justify-between gap-3 px-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle workspace navigation"
            aria-expanded={mobileOpen}
            className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius)] border border-[var(--cn-chrome-border)] text-[var(--cn-chrome-ink)] transition-opacity hover:opacity-80 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" weight="regular" aria-hidden="true" />
            ) : (
              <List className="h-4 w-4" weight="regular" aria-hidden="true" />
            )}
          </button>

          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius)] bg-[var(--primary)] text-[var(--primary-foreground)]">
            <TerminalWindow className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
          </span>

          <span className="truncate text-[13px] font-medium tracking-[-0.01em] text-[var(--cn-chrome-ink)]">
            {workspaceName}
          </span>

          <span className="hidden text-[var(--cn-chrome-muted)] sm:inline" aria-hidden="true">
            /
          </span>

          <span className="cn-mono hidden truncate text-[12px] text-[var(--cn-chrome-muted)] sm:inline">
            {activeApp}
          </span>

          <div className="hidden md:inline-flex">
            <StatusBadge status={clusterStatus} compact />
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="cn-mono hidden text-[11px] text-[var(--cn-chrome-muted)] xl:inline">
            {statusSummary}
          </span>

          <div
            role="group"
            aria-label="Target environment"
            className="hidden items-center rounded-full border border-[var(--cn-chrome-border)] p-0.5 sm:inline-flex"
          >
            {(["production", "staging"] as const).map((env) => {
              const selected = environment === env;
              return (
                <button
                  key={env}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onEnvironmentChange?.(env)}
                  className={`cn-mono rounded-full px-2 py-0.5 text-[10px] transition-colors ${
                    selected
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)] font-medium"
                      : "text-[var(--cn-chrome-muted)] hover:text-[var(--cn-chrome-ink)]"
                  }`}
                >
                  {env === "production" ? "prod" : "stage"}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open Console command palette"
            className="cn-mono inline-flex items-center gap-1.5 rounded-full border border-[var(--cn-chrome-border)] px-2.5 py-1 text-[11px] text-[var(--cn-chrome-muted)] transition-colors hover:text-[var(--cn-chrome-ink)]"
          >
            <MagnifyingGlass className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            <span className="hidden sm:inline">Jump</span>
            <kbd className="rounded-[var(--radius-xs)] border border-[var(--cn-chrome-border)] px-1 text-[10px]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onDeploy}
            className="cn-btn-primary px-3.5 py-1.5 text-[12px]"
          >
            <RocketLaunch className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
            <span>Deploy Release</span>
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
          aria-label="Console workspace navigation"
          className={`${
            mobileOpen ? "fixed inset-y-0 left-0 z-40 flex" : "hidden lg:flex"
          } w-[232px] shrink-0 flex-col border-r border-[var(--border)] bg-[var(--app-bg)] p-3`}
        >
          <div className="mb-3 flex items-center justify-between px-1.5 lg:hidden">
            <span className="text-[13px] font-medium text-[var(--foreground)]">
              {workspaceName}
            </span>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                toggleBtnRef.current?.focus();
              }}
              aria-label="Close workspace navigation"
              className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-1 text-[var(--muted-foreground)]"
            >
              <X className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            </button>
          </div>

          <div className="mb-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 sm:hidden">
            <div className="flex items-center justify-between gap-2">
              <span className="cn-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                Env
              </span>
              <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--cn-gutter)] p-0.5">
                {(["production", "staging"] as const).map((env) => {
                  const selected = environment === env;
                  return (
                    <button
                      key={env}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => onEnvironmentChange?.(env)}
                      className={`cn-mono rounded-full px-2 py-0.5 text-[10px] ${
                        selected
                          ? "bg-[var(--primary)] text-[var(--primary-foreground)] font-medium"
                          : "text-[var(--muted-foreground)]"
                      }`}
                    >
                      {env === "production" ? "prod" : "stage"}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mb-1.5 px-2 cn-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            Operations
          </div>

          <nav className="flex-1 space-y-0.5 overflow-y-auto" aria-label="Primary sections">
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
                  className={`relative flex w-full items-center justify-between rounded-[var(--radius)] px-2.5 py-1.5 text-[13px] transition-colors ${
                    active
                      ? "border border-[var(--border)] bg-[var(--surface)] font-medium text-[var(--foreground)]"
                      : "border border-transparent text-[var(--muted-foreground)] hover:bg-[var(--cn-surface-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {active && (
                    <span
                      className="cn-row-snap absolute inset-y-1.5 left-0 w-0.5 rounded-[var(--radius-xs)] bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="flex items-center gap-2 pl-0.5">
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        active ? "text-[var(--accent)]" : "text-[var(--muted-foreground)]"
                      }`}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </span>
                  {item.count !== undefined && (
                    <span className="cn-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-3 border-t border-[var(--border)] pt-3">
            <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-2.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-[var(--foreground)]">Production Guard</span>
                <span className="cn-mono text-[10px] text-[var(--cn-emerald-ink)]">ACTIVE</span>
              </div>
              <p className="mt-1 text-[11px] leading-[1.45] text-[var(--muted-foreground)]">
                Read-only SQL enforced on primary replicas.
              </p>
            </div>
          </div>
        </aside>

        <main id="main-content" className="min-w-0 flex-1 overflow-y-auto p-4 lg:p-5">
          {children}
        </main>

        {inspector && (
          <aside
            aria-label="Operational inspector"
            className="cn-drawer-open hidden w-[320px] shrink-0 overflow-y-auto border-l border-[var(--border)] bg-[var(--surface)] xl:block"
          >
            {inspector}
          </aside>
        )}
      </div>
    </div>
  );
}
