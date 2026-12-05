"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  Code,
  Database,
  GitBranch,
  Globe,
  Lightning,
  MagnifyingGlass,
  Plugs,
  PlugsConnected,
  Plus,
  ShieldCheck,
  Stack,
  TerminalWindow,
} from "@phosphor-icons/react";
import { StatusBadge, type StepStatus } from "./StatusBadge";

export type ConnectorCategory = "Data" | "Repos" | "Messaging" | "Security";

export interface ToolConnector {
  id: string;
  name: string;
  category: ConnectorCategory;
  authMode: "OAuth 2.1" | "Scoped Key" | "mTLS";
  scope: string;
  p95Ms: number;
  status: StepStatus;
  bound: boolean;
  icon: "database" | "git" | "globe" | "code" | "stack" | "terminal" | "lightning" | "shield";
}

export interface ToolConnectorMatrixProps {
  connectors?: ToolConnector[];
  onToggleConnector?: (id: string, bound: boolean) => void;
}

const DEFAULT_CONNECTORS: ToolConnector[] = [
  {
    id: "arbor-crm",
    name: "Arbor CRM",
    category: "Data",
    authMode: "OAuth 2.1",
    scope: "read:accounts",
    p95Ms: 36,
    status: "running",
    bound: true,
    icon: "globe",
  },
  {
    id: "helios-sql",
    name: "Helios SQL",
    category: "Data",
    authMode: "mTLS",
    scope: "query:readonly",
    p95Ms: 44,
    status: "completed",
    bound: true,
    icon: "database",
  },
  {
    id: "kestrel-repo",
    name: "Kestrel Repo",
    category: "Repos",
    authMode: "OAuth 2.1",
    scope: "pull:diff",
    p95Ms: 52,
    status: "completed",
    bound: true,
    icon: "git",
  },
  {
    id: "vesper-docs",
    name: "Vesper Docs",
    category: "Data",
    authMode: "Scoped Key",
    scope: "search:kb",
    p95Ms: 29,
    status: "completed",
    bound: false,
    icon: "code",
  },
  {
    id: "meridian-queue",
    name: "Meridian Queue",
    category: "Messaging",
    authMode: "Scoped Key",
    scope: "emit:events",
    p95Ms: 19,
    status: "running",
    bound: true,
    icon: "lightning",
  },
  {
    id: "cinder-ledger",
    name: "Cinder Ledger",
    category: "Data",
    authMode: "mTLS",
    scope: "read:invoices",
    p95Ms: 61,
    status: "degraded",
    bound: false,
    icon: "stack",
  },
  {
    id: "northstar-shell",
    name: "Northstar Sandbox",
    category: "Repos",
    authMode: "mTLS",
    scope: "exec:isolated",
    p95Ms: 84,
    status: "queued",
    bound: false,
    icon: "terminal",
  },
  {
    id: "quarry-policy",
    name: "Quarry Policy Vault",
    category: "Security",
    authMode: "mTLS",
    scope: "verify:pii",
    p95Ms: 24,
    status: "running",
    bound: true,
    icon: "shield",
  },
];

const CATEGORIES: Array<"All" | ConnectorCategory> = [
  "All",
  "Data",
  "Repos",
  "Messaging",
  "Security",
];

/**
 * Orchestra multi-agent tool connector hub matrix.
 * Includes a DOM-first router-to-sandbox topology header with dedicated
 * .oc-trace-edge hairline gutter, category filters, search bar, and
 * interactive bind/unbind controls with tabular latency metrics.
 */
export function ToolConnectorMatrix({
  connectors: initialConnectors = DEFAULT_CONNECTORS,
  onToggleConnector,
}: ToolConnectorMatrixProps) {
  const [connectors, setConnectors] = useState<ToolConnector[]>(initialConnectors);
  const [category, setCategory] = useState<"All" | ConnectorCategory>("All");
  const [query, setQuery] = useState("");

  const boundCount = connectors.filter((c) => c.bound).length;
  const visible = connectors.filter((item) => {
    const matchesCat = category === "All" || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.scope.toLowerCase().includes(q) ||
      item.authMode.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const handleToggle = (id: string) => {
    setConnectors((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextBound = !item.bound;
        onToggleConnector?.(id, nextBound);
        return { ...item, bound: nextBound };
      })
    );
  };

  const renderIcon = (kind: ToolConnector["icon"]) => {
    switch (kind) {
      case "database":
        return Database;
      case "git":
        return GitBranch;
      case "globe":
        return Globe;
      case "code":
        return Code;
      case "stack":
        return Stack;
      case "terminal":
        return TerminalWindow;
      case "lightning":
        return Lightning;
      case "shield":
        return ShieldCheck;
    }
  };

  return (
    <section aria-label="Agent tool connector hub" className="space-y-4">
      <div className="oc-deck flex flex-col justify-between gap-4 p-4 md:flex-row md:items-center">
        <div className="space-y-1">
          <span className="oc-mono text-[10px] uppercase tracking-[0.1em] text-[var(--oc-ice-strong)]">
            Tool Action Registry
          </span>
          <h2 className="text-base font-medium tracking-[-0.015em] text-[var(--foreground)]">
            Bound Sandbox Connectors
          </h2>
          <p className="oc-mono text-xs tabular-nums text-[var(--muted-foreground)]">
            {boundCount} of {connectors.length} tools attached to active graph router
          </p>
        </div>

        <div
          role="group"
          aria-label={`Orchestrator router connected to ${boundCount} active tool endpoints`}
          className="flex flex-wrap items-center gap-2 sm:flex-nowrap"
        >
          <div
            className="flex items-center gap-2 rounded-[var(--radius)] border px-3 py-2"
            style={{
              backgroundColor: "var(--muted)",
              borderColor: "var(--oc-ice-border)",
            }}
          >
            <span
              className="relative inline-flex h-2 w-2 shrink-0 items-center justify-center"
              aria-hidden="true"
            >
              <span
                className="oc-node-ring absolute inset-0 rounded-full"
                style={{ backgroundColor: "var(--highlight)" }}
              />
              <span
                className="relative inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: "var(--highlight)" }}
              />
            </span>
            <span className="oc-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--foreground)]">
              ROUTER
            </span>
          </div>

          <div className="flex items-center gap-1 px-1" aria-hidden="true">
            <svg viewBox="0 0 40 8" className="h-2 w-10 shrink-0" focusable="false">
              <line x1="0" y1="4" x2="40" y2="4" stroke="var(--input)" strokeWidth="1.4" />
              <line
                x1="0"
                y1="4"
                x2="40"
                y2="4"
                stroke={boundCount > 0 ? "var(--highlight)" : "var(--accent)"}
                strokeWidth="2"
                className="oc-trace-edge"
              />
            </svg>
            <ArrowRight
              className="h-3 w-3 shrink-0"
              style={{
                color: boundCount > 0 ? "var(--oc-emerald-ink)" : "var(--oc-ice-strong)",
              }}
              weight="bold"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <div
              className="oc-mono inline-flex items-center gap-1.5 rounded-[var(--radius-xs)] border px-2.5 py-1.5 text-[11px] font-medium tabular-nums"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
                color: "var(--foreground)",
              }}
            >
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: "var(--accent)" }}
                aria-hidden="true"
              />
              <span>{boundCount} BOUND</span>
            </div>

            <div
              className="oc-mono inline-flex items-center gap-1.5 rounded-[var(--radius-xs)] border px-2.5 py-1.5 text-[11px] font-medium"
              style={{
                backgroundColor: "var(--oc-emerald-wash)",
                borderColor: "var(--oc-emerald-border)",
                color: "var(--oc-emerald-ink)",
              }}
            >
              <ShieldCheck className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
              <span>SANDBOX OK</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-1"
          role="tablist"
          aria-label="Connector categories"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`oc-mono rounded-[var(--radius)] border px-2.5 py-1 text-[11px] transition-colors ${
                  active
                    ? "border-[var(--oc-ice-border)] bg-[var(--oc-ice-wash)] text-[var(--foreground)] font-medium"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <MagnifyingGlass
            className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted-foreground)]"
            weight="regular"
            aria-hidden="true"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter connectors or scopes..."
            aria-label="Filter tool connectors"
            className="w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--surface)] py-1.5 pr-3 pl-8 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none focus:border-[var(--accent)]"
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="oc-deck px-6 py-10 text-center">
          <p className="oc-mono text-xs text-[var(--muted-foreground)]">
            No tool connectors match &ldquo;{query}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {visible.map((item) => {
            const Icon = renderIcon(item.icon);
            return (
              <article
                key={item.id}
                className="oc-deck flex flex-col justify-between gap-4 p-4 transition-colors"
                style={{
                  borderColor: item.bound ? "var(--oc-ice-border)" : "var(--border)",
                }}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] bg-[var(--muted)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" weight="regular" aria-hidden="true" />
                    </span>
                    <StatusBadge status={item.status} compact />
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-[var(--foreground)]">
                      {item.name}
                    </h3>
                    <div className="oc-mono mt-1 flex items-center gap-2 text-[11px] text-[var(--muted-foreground)]">
                      <span>{item.scope}</span>
                      <span>·</span>
                      <span>{item.authMode}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--border)] pt-3">
                  <span className="oc-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
                    p95 {item.p95Ms} ms
                  </span>
                  <button
                    type="button"
                    aria-pressed={item.bound}
                    onClick={() => handleToggle(item.id)}
                    className={`oc-mono inline-flex items-center gap-1 rounded-[var(--radius-xs)] border px-2 py-1 text-[11px] font-medium transition-colors ${
                      item.bound
                        ? "border-[var(--oc-emerald-border)] bg-[var(--oc-emerald-wash)] text-[var(--oc-emerald-ink)]"
                        : "border-[var(--input)] bg-[var(--secondary)] text-[var(--foreground)] hover:border-[var(--oc-ice-border)]"
                    }`}
                  >
                    {item.bound ? (
                      <>
                        <Check className="h-3 w-3" weight="bold" aria-hidden="true" />
                        <span>Bound</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3 w-3" weight="bold" aria-hidden="true" />
                        <span>Attach</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="flex items-center justify-between px-1 font-mono text-[11px] text-[var(--muted-foreground)]">
        <span className="inline-flex items-center gap-1.5">
          {boundCount > 0 ? (
            <PlugsConnected className="h-3.5 w-3.5 text-[var(--highlight)]" weight="regular" aria-hidden="true" />
          ) : (
            <Plugs className="h-3.5 w-3.5 text-[var(--muted-foreground)]" weight="regular" aria-hidden="true" />
          )}
          <span>Scoped sandbox execution enabled</span>
        </span>
        <span className="tabular-nums">{visible.length} shown</span>
      </div>
    </section>
  );
}
