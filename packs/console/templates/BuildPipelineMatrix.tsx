"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowClockwise,
  CheckCircle,
  Clock,
  Cpu,
  GitBranch,
  MagnifyingGlass,
  Play,
  TerminalWindow,
  WarningCircle,
  X,
  XCircle,
} from "@phosphor-icons/react";
import { StatusBadge, type OpsStatus } from "./StatusBadge";

export type StageOutcome = "passed" | "running" | "queued" | "failed";

export interface PipelineStage {
  name: string;
  outcome: StageOutcome;
}

export interface BuildJobRow {
  id: string;
  pipeline: string;
  branch: string;
  commit: string;
  runner: string;
  duration: string;
  status: OpsStatus;
  stages: PipelineStage[];
  logs: string[];
}

export interface BuildPipelineMatrixProps {
  initialJobs?: BuildJobRow[];
  state?: "ready" | "loading" | "empty" | "error";
  onTriggerBuild?: () => void;
  onResetState?: () => void;
}

const DEFAULT_JOBS: BuildJobRow[] = [
  {
    id: "BLD-4812",
    pipeline: "core-billing-api",
    branch: "main",
    commit: "9a4e12f",
    runner: "linux-arm64-8c",
    duration: "01m 42s",
    status: "passed",
    stages: [
      { name: "Lint", outcome: "passed" },
      { name: "Unit", outcome: "passed" },
      { name: "Build", outcome: "passed" },
      { name: "Deploy", outcome: "passed" },
    ],
    logs: [
      "[00:00.12] runner linux-arm64-8c acquired · workspace /srv/console/4812",
      "[00:14.40] stage:Lint   exit=0 (142 files verified)",
      "[00:49.08] stage:Unit   exit=0 (618 passed, 0 failed)",
      "[01:21.55] stage:Build  artifact sha256:4f89c2e pushed to registry.example.com",
      "[01:42.03] stage:Deploy rollout v4.18.2 healthy in us-east-1 (12/12 pods)",
    ],
  },
  {
    id: "BLD-4811",
    pipeline: "vesper-ledger-sync",
    branch: "release/v2.9",
    commit: "3c1b80d",
    runner: "linux-x64-16c",
    duration: "00m 54s",
    status: "running",
    stages: [
      { name: "Lint", outcome: "passed" },
      { name: "Unit", outcome: "passed" },
      { name: "Build", outcome: "running" },
      { name: "Deploy", outcome: "queued" },
    ],
    logs: [
      "[00:00.09] runner linux-x64-16c acquired · cache hit 91.4%",
      "[00:11.20] stage:Lint   exit=0",
      "[00:38.91] stage:Unit   exit=0 (294 passed)",
      "[00:54.12] stage:Build  compiling worker bundle (78%)...",
    ],
  },
  {
    id: "BLD-4810",
    pipeline: "arbor-webhook-edge",
    branch: "feat/retry-jitter",
    commit: "7f20a4b",
    runner: "linux-arm64-8c",
    duration: "00m 39s",
    status: "failed",
    stages: [
      { name: "Lint", outcome: "passed" },
      { name: "Unit", outcome: "failed" },
      { name: "Build", outcome: "queued" },
      { name: "Deploy", outcome: "queued" },
    ],
    logs: [
      "[00:00.15] runner linux-arm64-8c acquired · workspace /srv/console/4810",
      "[00:09.77] stage:Lint   exit=0",
      "[00:39.04] stage:Unit   FAIL webhook_backoff.test.ts:84 expected <= 500ms, got 612ms",
      "[00:39.11] pipeline halted · exit code 1",
    ],
  },
  {
    id: "BLD-4809",
    pipeline: "helios-report-worker",
    branch: "main",
    commit: "e512c9a",
    runner: "linux-arm64-8c",
    duration: "00m 00s",
    status: "queued",
    stages: [
      { name: "Lint", outcome: "queued" },
      { name: "Unit", outcome: "queued" },
      { name: "Build", outcome: "queued" },
      { name: "Deploy", outcome: "queued" },
    ],
    logs: [
      "[00:00.00] waiting for available linux-arm64-8c slot (position #1 in queue)",
    ],
  },
];

const FILTER_TABS: Array<{ id: "all" | OpsStatus; label: string }> = [
  { id: "all", label: "All" },
  { id: "passed", label: "Passed" },
  { id: "running", label: "Running" },
  { id: "queued", label: "Queued" },
  { id: "failed", label: "Failed" },
];

/**
 * Console multi-stage CI/CD build job matrix with live Trigger Build,
 * Re-run Job mutation, status & text filtering, offscreen animation pausing,
 * and a crisp slide-open Job Log Drawer dismissed via Escape or close button.
 */
export function BuildPipelineMatrix({
  initialJobs = DEFAULT_JOBS,
  state = "ready",
  onTriggerBuild,
  onResetState,
}: BuildPipelineMatrixProps) {
  const [jobs, setJobs] = useState<BuildJobRow[]>(initialJobs);
  const [statusFilter, setStatusFilter] = useState<"all" | OpsStatus>("all");
  const [search, setSearch] = useState("");
  const [inspectedId, setInspectedId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        el.setAttribute("data-offscreen", entry.isIntersecting ? "false" : "true");
      },
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inspectedId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setInspectedId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inspectedId]);

  const normalizedSearch = search.trim().toLowerCase();
  const visibleJobs = jobs.filter((job) => {
    if (statusFilter !== "all" && job.status !== statusFilter) return false;
    if (!normalizedSearch) return true;
    return (
      job.pipeline.toLowerCase().includes(normalizedSearch) ||
      job.branch.toLowerCase().includes(normalizedSearch) ||
      job.commit.toLowerCase().includes(normalizedSearch) ||
      job.runner.toLowerCase().includes(normalizedSearch) ||
      job.id.toLowerCase().includes(normalizedSearch)
    );
  });

  const inspectedJob = jobs.find((j) => j.id === inspectedId) ?? null;

  const handleTrigger = () => {
    const nextNumber = 4813 + Math.max(0, jobs.length - initialJobs.length);
    const created: BuildJobRow = {
      id: `BLD-${nextNumber}`,
      pipeline: "core-billing-api",
      branch: "main",
      commit: "b84c21e",
      runner: "linux-arm64-8c",
      duration: "00m 04s",
      status: "running",
      stages: [
        { name: "Lint", outcome: "passed" },
        { name: "Unit", outcome: "running" },
        { name: "Build", outcome: "queued" },
        { name: "Deploy", outcome: "queued" },
      ],
      logs: [
        `[00:00.08] runner linux-arm64-8c acquired · workspace /srv/console/${nextNumber}`,
        "[00:03.90] stage:Lint   exit=0 (142 files verified)",
        "[00:04.12] stage:Unit   executing suite (112/618)...",
      ],
    };
    setJobs((prev) => [created, ...prev]);
    setInspectedId(created.id);
    onTriggerBuild?.();
  };

  const handleRerun = (jobId: string) => {
    setJobs((prev) =>
      prev.map((job) =>
        job.id === jobId
          ? {
              ...job,
              status: "running",
              duration: "00m 06s",
              stages: [
                { name: "Lint", outcome: "passed" },
                { name: "Unit", outcome: "running" },
                { name: "Build", outcome: "queued" },
                { name: "Deploy", outcome: "queued" },
              ],
              logs: [
                ...job.logs,
                "[00:00.00] --- manual re-run dispatched via Console ---",
                "[00:06.10] stage:Unit   re-running suite on clean runner...",
              ],
            }
          : job
      )
    );
  };

  const renderStageIcon = (outcome: StageOutcome) => {
    if (outcome === "passed") {
      return (
        <CheckCircle
          className="h-3 w-3 shrink-0"
          style={{ color: "var(--success)" }}
          weight="fill"
          aria-hidden="true"
        />
      );
    }
    if (outcome === "running") {
      return (
        <span
          className="cn-status-dot inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]"
          aria-hidden="true"
        />
      );
    }
    if (outcome === "failed") {
      return (
        <XCircle
          className="h-3 w-3 shrink-0"
          style={{ color: "var(--destructive)" }}
          weight="fill"
          aria-hidden="true"
        />
      );
    }
    return (
      <Clock
        className="h-3 w-3 shrink-0 text-[var(--muted-foreground)]"
        weight="regular"
        aria-hidden="true"
      />
    );
  };

  return (
    <section
      ref={containerRef}
      aria-label="CI build pipeline matrix"
      className="cn-pane cn-panel-settle overflow-hidden"
    >
      {/* Matrix Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border)] bg-[var(--cn-gutter)] px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filter build status">
          {FILTER_TABS.map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setStatusFilter(tab.id)}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? "border-[var(--highlight)] bg-[var(--highlight)] text-[var(--highlight-foreground)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--input)] bg-[var(--surface)] px-2.5 py-1">
            <MagnifyingGlass className="h-3.5 w-3.5 text-[var(--muted-foreground)]" weight="regular" aria-hidden="true" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter pipeline, commit, or runner..."
              aria-label="Filter build pipelines"
              className="w-44 bg-transparent text-[12px] text-[var(--foreground)] placeholder:text-[var(--cn-faint)] outline-none sm:w-52"
            />
          </div>

          <button
            type="button"
            onClick={handleTrigger}
            className="cn-btn-primary px-3.5 py-1.5 text-[12px]"
          >
            <Play className="h-3 w-3" weight="fill" aria-hidden="true" />
            <span>Trigger Build</span>
          </button>
        </div>
      </div>

      {/* State Handling */}
      {state === "loading" ? (
        <div className="space-y-2.5 p-4" aria-busy="true" aria-label="Loading build pipeline matrix">
          <div className="cn-skeleton h-9 w-full" />
          <div className="cn-skeleton h-9 w-full" />
          <div className="cn-skeleton h-9 w-5/6" />
        </div>
      ) : state === "error" ? (
        <div
          role="alert"
          className="m-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius)] border p-3.5"
          style={{
            backgroundColor: "var(--cn-crimson-wash)",
            borderColor: "var(--cn-crimson-border)",
          }}
        >
          <div className="flex items-start gap-2.5">
            <WarningCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: "var(--cn-crimson-ink)" }}
              weight="fill"
              aria-hidden="true"
            />
            <div>
              <div className="text-[13px] font-medium text-[var(--foreground)]">
                Build runner pool unreachable
              </div>
              <p
                className="cn-mono mt-0.5 text-[11px]"
                style={{ color: "var(--cn-crimson-ink)" }}
              >
                Coordinator heartbeat timed out after 10s (HTTP 503).
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onResetState}
            className="cn-btn-outline px-3 py-1 text-[12px]"
          >
            Reconnect runners
          </button>
        </div>
      ) : state === "empty" || visibleJobs.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
          <GitBranch className="h-8 w-8 text-[var(--muted-foreground)] opacity-60" weight="regular" aria-hidden="true" />
          <p className="mt-2.5 text-[14px] font-medium text-[var(--foreground)]">
            No build jobs match this filter
          </p>
          <p className="mt-1 max-w-sm text-[12px] text-[var(--muted-foreground)]">
            Clear active filters or dispatch a fresh pipeline build against the target branch.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter("all");
              setSearch("");
              onResetState?.();
            }}
            className="cn-btn-pill mt-4 px-3.5 py-1.5 text-[12px]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--cn-surface-raised)]">
                <th scope="col" className="cn-mono px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                  Pipeline / Commit
                </th>
                <th scope="col" className="cn-mono px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                  Stage Matrix
                </th>
                <th scope="col" className="cn-mono px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                  Runner Pool
                </th>
                <th scope="col" className="cn-mono px-3.5 py-2 text-right text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                  Duration
                </th>
                <th scope="col" className="cn-mono px-3.5 py-2 text-right text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleJobs.map((job) => {
                const selected = job.id === inspectedId;
                return (
                  <tr
                    key={job.id}
                    onClick={() => setInspectedId(selected ? null : job.id)}
                    aria-selected={selected}
                    className={`cn-row-interactive cursor-pointer border-b border-[var(--cn-border-subtle)] last:border-b-0 ${
                      selected ? "bg-[var(--cn-surface-active)]" : ""
                    }`}
                  >
                    <td className="relative px-3.5 py-2.5">
                      {selected && (
                        <span
                          className="cn-row-snap absolute inset-y-1 left-0 w-0.5 bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                      )}
                      <div className="flex items-center gap-2">
                        <span className="cn-mono text-[12px] font-medium text-[var(--accent)]">
                          {job.id}
                        </span>
                        <span className="text-[13px] font-medium text-[var(--foreground)]">
                          {job.pipeline}
                        </span>
                      </div>
                      <div className="cn-mono mt-0.5 flex items-center gap-2 text-[11px] text-[var(--muted-foreground)]">
                        <span className="inline-flex items-center gap-1">
                          <GitBranch className="h-3 w-3" weight="regular" aria-hidden="true" />
                          {job.branch}
                        </span>
                        <span>·</span>
                        <span>{job.commit}</span>
                      </div>
                    </td>

                    <td className="px-3.5 py-2.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {job.stages.map((stage) => (
                          <span
                            key={stage.name}
                            aria-label={`${stage.name}: ${stage.outcome}`}
                            className="cn-mono inline-flex items-center gap-1 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--cn-gutter)] px-2 py-0.5 text-[11px] text-[var(--foreground)]"
                          >
                            {renderStageIcon(stage.outcome)}
                            <span>{stage.name}</span>
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="cn-mono px-3.5 py-2.5 text-[11px] text-[var(--muted-foreground)]">
                      <span className="inline-flex items-center gap-1.5">
                        <Cpu className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                        {job.runner}
                      </span>
                    </td>

                    <td className="cn-mono px-3.5 py-2.5 text-right text-[12px] text-[var(--foreground)]">
                      {job.duration}
                    </td>

                    <td className="px-3.5 py-2.5 text-right">
                      <StatusBadge status={job.status} compact />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Slide-Open Job Log Transcript Drawer */}
      {inspectedJob && (
        <div
          role="region"
          aria-label={`Build log transcript for ${inspectedJob.id}`}
          className="cn-drawer-open border-t border-[var(--border)] bg-[var(--cn-surface-raised)] p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <div className="flex items-center gap-2">
              <TerminalWindow className="h-4 w-4 text-[var(--accent)]" weight="regular" aria-hidden="true" />
              <span className="cn-mono text-[12px] font-medium text-[var(--foreground)]">
                {inspectedJob.id} · {inspectedJob.pipeline} ({inspectedJob.commit})
              </span>
              <StatusBadge status={inspectedJob.status} compact />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleRerun(inspectedJob.id)}
                className="cn-btn-pill px-3 py-1 text-[11px]"
              >
                <ArrowClockwise className="h-3 w-3" weight="regular" aria-hidden="true" />
                <span>Re-run Job</span>
              </button>
              <button
                type="button"
                onClick={() => setInspectedId(null)}
                aria-label="Close job log drawer"
                className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              >
                <X className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            className="cn-mono max-h-[190px] overflow-auto rounded-[var(--radius)] border border-[var(--cn-code-border)] p-3 text-[11px] leading-[1.6]"
            style={{
              backgroundColor: "var(--cn-code-bg)",
              color: "var(--cn-code-foreground)",
            }}
          >
            {inspectedJob.logs.map((line, i) => (
              <div key={i} className="whitespace-pre-wrap">
                {line}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
