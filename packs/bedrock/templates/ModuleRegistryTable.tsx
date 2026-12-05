"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle,
  Code,
  MagnifyingGlass,
  Warning,
  X,
} from "@phosphor-icons/react";

export interface WorkspaceStateEntry {
  serial: string;
  workspace: string;
  modulePath: string;
  provider: "kestrel-cloud" | "northstar-edge" | "vesper-net";
  resources: number;
  status: "converged" | "drifted" | "planned";
  updatedAt: string;
  stateJson: string;
}

export interface ModuleRegistryTableProps {
  entries?: WorkspaceStateEntry[];
  strictDriftAlerts?: boolean;
}

const DEFAULT_ENTRIES: WorkspaceStateEntry[] = [
  {
    serial: "ST-884",
    workspace: "kestrel-prod-net",
    modulePath: "registry/kestrel/vpc-mesh@4.2.0",
    provider: "kestrel-cloud",
    resources: 412,
    status: "planned",
    updatedAt: "6m ago",
    stateJson: '{\n  "serial": 884,\n  "workspace": "kestrel-prod-net",\n  "managed_resources": 412,\n  "drift_detected": false\n}',
  },
  {
    serial: "ST-883",
    workspace: "northstar-core-k8s",
    modulePath: "registry/northstar/cluster-pool@3.9.1",
    provider: "northstar-edge",
    resources: 518,
    status: "converged",
    updatedAt: "24m ago",
    stateJson: '{\n  "serial": 883,\n  "workspace": "northstar-core-k8s",\n  "managed_resources": 518,\n  "drift_detected": false\n}',
  },
  {
    serial: "ST-882",
    workspace: "vesper-edge-iam",
    modulePath: "registry/vesper/zero-trust-iam@2.4.0",
    provider: "vesper-net",
    resources: 318,
    status: "drifted",
    updatedAt: "1h ago",
    stateJson: '{\n  "serial": 882,\n  "workspace": "vesper-edge-iam",\n  "managed_resources": 318,\n  "drift_detected": true\n}',
  },
];

/**
 * Bedrock searchable multi-cloud workspace state & module registry table
 * with provider filter tabs and rigid-slide JSON state inspector.
 */
export function ModuleRegistryTable({
  entries = DEFAULT_ENTRIES,
  strictDriftAlerts = false,
}: ModuleRegistryTableProps) {
  const [query, setQuery] = useState("");
  const [providerFilter, setProviderFilter] = useState<string>("all");
  const [selectedSerial, setSelectedSerial] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((entry) => {
      if (providerFilter !== "all" && entry.provider !== providerFilter) return false;
      if (!q) return true;
      return (
        entry.serial.toLowerCase().includes(q) ||
        entry.workspace.toLowerCase().includes(q) ||
        entry.modulePath.toLowerCase().includes(q)
      );
    });
  }, [entries, query, providerFilter]);

  const inspected = entries.find((e) => e.serial === selectedSerial) ?? null;

  return (
    <div className="bd-tile rounded-none">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <div className="flex flex-1 items-center gap-2 border-b border-[var(--input)] bg-[var(--background)] px-2.5 py-1.5 min-w-[200px]">
          <MagnifyingGlass size={14} weight="bold" className="text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search serial, workspace, or module..."
            aria-label="Filter workspace state entries"
            className="w-full bg-transparent text-[12.5px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {["all", "kestrel-cloud", "northstar-edge", "vesper-net"].map((prov) => (
            <button
              key={prov}
              type="button"
              onClick={() => setProviderFilter(prov)}
              className={`bd-mono rounded-none border px-2.5 py-1 text-[11px] font-medium ${
                providerFilter === prov
                  ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                  : "border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--bd-surface-hover)]"
              }`}
            >
              {prov === "all" ? "All Providers" : prov}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-8 text-center text-[13px] text-[var(--muted-foreground)]">
          <p className="font-semibold text-[var(--foreground)]">No state ledgers match your filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setProviderFilter("all");
            }}
            className="bd-btn-primary mt-3 px-3 py-1.5 text-[12px]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface)] text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--muted-foreground)]">
                <th scope="col" className="px-4 py-2.5">Serial</th>
                <th scope="col" className="px-4 py-2.5">Workspace &amp; Module</th>
                <th scope="col" className="px-4 py-2.5">Provider</th>
                <th scope="col" className="px-4 py-2.5 text-right">Resources</th>
                <th scope="col" className="px-4 py-2.5">Status</th>
                <th scope="col" className="px-4 py-2.5 text-right">State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {filtered.map((entry) => (
                <tr key={entry.serial} className="hover:bg-[var(--surface)]">
                  <td className="bd-mono px-4 py-3 font-semibold text-[var(--foreground)]">
                    {entry.serial}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-[var(--foreground)]">{entry.workspace}</div>
                    <div className="bd-mono text-[11px] text-[var(--muted-foreground)]">
                      {entry.modulePath}
                    </div>
                  </td>
                  <td className="bd-mono px-4 py-3 text-[12px] text-[var(--muted-foreground)]">
                    {entry.provider}
                  </td>
                  <td className="bd-mono px-4 py-3 text-right font-semibold">
                    {entry.resources.toLocaleString("en-US")}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="bd-mono inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-semibold"
                      style={
                        entry.status === "converged"
                          ? {
                              backgroundColor: "var(--bd-add-wash)",
                              borderColor: "var(--bd-add-border)",
                              color: "var(--success)",
                            }
                          : entry.status === "drifted"
                            ? {
                                backgroundColor: strictDriftAlerts
                                  ? "var(--bd-destroy-wash)"
                                  : "var(--bd-change-wash)",
                                borderColor: strictDriftAlerts
                                  ? "var(--bd-destroy-border)"
                                  : "var(--bd-change-border)",
                                color: strictDriftAlerts ? "var(--destructive)" : "var(--warning)",
                              }
                            : {
                                backgroundColor: "var(--bd-blue-wash)",
                                borderColor: "var(--bd-blue-border)",
                                color: "var(--bd-link)",
                              }
                      }
                    >
                      {entry.status === "converged" ? (
                        <CheckCircle size={12} weight="fill" aria-hidden="true" />
                      ) : (
                        <Warning size={12} weight="fill" aria-hidden="true" />
                      )}
                      <span>{entry.status.toUpperCase()}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedSerial(entry.serial)}
                      className="bd-btn-tertiary px-2.5 py-1 text-[11px]"
                    >
                      <Code size={12} weight="bold" aria-hidden="true" />
                      <span>JSON</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {inspected && (
        <div
          className="bd-drawer-slide border-t border-[var(--primary)] bg-[var(--bd-carbon)] p-4 text-[var(--bd-carbon-ink)]"
          role="region"
          aria-label={`State JSON for ${inspected.workspace}`}
        >
          <div className="flex items-center justify-between gap-2 pb-2">
            <span className="bd-mono text-[12px] font-semibold">
              {inspected.serial} :: {inspected.workspace}
            </span>
            <button
              type="button"
              onClick={() => setSelectedSerial(null)}
              aria-label="Close JSON inspector"
              className="inline-flex h-7 w-7 items-center justify-center rounded-none border border-[var(--bd-border-strong)] text-[var(--bd-carbon-ink)]"
            >
              <X size={13} weight="bold" aria-hidden="true" />
            </button>
          </div>
          <pre className="bd-mono overflow-x-auto bg-[var(--bd-carbon-surface)] p-3 text-[12px]">
            {inspected.stateJson}
          </pre>
        </div>
      )}
    </div>
  );
}
