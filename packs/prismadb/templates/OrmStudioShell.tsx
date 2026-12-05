"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Database,
  GearSix,
  GitBranch,
  HardDrives,
  Lightning,
  List,
  MagnifyingGlass,
  PlugsConnected,
  Table,
  TerminalWindow,
  TreeStructure,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type SchemaStatus } from "./StatusBadge";

export interface StudioNavItem {
  id: string;
  label: string;
  count?: number;
}

export interface OrmStudioShellProps {
  projectName?: string;
  schemaFile?: string;
  branch?: "main" | "preview/billing-v3";
  schemaStatus?: SchemaStatus;
  poolSummary?: string;
  navItems?: StudioNavItem[];
  activeNav?: string;
  onSelectNav?: (id: string) => void;
  onBranchChange?: (branch: "main" | "preview/billing-v3") => void;
  onOpenCommand?: () => void;
  onDeployMigration?: () => void;
  inspector?: ReactNode;
  children: ReactNode;
}

const DEFAULT_NAV: StudioNavItem[] = [
  { id: "models", label: "Schema Models", count: 8 },
  { id: "relations", label: "Relation Graph", count: 14 },
  { id: "queries", label: "Query Studio", count: 24 },
  { id: "migrations", label: "Migrations", count: 19 },
  { id: "pool", label: "Connection Pool", count: 4 },
  { id: "settings", label: "Settings" },
];

/**
 * Prismadb primary ORM studio shell.
 * Pairs a frosted top navigation bar and near-black pill migration CTA with a collapsible
 * left workspace sidebar, drafting-grain main stage, mobile dialog drawer with Escape focus
 * restoration, and an optional right-hand schema inspector.
 */
export function OrmStudioShell({
  projectName = "Northstar Ledger",
  schemaFile = "schema.pmdb",
  branch = "main",
  schemaStatus = "synced",
  poolSummary = "42/100 pooled · 3.4 ms p50",
  navItems = DEFAULT_NAV,
  activeNav = "relations",
  onSelectNav,
  onBranchChange,
  onOpenCommand,
  onDeployMigration,
  inspector,
  children,
}: OrmStudioShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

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

  const iconFor = (id: string) => {
    if (id === "models") return Table;
    if (id === "relations") return TreeStructure;
    if (id === "queries") return TerminalWindow;
    if (id === "migrations") return GitBranch;
    if (id === "pool") return Lightning;
    if (id === "settings") return GearSix;
    return Database;
  };

  return (
    <div className="pm-root flex min-h-[660px] flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2.5 focus:left-2.5 focus:z-50 focus:rounded-full focus:bg-[var(--primary)] focus:px-4 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to studio workspace
      </a>

      <header
        className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-[var(--border)] px-4 backdrop-blur-md"
        style={{ backgroundColor: "var(--pm-topbar-bg)" }}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle studio navigation"
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:bg-[var(--pm-surface-hover)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" weight="regular" aria-hidden="true" />
            ) : (
              <List className="h-4 w-4" weight="regular" aria-hidden="true" />
            )}
          </button>

          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--primary)] text-[var(--primary-foreground)]">
            <Database className="h-4 w-4" weight="bold" aria-hidden="true" />
          </span>

          <span className="pm-display truncate text-[15px] text-[var(--foreground)]">
            {projectName}
          </span>

          <span className="hidden text-[var(--pm-faint)] sm:inline" aria-hidden="true">
            /
          </span>

          <span
            className="pm-mono hidden truncate rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11.5px] text-[var(--muted-foreground)] sm:inline"
            style={{ boxShadow: "var(--pm-shadow-chip)" }}
          >
            {schemaFile}
          </span>

          <div className="hidden md:inline-flex">
            <StatusBadge status={schemaStatus} compact />
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="pm-mono hidden items-center gap-1.5 text-[11px] text-[var(--muted-foreground)] xl:inline-flex">
            <PlugsConnected
              className="h-3.5 w-3.5 text-[var(--primary)]"
              weight="regular"
              aria-hidden="true"
            />
            <span>{poolSummary}</span>
          </span>

          <div
            role="group"
            aria-label="Database branch selector"
            className="hidden items-center rounded-full border border-[var(--border)] bg-[var(--pm-surface-subtle)] p-0.5 sm:inline-flex"
          >
            {(["main", "preview/billing-v3"] as const).map((b) => {
              const active = branch === b;
              return (
                <button
                  key={b}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onBranchChange?.(b)}
                  className={`pm-mono rounded-full px-2.5 py-0.5 text-[10.5px] transition-colors ${
                    active
                      ? "bg-[var(--surface)] font-semibold text-[var(--foreground)] shadow-xs"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {b === "main" ? "main" : "preview"}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open Prismadb command palette"
            className="pm-btn-outline px-3 py-1.5 text-[12px]"
          >
            <MagnifyingGlass className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="pm-mono rounded border border-[var(--border)] bg-[var(--pm-surface-subtle)] px-1 text-[10px] text-[var(--muted-foreground)]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onDeployMigration}
            className="pm-btn-pill px-4 py-1.5 text-[12px]"
          >
            <GitBranch className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
            <span>Deploy Migration</span>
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
          aria-label="Prismadb studio navigation"
          className={`${
            mobileOpen ? "fixed inset-y-0 left-0 z-40 flex" : "hidden lg:flex"
          } w-[240px] shrink-0 flex-col border-r border-[var(--border)] bg-[var(--surface)] p-3`}
        >
          <div className="mb-3 flex items-center justify-between px-1.5 lg:hidden">
            <span className="pm-display text-[14px] text-[var(--foreground)]">
              {projectName}
            </span>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                toggleBtnRef.current?.focus();
              }}
              aria-label="Close studio navigation"
              className="rounded-full border border-[var(--border)] p-1 text-[var(--muted-foreground)]"
            >
              <X className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            </button>
          </div>

          <div className="mb-2 px-2.5 pm-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            Data Layer
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto" aria-label="Studio sections">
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
                  className={`flex w-full items-center justify-between rounded-[var(--radius-md)] px-2.5 py-2 text-[13px] transition-colors ${
                    active
                      ? "border border-[var(--pm-teal-border)] bg-[var(--pm-teal-wash)] font-semibold text-[var(--foreground)]"
                      : "border border-transparent text-[var(--muted-foreground)] hover:bg-[var(--pm-surface-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-[var(--primary)]" : "text-[var(--muted-foreground)]"
                      }`}
                      weight={active ? "fill" : "regular"}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </span>
                  {item.count !== undefined && (
                    <span className="pm-mono text-[11px] text-[var(--muted-foreground)]">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-3 border-t border-[var(--border)] pt-3">
            <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--pm-surface-subtle)] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[var(--foreground)]">
                  <HardDrives
                    className="h-3.5 w-3.5 text-[var(--highlight)]"
                    weight="regular"
                    aria-hidden="true"
                  />
                  <span>Edge Pooler</span>
                </span>
                <span className="pm-mono text-[10px] font-semibold text-[var(--primary)]">
                  TLS 1.3
                </span>
              </div>
              <p className="mt-1.5 text-[11.5px] leading-[1.45] text-[var(--muted-foreground)]">
                PostgreSQL 16 primary with zero-downtime advisory lock guards.
              </p>
            </div>
          </div>
        </aside>

        <main
          id="main-content"
          className="pm-drafting-grain min-w-0 flex-1 overflow-y-auto p-4 lg:p-6"
        >
          {children}
        </main>

        {inspector && (
          <aside
            aria-label="Schema model inspector"
            className="pm-card-settle hidden w-[320px] shrink-0 overflow-y-auto border-l border-[var(--border)] bg-[var(--surface)] p-4 xl:block"
          >
            {inspector}
          </aside>
        )}
      </div>
    </div>
  );
}
