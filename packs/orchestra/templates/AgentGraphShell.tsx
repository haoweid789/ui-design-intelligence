"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Code,
  GearSix,
  Graph,
  List,
  MagnifyingGlass,
  Play,
  PlugsConnected,
  Pulse,
  TreeStructure,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type StepStatus } from "./StatusBadge";

export interface OrchestraNavItem {
  id: string;
  label: string;
  count?: number;
}

export interface AgentGraphShellProps {
  workspaceName?: string;
  graphName?: string;
  environment?: "production" | "staging";
  runStatus?: StepStatus;
  topologySummary?: string;
  navItems?: OrchestraNavItem[];
  activeNav?: string;
  onSelectNav?: (id: string) => void;
  onEnvironmentChange?: (env: "production" | "staging") => void;
  onOpenCommand?: () => void;
  onRunGraph?: () => void;
  inspector?: ReactNode;
  children: ReactNode;
}

const DEFAULT_NAV: OrchestraNavItem[] = [
  { id: "graphs", label: "Agent Graphs", count: 6 },
  { id: "traces", label: "Live Traces", count: 48 },
  { id: "connectors", label: "Tool Connectors", count: 8 },
  { id: "evals", label: "Evaluations", count: 14 },
  { id: "runbooks", label: "Runbooks" },
  { id: "settings", label: "Settings" },
];

/**
 * Orchestra primary multi-agent orchestration shell.
 * Includes skip-to-content link, responsive collapsible navigation rail with
 * Escape focus restoration, environment switcher, and single primary Run Graph CTA.
 */
export function AgentGraphShell({
  workspaceName = "Northstar Agent Grid",
  graphName = "support-triage-router",
  environment = "production",
  runStatus = "running",
  topologySummary = "5 nodes · 3 tools · 142 ms",
  navItems = DEFAULT_NAV,
  activeNav = "traces",
  onSelectNav,
  onEnvironmentChange,
  onOpenCommand,
  onRunGraph,
  inspector,
  children,
}: AgentGraphShellProps) {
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
    if (id === "traces") return TreeStructure;
    if (id === "connectors") return PlugsConnected;
    if (id === "evals") return Pulse;
    if (id === "runbooks") return Code;
    if (id === "settings") return GearSix;
    return Graph;
  };

  return (
    <div className="oc-root min-h-[600px] flex bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[var(--radius)] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:font-mono focus:text-xs focus:font-medium focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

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
        aria-label="Orchestra workspace navigation"
        className={`${
          mobileOpen ? "fixed inset-y-0 left-0 z-40 flex" : "hidden lg:flex"
        } w-[240px] shrink-0 flex-col border-r border-[var(--border)] bg-[var(--app-bg)] p-3`}
      >
        <div className="flex items-center justify-between gap-2 px-1.5 py-1.5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--radius-xs)] bg-[var(--primary)] text-[var(--primary-foreground)]">
              <Graph className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
            </span>
            <span className="truncate text-[13px] font-medium tracking-[-0.01em] text-[var(--foreground)]">
              {workspaceName}
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            className="rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] p-1 text-[var(--muted-foreground)] transition-colors hover:border-[var(--input)] hover:text-[var(--foreground)]"
          >
            <MagnifyingGlass className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-2">
          <div className="flex items-center justify-between gap-1">
            <span className="oc-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
              Environment
            </span>
            <div className="inline-flex rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--oc-gutter)] p-0.5">
              {(["production", "staging"] as const).map((env) => {
                const selected = environment === env;
                return (
                  <button
                    key={env}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onEnvironmentChange?.(env)}
                    className={`oc-mono rounded-[2px] px-1.5 py-0.5 text-[10px] transition-colors ${
                      selected
                        ? "bg-[var(--oc-surface-active)] text-[var(--foreground)] font-medium"
                        : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {env === "production" ? "prod" : "stage"}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <nav className="mt-4 flex-1 space-y-0.5" aria-label="Primary orchestration sections">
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
                className={`flex w-full items-center justify-between rounded-[var(--radius)] px-2.5 py-1.5 text-[13px] transition-colors ${
                  active
                    ? "bg-[var(--surface)] text-[var(--foreground)] font-medium border border-[var(--border)]"
                    : "border border-transparent text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                }`}
              >
                <span className="flex items-center gap-2">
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
                  <span className="oc-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-3 px-1 font-mono text-[11px] text-[var(--muted-foreground)]">
          <span>Command menu</span>
          <kbd className="rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] text-[var(--foreground)]">
            ⌘K
          </kbd>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header
          className="sticky top-0 z-20 flex h-12 items-center justify-between gap-3 border-b border-[var(--border)] px-4 backdrop-blur-md"
          style={{ backgroundColor: "var(--oc-topbar-bg)" }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] lg:hidden"
              aria-label="Toggle workspace navigation"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" weight="regular" aria-hidden="true" />
              ) : (
                <List className="h-4 w-4" weight="regular" aria-hidden="true" />
              )}
            </button>
            <span className="oc-mono truncate text-[13px] font-medium text-[var(--foreground)]">
              {graphName}
            </span>
            <StatusBadge status={runStatus} compact />
            <span className="oc-mono hidden text-[11px] text-[var(--muted-foreground)] md:inline">
              {topologySummary}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommand}
              className="oc-btn-outline hidden px-2.5 py-1 text-[11px] sm:inline-flex"
            >
              <MagnifyingGlass className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
              <span>Jump</span>
              <kbd className="ml-1 rounded-[2px] border border-[var(--border)] bg-[var(--muted)] px-1 text-[10px]">
                ⌘K
              </kbd>
            </button>
            <button
              type="button"
              onClick={onRunGraph}
              className="oc-btn-primary px-3 py-1.5 text-xs"
            >
              <Play className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
              <span>Run Graph</span>
            </button>
          </div>
        </header>

        <div className="flex min-h-0 flex-1 overflow-hidden">
          <main id="main-content" className="min-w-0 flex-1 overflow-auto p-4">
            {children}
          </main>
          {inspector && (
            <aside
              aria-label="Span and node inspector"
              className="oc-drawer-slide hidden w-[340px] shrink-0 overflow-y-auto border-l border-[var(--border)] bg-[var(--surface)] xl:block"
            >
              {inspector}
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
