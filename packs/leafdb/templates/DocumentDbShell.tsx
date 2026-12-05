"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BracketsCurly,
  Database,
  FlowArrow,
  GearSix,
  HardDrives,
  Leaf,
  List,
  MagnifyingGlass,
  Plus,
  ShieldCheck,
  Sparkle,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type ClusterStatus } from "./StatusBadge";

export interface LeafdbNavItem {
  id: string;
  label: string;
  count?: number;
}

export interface DocumentDbShellProps {
  clusterName?: string;
  activeNamespace?: string;
  deploymentTier?: "dedicated" | "serverless";
  clusterStatus?: ClusterStatus;
  topologySummary?: string;
  strictValidation?: boolean;
  navItems?: LeafdbNavItem[];
  activeNav?: string;
  onSelectNav?: (id: string) => void;
  onTierChange?: (tier: "dedicated" | "serverless") => void;
  onOpenCommand?: () => void;
  onDeployShard?: () => void;
  inspector?: ReactNode;
  children: ReactNode;
}

const DEFAULT_NAV: LeafdbNavItem[] = [
  { id: "collections", label: "Collections", count: 14 },
  { id: "pipelines", label: "Aggregations", count: 9 },
  { id: "vectors", label: "Vector Indexes", count: 6 },
  { id: "topology", label: "Shard Topology", count: 3 },
  { id: "security", label: "Access & VPC" },
  { id: "settings", label: "Cluster Settings" },
];

/**
 * Leafdb primary document database studio shell.
 * Combines a deep evergreen-slate top chrome bar with a collapsible navigation rail,
 * mobile dialog drawer with Escape focus restoration, skip-to-content link,
 * independently scrollable main workbench, and optional right document inspector.
 */
export function DocumentDbShell({
  clusterName = "Northstar Cluster 01",
  activeNamespace = "northstar_prod.catalog_vectors",
  deploymentTier = "dedicated",
  clusterStatus = "healthy",
  topologySummary = "3 shards · 9 replicas · us-east-1",
  strictValidation = true,
  navItems = DEFAULT_NAV,
  activeNav = "pipelines",
  onSelectNav,
  onTierChange,
  onOpenCommand,
  onDeployShard,
  inspector,
  children,
}: DocumentDbShellProps) {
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
    if (id === "collections") return BracketsCurly;
    if (id === "pipelines") return FlowArrow;
    if (id === "vectors") return Sparkle;
    if (id === "topology") return HardDrives;
    if (id === "security") return ShieldCheck;
    if (id === "settings") return GearSix;
    return Database;
  };

  return (
    <div className="lf-root flex min-h-[640px] flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-[var(--primary)] focus:px-3.5 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="lf-chrome sticky top-0 z-20 flex h-[52px] shrink-0 items-center justify-between gap-3 px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle studio navigation"
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--lf-chrome-border)] text-[var(--lf-chrome-ink)] transition-opacity hover:opacity-80 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" weight="regular" aria-hidden="true" />
            ) : (
              <List className="h-4 w-4" weight="regular" aria-hidden="true" />
            )}
          </button>

          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--primary)] text-[var(--primary-foreground)]">
            <Leaf className="h-4 w-4" weight="fill" aria-hidden="true" />
          </span>

          <span className="truncate text-[13px] font-semibold tracking-[-0.01em] text-[var(--lf-chrome-ink)]">
            {clusterName}
          </span>

          <span className="hidden text-[var(--lf-chrome-muted)] sm:inline" aria-hidden="true">
            /
          </span>

          <span className="lf-mono hidden truncate text-[12px] text-[var(--lf-chrome-muted)] sm:inline">
            {activeNamespace}
          </span>

          <div className="hidden md:inline-flex">
            <StatusBadge status={clusterStatus} compact />
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="lf-mono hidden text-[11px] text-[var(--lf-chrome-muted)] xl:inline">
            {topologySummary}
          </span>

          <div
            role="group"
            aria-label="Deployment tier"
            className="hidden items-center rounded-full border border-[var(--lf-chrome-border)] p-0.5 sm:inline-flex"
          >
            {(
              [
                { id: "dedicated", label: "M40" },
                { id: "serverless", label: "Flex" },
              ] as const
            ).map((tier) => {
              const selected = deploymentTier === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onTierChange?.(tier.id)}
                  className={`lf-mono rounded-full px-2.5 py-0.5 text-[10px] transition-colors ${
                    selected
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold"
                      : "text-[var(--lf-chrome-muted)] hover:text-[var(--lf-chrome-ink)]"
                  }`}
                >
                  {tier.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open Leafdb command palette"
            className="lf-mono inline-flex items-center gap-1.5 rounded-full border border-[var(--lf-chrome-border)] px-3 py-1 text-[11px] text-[var(--lf-chrome-muted)] transition-colors hover:text-[var(--lf-chrome-ink)]"
          >
            <MagnifyingGlass className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            <span className="hidden sm:inline">Jump</span>
            <kbd className="rounded-[var(--radius-xs)] border border-[var(--lf-chrome-border)] px-1 text-[10px]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onDeployShard}
            className="lf-btn-primary px-3.5 py-1.5 text-[12px]"
          >
            <Plus className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
            <span>Deploy Shard</span>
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
          aria-label="Leafdb studio navigation"
          className={`${
            mobileOpen ? "lf-drawer-slide fixed inset-y-0 left-0 z-40 flex" : "hidden lg:flex"
          } w-[240px] shrink-0 flex-col border-r border-[var(--border)] bg-[var(--app-bg)] p-3`}
        >
          <div className="mb-3 flex items-center justify-between px-1.5 lg:hidden">
            <span className="text-[13px] font-semibold text-[var(--foreground)]">
              {clusterName}
            </span>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                toggleBtnRef.current?.focus();
              }}
              aria-label="Close studio navigation"
              className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] p-1 text-[var(--muted-foreground)]"
            >
              <X className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            </button>
          </div>

          <div className="mb-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 sm:hidden">
            <div className="flex items-center justify-between gap-2">
              <span className="lf-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                Tier
              </span>
              <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--lf-gutter)] p-0.5">
                {(
                  [
                    { id: "dedicated", label: "M40" },
                    { id: "serverless", label: "Flex" },
                  ] as const
                ).map((tier) => {
                  const selected = deploymentTier === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => onTierChange?.(tier.id)}
                      className={`lf-mono rounded-full px-2 py-0.5 text-[10px] ${
                        selected
                          ? "bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold"
                          : "text-[var(--muted-foreground)]"
                      }`}
                    >
                      {tier.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lf-mono mb-1.5 px-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            Document Engine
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
                  className={`relative flex w-full items-center justify-between rounded-[var(--radius-sm)] px-2.5 py-2 text-[13px] transition-colors ${
                    active
                      ? "border border-[var(--border)] bg-[var(--surface)] font-medium text-[var(--foreground)]"
                      : "border border-transparent text-[var(--muted-foreground)] hover:bg-[var(--lf-surface-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {active && (
                    <span
                      className="absolute inset-y-1.5 left-0 w-0.5 rounded-full bg-[var(--accent)]"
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
                    <span className="lf-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-3 border-t border-[var(--border)] pt-3">
            <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-[var(--foreground)]">Schema Guard</span>
                <span
                  className="lf-mono rounded-full px-2 py-0.5 text-[10px] font-semibold"
                  style={{
                    backgroundColor: "var(--highlight)",
                    color: "var(--highlight-foreground)",
                  }}
                >
                  {strictValidation ? "STRICT JSON" : "FLEXIBLE"}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] leading-[1.45] text-[var(--muted-foreground)]">
                {strictValidation
                  ? "JSON Schema draft-2020 enforced before shard write ack."
                  : "Dynamic document fields permitted across collections."}
              </p>
            </div>
          </div>
        </aside>

        <main id="main-content" className="min-w-0 flex-1 overflow-y-auto p-4 lg:p-5">
          {children}
        </main>

        {inspector && (
          <aside
            aria-label="Document inspector"
            className="lf-drawer-slide hidden w-[340px] shrink-0 overflow-y-auto border-l border-[var(--border)] bg-[var(--surface)] xl:block"
          >
            {inspector}
          </aside>
        )}
      </div>
    </div>
  );
}
