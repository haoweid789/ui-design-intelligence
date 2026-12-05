"use client";

import type { ReactNode } from "react";

interface DeploymentShellProps {
  team?: string;
  project?: string;
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
  actions?: ReactNode;
  children: ReactNode;
}

export function DeploymentShell({
  team = "northstar-labs",
  project = "edge-console",
  tabs,
  activeTab,
  onTabChange,
  actions,
  children,
}: DeploymentShellProps) {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-[6px] focus:bg-[var(--primary)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>
      <header className="border-b border-[var(--border)] bg-[var(--card)]">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-2 font-semibold tracking-tight text-[var(--foreground)]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 text-[var(--foreground)]"
              >
                <path d="M12 2L2 20h20L12 2z" fill="currentColor" />
              </svg>
              <span>Monolith</span>
            </span>
            <span aria-hidden="true" className="text-[var(--border-strong)]">
              /
            </span>
            <span className="font-medium text-[var(--foreground)]">{team}</span>
            <span aria-hidden="true" className="text-[var(--border-strong)]">
              /
            </span>
            <span className="font-mono text-xs font-medium text-[var(--foreground)] sm:text-sm">
              {project}
            </span>
            <span className="hidden rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)] sm:inline-block">
              Pro
            </span>
          </div>
          <div className="flex items-center gap-2">{actions}</div>
        </div>

        <nav
          aria-label="Project sections"
          className="mx-auto flex max-w-[1200px] gap-1 overflow-x-auto px-4 sm:px-6"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => onTabChange(tab)}
                className={`shrink-0 cursor-pointer border-b-2 px-3 py-2.5 text-xs transition-colors ${
                  active
                    ? "border-[var(--foreground)] font-medium text-[var(--foreground)]"
                    : "border-transparent text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </nav>
      </header>

      <main id="main-content" className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">
        {children}
      </main>
    </div>
  );
}
