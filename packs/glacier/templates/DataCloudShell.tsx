"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  ChartBar,
  Cloud,
  Cpu,
  Database,
  FileSql,
  GearSix,
  HardDrives,
  List,
  MagnifyingGlass,
  Plus,
  ShieldCheck,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type WarehouseStatus } from "./StatusBadge";

export interface GlacierNavItem {
  id: string;
  label: string;
  count?: number;
}

export interface DataCloudShellProps {
  accountName?: string;
  activeWarehouse?: string;
  role?: "ACCOUNTADMIN" | "ANALYST";
  region?: "us-east-1" | "eu-west-1";
  clusterStatus?: WarehouseStatus;
  creditsUsed?: number;
  creditLimit?: number;
  navItems?: GlacierNavItem[];
  activeNav?: string;
  onSelectNav?: (id: string) => void;
  onRoleChange?: (role: "ACCOUNTADMIN" | "ANALYST") => void;
  onRegionChange?: (region: "us-east-1" | "eu-west-1") => void;
  onOpenCommand?: () => void;
  onNewWorksheet?: () => void;
  inspector?: ReactNode;
  children: ReactNode;
}

const DEFAULT_NAV: GlacierNavItem[] = [
  { id: "warehouses", label: "Warehouses", count: 6 },
  { id: "worksheets", label: "SQL Worksheets", count: 14 },
  { id: "databases", label: "Databases", count: 9 },
  { id: "cost", label: "Cost & Credits" },
  { id: "governance", label: "Roles & Grants" },
  { id: "settings", label: "Settings" },
];

/**
 * Glacier primary enterprise data cloud workspace shell.
 * Pairs a crisp top control bar with a collapsible cool ice-grey navigation rail,
 * animated sidebar credit budget meter (credit-meter-fill), mobile dialog drawer
 * with Escape focus restoration, independently scrollable main pane, and right inspector.
 */
export function DataCloudShell({
  accountName = "Northstar Cloud",
  activeWarehouse = "ANALYTICS_WH · MEDIUM",
  role = "ACCOUNTADMIN",
  region = "us-east-1",
  clusterStatus = "running",
  creditsUsed = 4820,
  creditLimit = 6000,
  navItems = DEFAULT_NAV,
  activeNav = "warehouses",
  onSelectNav,
  onRoleChange,
  onRegionChange,
  onOpenCommand,
  onNewWorksheet,
  inspector,
  children,
}: DataCloudShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  const pct = Math.min(100, Math.max(0, Math.round((creditsUsed / Math.max(1, creditLimit)) * 100)));
  const meterColor =
    pct >= 95
      ? "var(--destructive)"
      : pct >= 80
        ? "var(--warning)"
        : "var(--primary)";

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
    if (id === "warehouses") return Cpu;
    if (id === "worksheets") return FileSql;
    if (id === "databases") return Database;
    if (id === "cost") return ChartBar;
    if (id === "governance") return ShieldCheck;
    if (id === "settings") return GearSix;
    return HardDrives;
  };

  return (
    <div className="gl-root flex min-h-[640px] flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[var(--primary-foreground)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-20 flex h-[54px] shrink-0 items-center justify-between gap-3 border-b border-[var(--input)] bg-[var(--background)] px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle data cloud navigation"
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:bg-[var(--secondary)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" weight="regular" aria-hidden="true" />
            ) : (
              <List className="h-4 w-4" weight="regular" aria-hidden="true" />
            )}
          </button>

          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius)] bg-[var(--primary)] text-[var(--primary-foreground)]">
            <Database className="h-4 w-4" weight="bold" aria-hidden="true" />
          </span>

          <span className="gl-display truncate text-[15px] font-bold text-[var(--foreground)]">
            {accountName}
          </span>

          <span className="hidden text-[var(--muted-foreground)] sm:inline" aria-hidden="true">
            /
          </span>

          <span className="gl-mono hidden truncate text-[12px] text-[var(--gl-sky-ink)] sm:inline">
            {activeWarehouse}
          </span>

          <div className="hidden md:inline-flex">
            <StatusBadge status={clusterStatus} compact />
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label="Cloud region"
            className="hidden items-center rounded-full border border-[var(--border)] bg-[var(--surface)] p-0.5 xl:inline-flex"
          >
            {(["us-east-1", "eu-west-1"] as const).map((reg) => {
              const selected = region === reg;
              return (
                <button
                  key={reg}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onRegionChange?.(reg)}
                  className={`gl-mono inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] transition-colors ${
                    selected
                      ? "bg-[var(--card)] font-semibold text-[var(--gl-sky-ink)] shadow-xs"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <Cloud className="h-3 w-3" weight="regular" aria-hidden="true" />
                  <span>{reg}</span>
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Active warehouse role"
            className="hidden items-center rounded-full border border-[var(--border)] bg-[var(--surface)] p-0.5 sm:inline-flex"
          >
            {(["ACCOUNTADMIN", "ANALYST"] as const).map((itemRole) => {
              const selected = role === itemRole;
              return (
                <button
                  key={itemRole}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onRoleChange?.(itemRole)}
                  className={`gl-mono rounded-full px-2.5 py-0.5 text-[10px] transition-colors ${
                    selected
                      ? "bg-[var(--primary)] font-semibold text-[var(--primary-foreground)]"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {itemRole === "ACCOUNTADMIN" ? "ADMIN" : "ANALYST"}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open Glacier command palette"
            className="gl-mono inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[11px] text-[var(--muted-foreground)] transition-colors hover:border-[var(--input)] hover:text-[var(--foreground)]"
          >
            <MagnifyingGlass className="h-3.5 w-3.5 text-[var(--gl-sky-ink)]" weight="regular" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--card)] px-1 text-[10px]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onNewWorksheet}
            className="gl-btn-primary gl-pill-lift px-4 py-2 text-[11px] uppercase"
          >
            <Plus className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
            <span>New Worksheet</span>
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
          aria-label="Glacier workspace navigation"
          className={`${
            mobileOpen ? "fixed inset-y-0 left-0 z-40 flex" : "hidden lg:flex"
          } w-[244px] shrink-0 flex-col border-r border-[var(--border)] bg-[var(--app-bg)] p-3`}
        >
          <div className="mb-3 flex items-center justify-between px-1.5 lg:hidden">
            <span className="gl-display text-[14px] font-bold text-[var(--foreground)]">
              {accountName}
            </span>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                toggleBtnRef.current?.focus();
              }}
              aria-label="Close workspace navigation"
              className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-1 text-[var(--muted-foreground)]"
            >
              <X className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            </button>
          </div>

          <div className="mb-2 px-2 gl-display text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            Data Cloud
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto" aria-label="Workspace sections">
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
                  className={`relative flex w-full items-center justify-between rounded-[var(--radius)] px-3 py-2 text-[13px] transition-colors ${
                    active
                      ? "border border-[var(--border)] bg-[var(--card)] font-semibold text-[var(--foreground)]"
                      : "border border-transparent text-[var(--muted-foreground)] hover:bg-[var(--gl-surface-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {active && (
                    <span
                      className="gl-tab-snap absolute inset-y-1.5 left-0 w-0.5 rounded-[var(--radius-xs)] bg-[var(--primary)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="flex items-center gap-2.5 pl-0.5">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-[var(--gl-sky-ink)]" : "text-[var(--muted-foreground)]"
                      }`}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </span>
                  {item.count !== undefined && (
                    <span className="gl-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Monthly Credit Budget Meter Card */}
          <div className="mt-3 border-t border-[var(--border)] pt-3">
            <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="gl-display text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--foreground)]">
                  Credit Monitor
                </span>
                <span className="gl-mono text-[11px] font-semibold text-[var(--gl-sky-ink)]">
                  {pct}%
                </span>
              </div>
              <div
                role="progressbar"
                aria-label="Monthly account credit utilization"
                aria-valuenow={pct}
                aria-valuemin={0}
                aria-valuemax={100}
                className="gl-meter-track mt-2 h-2 w-full"
              >
                <div
                  className="gl-meter-fill h-full rounded-full"
                  style={
                    {
                      width: `${pct}%`,
                      backgroundColor: meterColor,
                    } as CSSProperties
                  }
                />
              </div>
              <div className="gl-mono mt-2 flex items-center justify-between text-[11px] text-[var(--muted-foreground)]">
                <span>{creditsUsed.toLocaleString()} cr</span>
                <span>/ {creditLimit.toLocaleString()} cap</span>
              </div>
            </div>
          </div>
        </aside>

        <main id="main-content" className="min-w-0 flex-1 overflow-y-auto bg-[var(--surface)] p-4 lg:p-6">
          {children}
        </main>

        {inspector && (
          <aside
            aria-label="Warehouse detail inspector"
            className="gl-row-fade hidden w-[320px] shrink-0 overflow-y-auto border-l border-[var(--border)] bg-[var(--card)] xl:block"
          >
            {inspector}
          </aside>
        )}
      </div>
    </div>
  );
}
