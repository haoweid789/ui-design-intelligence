"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowsClockwise,
  CheckCircle,
  GitDiff,
  ShieldCheck,
  Warning,
} from "@phosphor-icons/react";

export interface PlanResourceChange {
  id: string;
  action: "add" | "change" | "destroy";
  address: string;
  moduleTitle: string;
  provider: string;
  attributeDiff: string;
  drifted?: boolean;
}

export interface StatePlanDiffPanelProps {
  runId?: string;
  workspace?: string;
  showResourceAddresses?: boolean;
  strictDriftAlerts?: boolean;
  initialChanges?: PlanResourceChange[];
  onApprovePlan?: (appliedCount: number) => void;
  onDriftDetected?: (driftedCount: number) => void;
}

const DEFAULT_CHANGES: PlanResourceChange[] = [
  {
    id: "res-1",
    action: "add",
    address: "module.vpc.net_subnet.private_edge[0]",
    moduleTitle: "Private Edge Subnet AZ-1",
    provider: "kestrel-cloud",
    attributeDiff: 'cidr_block = "10.42.16.0/20" (forces create)',
  },
  {
    id: "res-2",
    action: "add",
    address: "module.vpc.net_subnet.private_edge[1]",
    moduleTitle: "Private Edge Subnet AZ-2",
    provider: "kestrel-cloud",
    attributeDiff: 'cidr_block = "10.42.32.0/20" (forces create)',
  },
  {
    id: "res-3",
    action: "add",
    address: "module.mesh.lb_listener.tls_v13",
    moduleTitle: "TLS 1.3 Mesh Listener",
    provider: "northstar-edge",
    attributeDiff: 'protocol = "TLS_1_3_STRICT", port = 443',
  },
  {
    id: "res-4",
    action: "add",
    address: "module.policy.iam_binding.readonly_audit",
    moduleTitle: "Read-Only Audit Binding",
    provider: "vesper-net",
    attributeDiff: 'principal = "svc-audit@kestrel.example.com"',
  },
  {
    id: "res-5",
    action: "change",
    address: "module.k8s.node_pool.compute_core",
    moduleTitle: "Core Compute Node Pool",
    provider: "kestrel-cloud",
    attributeDiff: "min_nodes: 6 -> 8 (in-place scale)",
  },
  {
    id: "res-6",
    action: "change",
    address: "module.firewall.rule_set.ingress_api",
    moduleTitle: "API Ingress Rule Set",
    provider: "vesper-net",
    attributeDiff: "rate_limit_rps: 25000 -> 40000",
  },
];

/**
 * Bedrock declarative infrastructure-as-code plan diff workbench (+add / ~change / -destroy).
 * Renders inside an inverted dark carbon panel with animated plan bars, live Approve Plan
 * and Drift Check controls, and offscreen animation pause.
 */
export function StatePlanDiffPanel({
  runId = "run-9418",
  workspace = "kestrel-prod-net",
  showResourceAddresses = true,
  strictDriftAlerts = true,
  initialChanges = DEFAULT_CHANGES,
  onApprovePlan,
  onDriftDetected,
}: StatePlanDiffPanelProps) {
  const [changes, setChanges] = useState<PlanResourceChange[]>(initialChanges);
  const [applied, setApplied] = useState(false);
  const [driftEpoch, setDriftEpoch] = useState(0);
  const [offscreen, setOffscreen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = panelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setOffscreen(!entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const addCount = applied ? 0 : changes.filter((c) => c.action === "add").length;
  const changeCount = applied ? 0 : changes.filter((c) => c.action === "change").length;
  const destroyCount = applied ? 0 : changes.filter((c) => c.action === "destroy").length;
  const driftedCount = changes.filter((c) => c.drifted).length;
  const totalOps = Math.max(1, addCount + changeCount + destroyCount);

  function handleApprove() {
    setApplied(true);
    onApprovePlan?.(changes.length);
  }

  function handleDriftCheck() {
    setApplied(false);
    setDriftEpoch((n) => n + 1);
    setChanges((prev) =>
      prev.map((item, idx) =>
        idx === prev.length - 1
          ? {
              ...item,
              drifted: true,
              attributeDiff: "rate_limit_rps: 40000 (live drift: 32000 detected)",
            }
          : item,
      ),
    );
    onDriftDetected?.(1);
  }

  return (
    <section
      ref={panelRef}
      data-offscreen={offscreen ? "true" : "false"}
      aria-label={`Declarative plan diff for ${workspace}`}
      className="bd-carbon-panel rounded-none"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--bd-border-carbon)] px-4 py-3">
        <div className="bd-mono flex items-center gap-2 text-[12px] font-semibold">
          <span className="bd-status-pulse inline-block h-2 w-2 bg-[var(--bd-blue)]" aria-hidden="true" />
          <GitDiff size={14} weight="bold" aria-hidden="true" />
          <span>{runId} :: {workspace}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDriftCheck}
            className="inline-flex h-8 items-center gap-1.5 rounded-none border border-[var(--bd-border-strong)] bg-[var(--bd-carbon-surface)] px-3 text-[12px] font-medium text-[var(--bd-carbon-ink)] hover:border-[var(--primary)]"
          >
            <ArrowsClockwise size={13} weight="bold" aria-hidden="true" />
            <span>Drift Check</span>
          </button>

          <button
            type="button"
            onClick={handleApprove}
            disabled={applied}
            className="bd-btn-primary h-8 px-3 text-[12px] disabled:opacity-50"
          >
            {applied ? (
              <>
                <CheckCircle size={13} weight="fill" aria-hidden="true" />
                <span>Converged</span>
              </>
            ) : (
              <>
                <ShieldCheck size={13} weight="bold" aria-hidden="true" />
                <span>Approve Plan</span>
              </>
            )}
          </button>
        </div>
      </div>

      {strictDriftAlerts && driftedCount > 0 && !applied && (
        <div
          role="alert"
          className="bd-mono flex items-center gap-2 border-b border-[var(--bd-change-border)] px-4 py-2 text-[11.5px]"
          style={{
            backgroundColor: "var(--bd-change-wash)",
            color: "var(--warning)",
          }}
        >
          <Warning size={14} weight="fill" aria-hidden="true" />
          <span>
            DRIFT ALERT :: {driftedCount} resource attribute diverged out-of-band. Re-apply plan to reconcile.
          </span>
        </div>
      )}

      <div className="border-b border-[var(--bd-border-carbon)] px-4 py-3">
        <div className="bd-mono flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <div className="flex flex-wrap items-center gap-4 font-semibold">
            <span style={{ color: "var(--success)" }}>+{addCount} add</span>
            <span style={{ color: "var(--warning)" }}>~{changeCount} change</span>
            <span style={{ color: "var(--destructive)" }}>-{destroyCount} destroy</span>
          </div>
          <span className="text-[11px] opacity-80">
            {applied ? "State converged · 0 pending" : "Policy guardrails: PASSED"}
          </span>
        </div>

        <div className="mt-2.5 flex h-2 w-full bg-[var(--bd-carbon-surface)]" aria-hidden="true">
          {!applied && addCount > 0 && (
            <div
              key={`add-${driftEpoch}-${addCount}`}
              className="bd-plan-bar h-full"
              style={{
                width: `${(addCount / totalOps) * 100}%`,
                backgroundColor: "var(--success)",
              }}
            />
          )}
          {!applied && changeCount > 0 && (
            <div
              key={`chg-${driftEpoch}-${changeCount}`}
              className="bd-plan-bar h-full"
              style={{
                width: `${(changeCount / totalOps) * 100}%`,
                backgroundColor: "var(--warning)",
              }}
            />
          )}
          {!applied && destroyCount > 0 && (
            <div
              key={`dst-${driftEpoch}-${destroyCount}`}
              className="bd-plan-bar h-full"
              style={{
                width: `${(destroyCount / totalOps) * 100}%`,
                backgroundColor: "var(--destructive)",
              }}
            />
          )}
        </div>
      </div>

      <div className="divide-y divide-[var(--bd-border-carbon)]">
        {changes.map((item, idx) => {
          const symbol = item.action === "add" ? "+" : item.action === "change" ? "~" : "-";
          const symbolColor =
            item.action === "add"
              ? "var(--success)"
              : item.action === "change"
                ? "var(--warning)"
                : "var(--destructive)";
          return (
            <div
              key={item.id}
              className="bd-tile-snap flex flex-col gap-1 px-4 py-2.5 text-[12px]"
              style={{ ["--bd-stagger" as string]: `${Math.min(idx * 20, 140)}ms` }}
            >
              <div className="bd-mono flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-semibold">
                  <span style={{ color: applied ? "var(--success)" : symbolColor }}>
                    {applied ? "✓" : symbol}
                  </span>
                  <span>{showResourceAddresses ? item.address : item.moduleTitle}</span>
                </span>
                <span className="text-[11px] opacity-75">{item.provider}</span>
              </div>
              <div className="bd-mono pl-5 text-[11px] opacity-80">{item.attributeDiff}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
