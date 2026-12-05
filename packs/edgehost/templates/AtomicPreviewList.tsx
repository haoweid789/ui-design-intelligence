"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowClockwise,
  ArrowUpRight,
  Check,
  CloudArrowUp,
  Copy,
  Funnel,
  GitBranch,
  LinkSimple,
  MagnifyingGlass,
  RocketLaunch,
} from "@phosphor-icons/react";
import { StatusBadge, type DeployStatusTone } from "./StatusBadge";

export type DeployEnvironment = "production" | "preview";

export interface AtomicDeployment {
  id: string;
  commitSha: string;
  commitMessage: string;
  branch: string;
  environment: DeployEnvironment;
  status: DeployStatusTone;
  previewUrl: string;
  regionCluster: string;
  durationSec: number;
  createdAgo: string;
}

const INITIAL_DEPLOYMENTS: AtomicDeployment[] = [
  {
    id: "deploy-48a9c1",
    commitSha: "8f2e41b",
    commitMessage: "feat(edge): stream localized pricing headers from iad1",
    branch: "main",
    environment: "production",
    status: "ready",
    previewUrl: "https://deploy-48a9c1--northstar.edge.example.com",
    regionCluster: "iad1 · 38 PoPs",
    durationSec: 14.2,
    createdAgo: "4m ago",
  },
  {
    id: "deploy-48a9b4",
    commitSha: "c19d04a",
    commitMessage: "feat(checkout): add atomic preview banner for canary QA",
    branch: "feat/canary-header",
    environment: "preview",
    status: "preview",
    previewUrl: "https://deploy-48a9b4--northstar.edge.example.com",
    regionCluster: "fra1 · 38 PoPs",
    durationSec: 11.8,
    createdAgo: "26m ago",
  },
  {
    id: "deploy-48a98f",
    commitSha: "5a7c90e",
    commitMessage: "perf(assets): enable stale-while-revalidate on edge fonts",
    branch: "main",
    environment: "production",
    status: "ready",
    previewUrl: "https://deploy-48a98f--northstar.edge.example.com",
    regionCluster: "sin1 · 38 PoPs",
    durationSec: 13.5,
    createdAgo: "2h ago",
  },
  {
    id: "deploy-48a952",
    commitSha: "e30b77c",
    commitMessage: "fix(edge-auth): verify JWT issuer clock skew tolerance",
    branch: "fix/jwt-skew",
    environment: "preview",
    status: "failed",
    previewUrl: "https://deploy-48a952--northstar.edge.example.com",
    regionCluster: "sfo1 · build-04",
    durationSec: 6.4,
    createdAgo: "5h ago",
  },
];

type FilterTab = "all" | "production" | "preview" | "failed";

export interface AtomicPreviewListProps {
  deployments?: AtomicDeployment[];
  autoPreviewUrls?: boolean;
  onPromote?: (deployment: AtomicDeployment) => void;
}

/**
 * Pure white 1rem rounded Edgehost deployment stage displaying immutable atomic preview URLs,
 * segmented environment filter rail, live simulated build progress sweeps, safe clipboard URL copy,
 * instant production promotion/rollback, and an accessible empty-filter reset state.
 */
export function AtomicPreviewList({
  deployments = INITIAL_DEPLOYMENTS,
  autoPreviewUrls = true,
  onPromote,
}: AtomicPreviewListProps) {
  const [items, setItems] = useState<AtomicDeployment[]>(deployments);
  const [filter, setFilter] = useState<FilterTab>("all");
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string>("");
  const [deployPulse, setDeployPulse] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timerId of timers) {
        window.clearTimeout(timerId);
      }
    };
  }, []);

  const filtered = items.filter((item) => {
    const matchesTab =
      filter === "all"
        ? true
        : filter === "failed"
          ? item.status === "failed"
          : item.environment === filter;
    const haystack = `${item.id} ${item.commitSha} ${item.commitMessage} ${item.branch} ${item.regionCluster}`.toLowerCase();
    const matchesQuery = query.trim().length === 0 || haystack.includes(query.trim().toLowerCase());
    return matchesTab && matchesQuery;
  });

  async function handleCopyUrl(item: AtomicDeployment) {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(item.previewUrl);
        setCopiedId(item.id);
        setStatusNotice(`Copied preview URL for ${item.id}`);
        const timerId = window.setTimeout(() => setCopiedId(null), 1800);
        timersRef.current.push(timerId);
      } else {
        setStatusNotice(`Clipboard unavailable. Copy URL manually: ${item.previewUrl}`);
      }
    } catch {
      setStatusNotice(`Clipboard blocked. Copy URL manually: ${item.previewUrl}`);
    }
  }

  function handleTriggerDeploy() {
    const suffix = Math.floor(1000 + Math.random() * 8999).toString(16);
    const id = `deploy-49${suffix}`;
    const sha = `${suffix}7a2`.slice(0, 7);
    const nextItem: AtomicDeployment = {
      id,
      commitSha: sha,
      commitMessage: autoPreviewUrls
        ? "chore(edge): publish atomic branch snapshot across 38 PoPs"
        : "chore(edge): manual snapshot queued without public preview link",
      branch: autoPreviewUrls ? "feat/edge-preview" : "staging/private",
      environment: "preview",
      status: "building",
      previewUrl: `https://${id}--northstar.edge.example.com`,
      regionCluster: "iad1 · building",
      durationSec: 0,
      createdAgo: "just now",
    };

    setItems((prev) => [nextItem, ...prev]);
    setDeployPulse(true);
    setStatusNotice(`Queued atomic snapshot ${id}`);

    const pulseReset = window.setTimeout(() => setDeployPulse(false), 320);
    const finishTimer = window.setTimeout(() => {
      setItems((prev) =>
        prev.map((row) =>
          row.id === id
            ? {
                ...row,
                status: autoPreviewUrls ? "preview" : "ready",
                regionCluster: "iad1 · 38 PoPs",
                durationSec: 9.6,
              }
            : row,
        ),
      );
      setStatusNotice(`Atomic snapshot ${id} live across 38 edge PoPs`);
    }, 1500);

    timersRef.current.push(pulseReset, finishTimer);
  }

  function handlePromote(target: AtomicDeployment) {
    const promoted: AtomicDeployment = {
      ...target,
      environment: "production",
      status: "ready",
      createdAgo: "promoted now",
    };
    setItems((prev) => prev.map((row) => (row.id === target.id ? promoted : row)));
    setStatusNotice(`Promoted ${target.id} atomically to Production`);
    onPromote?.(promoted);
  }

  function resetFilters() {
    setFilter("all");
    setQuery("");
    setStatusNotice("Deployment filters cleared");
  }

  const tabs: Array<{ id: FilterTab; label: string; count: number }> = [
    { id: "all", label: "All", count: items.length },
    { id: "production", label: "Production", count: items.filter((d) => d.environment === "production").length },
    { id: "preview", label: "Preview", count: items.filter((d) => d.environment === "preview").length },
    { id: "failed", label: "Failed", count: items.filter((d) => d.status === "failed").length },
  ];

  return (
    <section
      aria-label="Atomic Deployments and Preview URLs"
      className="eh-stage p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            Atomic Release Stage
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-[var(--foreground)]">
            Immutable Deployments &amp; Preview URLs
          </h2>
        </div>

        <button
          type="button"
          onClick={handleTriggerDeploy}
          className={`eh-pill-primary inline-flex h-10 items-center justify-center gap-2 px-5 text-sm font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
            deployPulse ? "eh-pill-spring" : ""
          }`}
        >
          <CloudArrowUp className="h-4 w-4" weight="fill" aria-hidden="true" />
          <span>Trigger Atomic Deploy</span>
        </button>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter deployments by environment"
          className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[var(--secondary)] p-1"
        >
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] ${
                  active
                    ? "bg-[var(--card)] text-[var(--foreground)] font-semibold shadow-[var(--eh-shadow-stage)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                <span>{tab.label}</span>
                <span className="ml-1.5 font-mono text-[10px] tabular-nums text-[var(--primary)]">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-64">
          <MagnifyingGlass
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter by commit SHA, branch, or message"
            placeholder="Filter SHA or branch..."
            className="h-10 w-full rounded-full border border-[var(--border)] bg-[var(--background)] pl-9 pr-4 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:outline-none"
          />
        </div>
      </div>

      <div role="status" aria-live="polite" className="sr-only">
        {statusNotice}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[var(--radius)] border border-dashed border-[var(--eh-border-strong)] bg-[var(--background)] p-8 text-center space-y-3">
          <span className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--secondary)] text-[var(--muted-foreground)]">
            <Funnel className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[var(--foreground)]">
              No deployments match this filter
            </p>
            <p className="text-xs text-[var(--muted-foreground)]">
              Clear your branch query or switch back to All environments to view atomic releases.
            </p>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--eh-border-strong)] bg-[var(--card)] px-4 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--secondary)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <ArrowClockwise className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <ul key={filter} className="eh-tab-panel divide-y divide-[var(--border)]">
          {filtered.map((item) => {
            const isBuilding = item.status === "building";
            const isCopied = copiedId === item.id;
            return (
              <li key={item.id} className="py-4 first:pt-1 last:pb-1 space-y-2.5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge
                        tone={item.status}
                        label={
                          item.status === "ready"
                            ? "Production"
                            : item.status === "preview"
                              ? "Preview Live"
                              : item.status === "building"
                                ? "Building"
                                : item.status === "failed"
                                  ? "Failed"
                                  : "Queued"
                        }
                        pulse={item.status === "ready" || item.status === "building"}
                      />
                      <span className="font-mono text-xs font-semibold text-[var(--foreground)] tabular-nums">
                        {item.id}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-[var(--radius-xs)] bg-[var(--secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--foreground)]">
                        <GitBranch className="h-3 w-3 text-[var(--primary)]" aria-hidden="true" />
                        <span>{item.branch}</span>
                      </span>
                      <span className="font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
                        {item.commitSha}
                      </span>
                    </div>

                    <p className="text-sm font-medium text-[var(--foreground)] truncate">
                      {item.commitMessage}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
                      <span>{item.regionCluster}</span>
                      <span aria-hidden="true">·</span>
                      <span>{isBuilding ? "Propagating bundle..." : `${item.durationSec.toFixed(1)}s`}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.createdAgo}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(item)}
                      aria-label={`Copy atomic preview URL for ${item.id}`}
                      className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background)] px-3 font-mono text-[11px] font-medium text-[var(--foreground)] hover:border-[var(--eh-border-strong)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-[var(--success)]" weight="bold" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-[var(--muted-foreground)]" aria-hidden="true" />
                      )}
                      <span>{isCopied ? "Copied" : "Copy URL"}</span>
                    </button>

                    {item.status === "preview" && (
                      <button
                        type="button"
                        onClick={() => handlePromote(item)}
                        className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--primary)] bg-[var(--accent-wash)] px-3 text-xs font-semibold text-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
                      >
                        <RocketLaunch className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Promote</span>
                      </button>
                    )}

                    <a
                      href={item.previewUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${item.id} preview URL in new tab`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:border-[var(--eh-border-strong)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--background)] px-3 py-1.5 font-mono text-[11px] text-[var(--primary)]">
                  <LinkSimple className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate" title={item.previewUrl}>
                    {item.previewUrl}
                  </span>
                </div>

                {isBuilding && (
                  <div className="space-y-1">
                    <div className="eh-deploy-track h-1.5 w-full" role="progressbar" aria-label="Deploying atomic build">
                      <div className="eh-deploy-sweep" />
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
