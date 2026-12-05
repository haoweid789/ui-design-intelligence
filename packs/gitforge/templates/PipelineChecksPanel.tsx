"use client";

import { Fragment, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  ArrowClockwise,
  ArrowRight,
  CaretDown,
  CaretRight,
  CheckCircle,
  Clock,
  GitBranch,
  GitCommit,
  GitMerge,
  Lock,
  ShieldCheck,
  TerminalWindow,
  XCircle,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export type PipelineCheckStatus = "passed" | "running" | "failed" | "queued";

export interface PipelineCheckItem {
  id: string;
  name: string;
  shortLabel?: string;
  stage: string;
  duration: string;
  durationSeconds?: number;
  status: PipelineCheckStatus;
  required: boolean;
  exitLabel?: string;
  logLines: string[];
}

const DEFAULT_CHECKS: PipelineCheckItem[] = [
  {
    id: "chk-sast",
    name: "sast-policy-gate",
    shortLabel: "SAST",
    stage: "DevSecOps",
    duration: "18s",
    durationSeconds: 18,
    status: "passed",
    required: true,
    exitLabel: "exit 0 · passed",
    logLines: [
      "$ gitforge scan sast --strict --format sarif",
      "Scanned 148 files in 18.2s · 0 critical · 0 high findings",
    ],
  },
  {
    id: "chk-unit",
    name: "go-test-race-matrix",
    shortLabel: "Race Suite",
    stage: "Verification",
    duration: "1m 14s",
    durationSeconds: 74,
    status: "passed",
    required: true,
    exitLabel: "exit 0 · passed",
    logLines: [
      "$ go test -race -count=1 ./pkg/pool/...",
      "ok  northstar/kestrel-engine/pkg/pool  1.842s  coverage: 94.1%",
    ],
  },
  {
    id: "chk-migration",
    name: "migration-lock-dry-run",
    shortLabel: "Dry-Run",
    stage: "Database",
    duration: "29s",
    durationSeconds: 29,
    status: "failed",
    required: true,
    exitLabel: "exit 1 · lock_timeout",
    logLines: [
      "$ gitforge db dry-run migrations/0042_ledger_lock.sql --target replica-02",
      "ERROR: lock_timeout guard exceeded 250ms threshold on replica-02",
      "Hint: re-run after verifying non-blocking index build",
    ],
  },
  {
    id: "chk-sbom",
    name: "sbom-attestation-verify",
    shortLabel: "SBOM",
    stage: "Supply Chain",
    duration: "24s",
    durationSeconds: 24,
    status: "passed",
    required: false,
    exitLabel: "exit 0 · signed",
    logLines: [
      "$ gitforge sbom verify --predicate spdx-2.3 --sha 3c8b10d",
      "SLSA-L3 provenance signature matched key id gf-prod-2026",
    ],
  },
  {
    id: "chk-image",
    name: "oci-runtime-image-scan",
    shortLabel: "OCI Scan",
    stage: "Containers",
    duration: "51s",
    durationSeconds: 51,
    status: "passed",
    required: false,
    exitLabel: "exit 0 · clean",
    logLines: [
      "$ gitforge oci scan --digest sha256:9f4a2e1c",
      "0 critical CVEs found in runtime layers",
    ],
  },
];

function parseDurationSeconds(duration: string, explicit?: number): number {
  if (typeof explicit === "number" && explicit > 0) return explicit;
  const minMatch = duration.match(/(\d+)\s*m/);
  const secMatch = duration.match(/(\d+)\s*s/);
  const mins = minMatch ? Number(minMatch[1]) : 0;
  const secs = secMatch ? Number(secMatch[1]) : 0;
  return Math.max(1, mins * 60 + secs);
}

type GateTone = "passed" | "running" | "failed" | "blocked" | "merged" | "queued";

interface DomGateNode {
  id: string;
  step: string;
  title: string;
  jobName: string;
  duration: string;
  barPct: number;
  tone: GateTone;
  statusLabel: string;
  exitLabel: string;
  relationSummary: string;
  command: string;
  output: string;
  checkId: string | null;
}

function getToneColor(tone: GateTone): string {
  if (tone === "passed") return "var(--success)";
  if (tone === "failed" || tone === "blocked") return "var(--destructive)";
  if (tone === "running") return "var(--warning)";
  if (tone === "merged") return "var(--gf-purple)";
  return "var(--muted-foreground)";
}

function getToneChipStyle(tone: GateTone): CSSProperties {
  if (tone === "passed") {
    return {
      backgroundColor: "var(--success-wash)",
      borderColor: "var(--success-border)",
      color: "var(--success)",
    };
  }
  if (tone === "failed" || tone === "blocked") {
    return {
      backgroundColor: "var(--destructive-wash)",
      borderColor: "var(--destructive-border)",
      color: "var(--destructive)",
    };
  }
  if (tone === "running") {
    return {
      backgroundColor: "var(--warning-wash)",
      borderColor: "var(--warning-border)",
      color: "var(--warning)",
    };
  }
  if (tone === "merged") {
    return {
      backgroundColor: "var(--purple-wash)",
      borderColor: "var(--purple-border)",
      color: "var(--gf-purple)",
    };
  }
  return {
    backgroundColor: "var(--muted)",
    borderColor: "var(--border)",
    color: "var(--muted-foreground)",
  };
}

export interface PipelineChecksPanelProps {
  checks?: PipelineCheckItem[];
  branchTarget?: string;
  sourceBranch?: string;
  commitSha?: string;
  requireSignedCommits?: boolean;
  onMerge?: () => void;
  onInspectPipelines?: () => void;
  onReviewPullRequest?: () => void;
}

/**
 * DOM-first DevSecOps Branch & Merge-Gate Pipeline Panel.
 * Renders real HTML <button> gate cards with proportional duration bars,
 * dedicated directional connector gutters (never SVG node boxes or tiny branch dots),
 * upstream/downstream relation highlighting, a flush runner-log detail bar,
 * filterable check rows, live failed-gate rerun simulation, and offscreen pulse pausing.
 */
export function PipelineChecksPanel({
  checks: initialChecks = DEFAULT_CHECKS,
  branchTarget = "main",
  sourceBranch = "feat/zero-downtime-migrations",
  commitSha = "3c8b10d",
  requireSignedCommits = true,
  onMerge,
  onInspectPipelines,
  onReviewPullRequest,
}: PipelineChecksPanelProps) {
  const rootRef = useRef<HTMLElement>(null);
  const rerunTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [checks, setChecks] = useState<PipelineCheckItem[]>(initialChecks);
  const [filter, setFilter] = useState<"all" | PipelineCheckStatus>("all");
  const [selectedGateId, setSelectedGateId] = useState<string>(
    () =>
      initialChecks.find((item) => item.status === "failed")?.id ??
      initialChecks[0]?.id ??
      "merge-gate",
  );
  const [expandedId, setExpandedId] = useState<string | null>(
    () => initialChecks.find((item) => item.status === "failed")?.id ?? null,
  );
  const [merged, setMerged] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    setChecks(initialChecks);
  }, [initialChecks]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setOffscreen(!entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (rerunTimerRef.current) clearTimeout(rerunTimerRef.current);
    };
  }, []);

  const passedCount = checks.filter((c) => c.status === "passed").length;
  const failedCount = checks.filter((c) => c.status === "failed").length;
  const runningCount = checks.filter((c) => c.status === "running").length;
  const requiredBlocking = checks.some((c) => c.required && c.status !== "passed");
  const passRatio = checks.length > 0 ? Math.round((passedCount / checks.length) * 100) : 0;

  const gateNodes = useMemo<DomGateNode[]>(() => {
    const requiredChecks = checks.filter((c) => c.required);
    const pipelineStages = (requiredChecks.length > 0 ? requiredChecks : checks).slice(0, 3);
    const maxSec = Math.max(
      1,
      ...pipelineStages.map((item) => parseDurationSeconds(item.duration, item.durationSeconds)),
    );

    const stageNodes: DomGateNode[] = pipelineStages.map((item, idx) => {
      const step = String(idx + 1).padStart(2, "0");
      const title = item.shortLabel ?? item.name;
      const secs = parseDurationSeconds(item.duration, item.durationSeconds);
      const barPct = Math.max(18, Math.round((secs / maxSec) * 100));
      const prevTitle = idx > 0 ? (pipelineStages[idx - 1].shortLabel ?? pipelineStages[idx - 1].name) : `base ${commitSha}`;
      const nextTitle =
        idx < pipelineStages.length - 1
          ? `${String(idx + 2).padStart(2, "0")} ${pipelineStages[idx + 1].shortLabel ?? pipelineStages[idx + 1].name}`
          : `${String(pipelineStages.length + 1).padStart(2, "0")} Merge Gate`;

      const statusLabel =
        item.status === "passed"
          ? "Pass"
          : item.status === "failed"
            ? item.id.includes("migration")
              ? "Lock err"
              : "Failed"
            : item.status === "running"
              ? "Running"
              : "Queued";

      const exitLabel =
        item.exitLabel ??
        (item.status === "passed"
          ? "exit 0 · passed"
          : item.status === "failed"
            ? "exit 1 · failed"
            : item.status === "running"
              ? "running · live"
              : "queued");

      return {
        id: item.id,
        step,
        title,
        jobName: item.name,
        duration: item.duration,
        barPct,
        tone: item.status,
        statusLabel,
        exitLabel,
        relationSummary:
          item.status === "failed"
            ? `Upstream: ${prevTitle} · Blocks ${nextTitle}`
            : `Upstream: ${prevTitle} → ${nextTitle}`,
        command: item.logLines[0] ?? `$ gitforge run ${item.name}`,
        output: item.logLines.slice(1).join(" · ") || "Completed with zero warnings.",
        checkId: item.id,
      };
    });

    const mergeStep = String(stageNodes.length + 1).padStart(2, "0");
    const blockingStage = stageNodes.find((s) => s.tone === "failed");
    const mergeTone: GateTone = merged
      ? "merged"
      : requiredBlocking
        ? runningCount > 0 && failedCount === 0
          ? "running"
          : "blocked"
        : "passed";
    const satisfiedStages = stageNodes.filter((s) => s.tone === "passed").length;
    const totalStages = stageNodes.length + 1;
    const mergeBarPct =
      mergeTone === "merged" || mergeTone === "passed"
        ? 100
        : Math.round((satisfiedStages / totalStages) * 100);

    const mergeNode: DomGateNode = {
      id: "merge-gate",
      step: mergeStep,
      title: "Merge Gate",
      jobName: "protected-branch-gate",
      duration:
        mergeTone === "merged" || mergeTone === "passed"
          ? `${totalStages}/${totalStages}`
          : `${satisfiedStages}/${totalStages}`,
      barPct: Math.max(25, mergeBarPct),
      tone: mergeTone,
      statusLabel:
        mergeTone === "merged"
          ? "Merged"
          : mergeTone === "blocked"
            ? "Blocked"
            : mergeTone === "running"
              ? "Waiting"
              : "Ready",
      exitLabel:
        mergeTone === "merged"
          ? "exit 0 · merged"
          : mergeTone === "blocked"
            ? `blocked · ${failedCount} gate`
            : mergeTone === "running"
              ? "waiting · runner"
              : "exit 0 · unlocked",
      relationSummary: blockingStage
        ? `Blocked by ${blockingStage.step} ${blockingStage.title} · Target: ${branchTarget}`
        : `Upstream: 01–${String(stageNodes.length).padStart(2, "0")} verified · Target: ${branchTarget}`,
      command: requireSignedCommits
        ? `$ gitforge merge verify --target ${branchTarget} --require-slsa-l3`
        : `$ gitforge merge verify --target ${branchTarget}`,
      output:
        mergeTone === "merged"
          ? `Squashed into ${branchTarget} · SLSA-L3 release receipt stored`
          : blockingStage
            ? `Blocked by ${blockingStage.step} ${blockingStage.title} (required) · base ${commitSha} verified`
            : mergeTone === "running"
              ? "Awaiting active pipeline gates before unlocking squash merge"
              : `All required gates passed · ready to squash into ${branchTarget}`,
      checkId: null,
    };

    return [...stageNodes, mergeNode];
  }, [
    branchTarget,
    checks,
    commitSha,
    failedCount,
    merged,
    requireSignedCommits,
    requiredBlocking,
    runningCount,
  ]);

  const activeGateIndex = Math.max(
    0,
    gateNodes.findIndex((node) => node.id === selectedGateId),
  );
  const activeGate = gateNodes[activeGateIndex] ?? gateNodes[0];

  const visibleChecks =
    filter === "all" ? checks : checks.filter((item) => item.status === filter);

  const handleRerunFailed = () => {
    if (failedCount === 0) return;
    setAnnouncement("Re-running failed pipeline checks...");
    setChecks((prev) =>
      prev.map((item) =>
        item.status === "failed"
          ? {
              ...item,
              status: "running",
              duration: "05s",
              durationSeconds: 5,
              exitLabel: "running · replica-02",
            }
          : item,
      ),
    );
    if (rerunTimerRef.current) clearTimeout(rerunTimerRef.current);
    rerunTimerRef.current = setTimeout(() => {
      setChecks((prev) =>
        prev.map((item) =>
          item.status === "running"
            ? {
                ...item,
                status: "passed",
                duration: "19s",
                durationSeconds: 19,
                exitLabel: "exit 0 · verified",
                logLines: [
                  ...item.logLines.slice(0, 1),
                  "PASS: lock_timeout 180ms within 250ms budget · safe to merge",
                ],
              }
            : item,
        ),
      );
      setAnnouncement("All required pipeline checks passed. Pull request is ready to merge.");
    }, 900);
  };

  const handleMerge = () => {
    if (requiredBlocking || merged) return;
    setMerged(true);
    setSelectedGateId("merge-gate");
    setAnnouncement(`Pull request squashed and merged into ${branchTarget}.`);
    onMerge?.();
  };

  const barColor =
    failedCount > 0
      ? "var(--destructive)"
      : runningCount > 0
        ? "var(--primary)"
        : "var(--highlight)";

  const headerTone: GateTone = merged
    ? "merged"
    : failedCount > 0
      ? "failed"
      : runningCount > 0
        ? "running"
        : "passed";

  return (
    <section
      ref={rootRef}
      data-offscreen={offscreen ? "true" : "false"}
      aria-label="Branch and merge-gate pipeline verification"
      className="gf-card overflow-hidden"
    >
      {/* Crisp Commit / Ref Header Strip */}
      <div className="gf-card-header px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span className="gf-mono inline-flex max-w-full items-center gap-1.5 rounded-[var(--radius-xs)] border border-[var(--accent-border)] bg-[var(--accent-wash)] px-2 py-0.5 text-[11px] font-semibold text-[var(--gf-link)]">
              <GitBranch className="h-3.5 w-3.5 shrink-0" weight="bold" aria-hidden="true" />
              <span className="shrink-0 text-[var(--foreground)]">{branchTarget}</span>
              <span className="shrink-0 text-[var(--muted-foreground)]" aria-hidden="true">
                ←
              </span>
              <span className="truncate">{sourceBranch}</span>
            </span>

            <span className="gf-mono inline-flex items-center gap-1 rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--card)] px-2 py-0.5 text-[11px] font-medium text-[var(--gf-ink-secondary)]">
              <GitCommit className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{commitSha}</span>
            </span>

            <span className="gf-mono inline-flex items-center gap-1 rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--card)] px-2 py-0.5 text-[11px] font-medium text-[var(--gf-ink-secondary)]">
              <ShieldCheck
                className="h-3 w-3 shrink-0 text-[var(--success)]"
                weight="fill"
                aria-hidden="true"
              />
              <span>{requireSignedCommits ? "SLSA-L3 Signed" : "Unsigned OK"}</span>
            </span>

            <span
              style={getToneChipStyle(headerTone)}
              className="gf-mono inline-flex items-center rounded-[var(--radius-pill)] border px-2 py-0.5 text-[11px] font-semibold"
            >
              {merged
                ? `Merged into ${branchTarget}`
                : failedCount > 0
                  ? `${failedCount} gate blocking`
                  : runningCount > 0
                    ? `${runningCount} gate running`
                    : "Merge ready"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {failedCount > 0 && (
              <button
                type="button"
                onClick={handleRerunFailed}
                className="gf-btn-secondary px-2.5 py-1.5 text-xs"
              >
                <ArrowClockwise className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Re-run failed</span>
              </button>
            )}
            {merged ? (
              <StatusBadge tone="merged" label="Merged" />
            ) : (
              <button
                type="button"
                disabled={requiredBlocking}
                onClick={handleMerge}
                className="gf-btn-merge px-3 py-1.5 text-xs disabled:cursor-not-allowed disabled:opacity-[var(--disabled-opacity)]"
              >
                <GitMerge className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
                <span>Squash and merge</span>
              </button>
            )}
          </div>
        </div>

        <div
          className="mt-3 h-1.5 w-full overflow-hidden rounded-[var(--radius-xs)] bg-[var(--muted)]"
          role="progressbar"
          aria-valuenow={passRatio}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Pipeline check pass progress"
        >
          <div
            key={`${passedCount}-${failedCount}-${runningCount}`}
            style={{ width: `${Math.max(passRatio, 8)}%`, backgroundColor: barColor }}
            className="gf-merge-bar h-full rounded-[var(--radius-xs)]"
          />
        </div>
      </div>

      {/* DOM-First Horizontal Pipeline Gate Cards with Dedicated Directional Connectors */}
      <div className="gf-graph-paper border-b border-[var(--border)] p-3.5">
        <div
          className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:flex lg:items-stretch lg:gap-0"
          role="group"
          aria-label="Pipeline verification gate stages"
        >
          {gateNodes.map((gate, idx) => {
            const isSelected = gate.id === activeGate.id;
            const relation = isSelected
              ? "selected"
              : idx < activeGateIndex
                ? "upstream"
                : "downstream";
            const toneColor = getToneColor(gate.tone);
            const nextGate = gateNodes[idx + 1];
            const connectorColor = nextGate
              ? gate.tone === "failed" ||
                nextGate.tone === "failed" ||
                nextGate.tone === "blocked"
                ? "var(--destructive)"
                : gate.tone === "running" || nextGate.tone === "running"
                  ? "var(--warning)"
                  : idx < activeGateIndex
                    ? "var(--success)"
                    : "var(--gf-border-strong)"
              : "var(--border)";

            const cardBorderStyle: CSSProperties = isSelected
              ? {
                  borderColor: toneColor,
                  boxShadow: `inset 0 2px 0 ${toneColor}, var(--gf-shadow-card)`,
                }
              : relation === "upstream"
                ? { borderColor: "var(--success-border)" }
                : relation === "downstream" &&
                    (gate.tone === "blocked" || gate.tone === "failed")
                  ? { borderColor: "var(--destructive-border)", borderStyle: "dashed" }
                  : { borderColor: "var(--border)" };

            return (
              <Fragment key={gate.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  data-relation={relation}
                  style={cardBorderStyle}
                  onClick={() => {
                    setSelectedGateId(gate.id);
                    if (gate.checkId) setExpandedId(gate.checkId);
                  }}
                  className="flex min-w-0 flex-1 flex-col gap-1.5 rounded-[var(--radius)] border bg-[var(--card)] p-2.5 text-left transition-colors hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="gf-mono text-[11px] font-semibold text-[var(--muted-foreground)]">
                        {gate.step}
                      </span>
                      <span
                        style={{ backgroundColor: toneColor }}
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          gate.tone === "running" || gate.tone === "failed"
                            ? "gf-check-pulse"
                            : ""
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="gf-mono text-[11px] font-medium text-[var(--muted-foreground)]">
                      {gate.duration}
                    </span>
                  </span>

                  <span className="truncate text-[12.5px] font-semibold leading-tight text-[var(--foreground)]">
                    {gate.title}
                  </span>

                  <span
                    className="block h-1 w-full overflow-hidden rounded-[2px] bg-[var(--muted)]"
                    aria-hidden="true"
                  >
                    <span
                      style={{ width: `${gate.barPct}%`, backgroundColor: toneColor }}
                      className="gf-merge-bar block h-full rounded-[2px]"
                    />
                  </span>

                  <span
                    style={{ color: toneColor }}
                    className="gf-mono inline-flex items-center gap-1 text-[11px] font-semibold"
                  >
                    {gate.tone === "passed" && (
                      <CheckCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
                    )}
                    {gate.tone === "failed" && (
                      <XCircle className="h-3 w-3 shrink-0" weight="fill" aria-hidden="true" />
                    )}
                    {gate.tone === "blocked" && (
                      <Lock className="h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />
                    )}
                    {gate.tone === "running" && (
                      <Clock className="h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />
                    )}
                    {gate.tone === "merged" && (
                      <GitMerge className="h-3 w-3 shrink-0" weight="bold" aria-hidden="true" />
                    )}
                    <span>{gate.statusLabel}</span>
                  </span>
                </button>

                {nextGate && (
                  <div
                    aria-hidden="true"
                    style={{ color: connectorColor }}
                    className="relative hidden w-5 shrink-0 items-center justify-center lg:flex"
                  >
                    <span
                      style={{
                        backgroundColor:
                          gate.tone === "failed" || nextGate.tone === "blocked"
                            ? "transparent"
                            : "currentColor",
                        borderTop:
                          gate.tone === "failed" || nextGate.tone === "blocked"
                            ? "1.5px dashed currentColor"
                            : "none",
                      }}
                      className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 opacity-80"
                    />
                    <span className="relative z-10 inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[var(--surface)]">
                      <CaretRight className="h-2.5 w-2.5" weight="bold" />
                    </span>
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>
      </div>

      {/* Flush Hairline Runner-Log / Check Detail Bar */}
      <div
        key={activeGate.id}
        role="region"
        aria-label={`Runner log for ${activeGate.title}`}
        className="gf-panel-fade border-b border-[var(--border)] bg-[var(--card)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--gf-border-muted)] bg-[var(--surface)] px-4 py-2">
          <div className="gf-mono flex min-w-0 flex-wrap items-center gap-2 text-[11.5px]">
            <TerminalWindow
              className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]"
              aria-hidden="true"
            />
            <span className="font-semibold text-[var(--foreground)]">
              {activeGate.step} · {activeGate.jobName}
            </span>
            <span className="text-[11px] text-[var(--muted-foreground)]">
              {activeGate.relationSummary}
            </span>
          </div>

          <span
            style={getToneChipStyle(activeGate.tone)}
            className="gf-mono inline-flex items-center rounded-[var(--radius-xs)] border px-2 py-0.5 text-[11px] font-semibold"
          >
            {activeGate.exitLabel}
          </span>
        </div>

        <div className="bg-[var(--background)] px-4 py-2.5 text-[var(--foreground)]">
          <div className="gf-mono break-words text-[11.5px] font-medium leading-relaxed">
            {activeGate.command}
          </div>
          <div
            style={{
              color:
                activeGate.tone === "failed" || activeGate.tone === "blocked"
                  ? "var(--destructive)"
                  : activeGate.tone === "passed"
                    ? "var(--success)"
                    : activeGate.tone === "running"
                      ? "var(--warning)"
                      : activeGate.tone === "merged"
                        ? "var(--gf-purple)"
                        : "var(--muted-foreground)",
            }}
            className="gf-mono mt-0.5 break-words text-[11.5px] leading-relaxed"
          >
            {activeGate.output}
          </div>
        </div>

        {(onInspectPipelines || onReviewPullRequest) && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2">
            <span className="gf-mono text-[11px] text-[var(--muted-foreground)]">
              {passedCount}/{checks.length} checks green ({passRatio}%)
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {onInspectPipelines && (
                <button
                  type="button"
                  onClick={onInspectPipelines}
                  className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[var(--gf-link)] hover:underline"
                >
                  <span>Inspect pipelines</span>
                  <ArrowRight className="h-3 w-3" weight="bold" aria-hidden="true" />
                </button>
              )}
              {onReviewPullRequest && (
                <button
                  type="button"
                  onClick={onReviewPullRequest}
                  className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[var(--gf-link)] hover:underline"
                >
                  <span>Review PR #418</span>
                  <ArrowRight className="h-3 w-3" weight="bold" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Filterable Full Check Matrix */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2">
        <span className="gf-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
          All Pipeline Jobs ({passedCount}/{checks.length})
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {(["all", "passed", "running", "failed"] as const).map((status) => {
            const active = filter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(status)}
                className={`gf-mono rounded-[var(--radius-xs)] border px-2 py-0.5 text-[11px] capitalize transition-colors ${
                  active
                    ? "border-[var(--accent-border)] bg-[var(--accent-wash)] font-semibold text-[var(--gf-link)]"
                    : "border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="divide-y divide-[var(--border)]" aria-label="Pipeline jobs">
        {visibleChecks.length === 0 ? (
          <li className="px-4 py-6 text-center text-xs text-[var(--muted-foreground)]">
            No checks in the &quot;{filter}&quot; state.
          </li>
        ) : (
          visibleChecks.map((item) => {
            const isOpen = expandedId === item.id;
            const badgeTone =
              item.status === "passed"
                ? "passed"
                : item.status === "failed"
                  ? "failed"
                  : item.status === "running"
                    ? "running"
                    : "neutral";

            return (
              <li key={item.id} className="bg-[var(--card)]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    setExpandedId(isOpen ? null : item.id);
                    if (gateNodes.some((g) => g.id === item.id)) {
                      setSelectedGateId(item.id);
                    }
                  }}
                  className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[var(--gf-surface-hover)]"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    {isOpen ? (
                      <CaretDown
                        className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <CaretRight
                        className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]"
                        aria-hidden="true"
                      />
                    )}
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]"
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="gf-mono block truncate text-xs font-semibold text-[var(--foreground)]">
                        {item.name}
                      </span>
                      <span className="text-[11px] text-[var(--muted-foreground)]">
                        {item.stage}
                        {item.required ? " · Required" : " · Advisory"}
                      </span>
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2.5">
                    <span className="gf-mono text-[11px] text-[var(--muted-foreground)]">
                      {item.duration}
                    </span>
                    <StatusBadge
                      tone={badgeTone}
                      label={item.status}
                      className={item.status === "running" ? "gf-check-pulse" : ""}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="gf-panel-fade border-t border-[var(--border)] bg-[var(--gf-void-surface)] px-4 py-3 text-[var(--gf-void-ink)]">
                    <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--gf-void-muted)]">
                      <TerminalWindow className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Runner Output</span>
                    </div>
                    <pre className="gf-mono overflow-x-auto text-[11.5px] leading-relaxed">
                      {item.logLines.join("\n")}
                    </pre>
                  </div>
                )}
              </li>
            );
          })
        )}
      </ul>

      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>
    </section>
  );
}
