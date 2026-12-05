"use client";

import { useMemo, useState } from "react";
import {
  ArrowsClockwise,
  Check,
  CheckCircle,
  Code,
  FileCode,
  Sparkle,
  X,
} from "@phosphor-icons/react";

export type DiffLineKind = "context" | "add" | "remove";

export interface PatchDiffLine {
  kind: DiffLineKind;
  oldLine?: number;
  newLine?: number;
  code: string;
}

export type HunkDecision = "pending" | "accepted" | "rejected";

export interface PatchDiffHunk {
  id: string;
  filePath: string;
  rangeHeader: string;
  summary: string;
  lines: PatchDiffLine[];
}

const DEFAULT_HUNKS: PatchDiffHunk[] = [
  {
    id: "hunk-backoff",
    filePath: "src/runtime/scheduler.ts",
    rangeHeader: "@@ -42,6 +42,9 @@ export function scheduleRetry(job: JobContext)",
    summary: "Cap retry jitter to prevent worker queue spikes",
    lines: [
      { kind: "context", oldLine: 42, newLine: 42, code: "export function scheduleRetry(job: JobContext): number {" },
      { kind: "remove", oldLine: 43, code: "  const delay = Math.pow(2, job.attempts) * 250;" },
      { kind: "add", newLine: 43, code: "  const base = Math.min(Math.pow(2, job.attempts) * 200, 12_000);" },
      { kind: "add", newLine: 44, code: "  const jitter = Math.round(base * 0.15 * job.seedRatio);" },
      { kind: "add", newLine: 45, code: "  const delay = base + jitter;" },
      { kind: "context", oldLine: 44, newLine: 46, code: "  return Math.max(delay, job.minDelayMs);" },
      { kind: "context", oldLine: 45, newLine: 47, code: "}" },
    ],
  },
  {
    id: "hunk-cache-ttl",
    filePath: "src/cache/key-store.ts",
    rangeHeader: "@@ -108,5 +108,7 @@ export function resolveCacheKey(scope: string, sha: string)",
    summary: "Include schema revision inside deterministic cache key",
    lines: [
      { kind: "context", oldLine: 108, newLine: 108, code: "export function resolveCacheKey(scope: string, sha: string): string {" },
      { kind: "remove", oldLine: 109, code: "  return `${scope}:${sha.slice(0, 7)}`;" },
      { kind: "add", newLine: 109, code: "  const rev = process.env.FORGE_SCHEMA_REV ?? \"v2\";" },
      { kind: "add", newLine: 110, code: "  return `${scope}:${rev}:${sha.slice(0, 7)}`;" },
      { kind: "context", oldLine: 110, newLine: 111, code: "}" },
    ],
  },
];

export interface PatchDiffViewerProps {
  hunks?: PatchDiffHunk[];
  compact?: boolean;
  defaultShowContext?: boolean;
  onApplyAccepted?: (acceptedIds: string[]) => void;
}

/**
 * Interactive Forge AI patch diff queue with dual line-number gutters,
 * colorblind-safe +/- signifiers, per-hunk accept/reject decisions, context folding,
 * and fgDiffHunkHighlight arrival cues.
 */
export function PatchDiffViewer({
  hunks = DEFAULT_HUNKS,
  compact = false,
  defaultShowContext = true,
  onApplyAccepted,
}: PatchDiffViewerProps) {
  const [decisions, setDecisions] = useState<Record<string, HunkDecision>>({});
  const [showContext, setShowContext] = useState(defaultShowContext);
  const [appliedCount, setAppliedCount] = useState<number | null>(null);

  const stats = useMemo(() => {
    let additions = 0;
    let deletions = 0;
    let accepted = 0;
    let rejected = 0;
    for (const hunk of hunks) {
      const state = decisions[hunk.id] ?? "pending";
      if (state === "accepted") accepted += 1;
      if (state === "rejected") rejected += 1;
      for (const line of hunk.lines) {
        if (line.kind === "add") additions += 1;
        if (line.kind === "remove") deletions += 1;
      }
    }
    return {
      additions,
      deletions,
      accepted,
      rejected,
      pending: hunks.length - accepted - rejected,
    };
  }, [hunks, decisions]);

  const setHunkDecision = (id: string, next: HunkDecision) => {
    setAppliedCount(null);
    setDecisions((prev) => ({ ...prev, [id]: next }));
  };

  const handleAcceptAll = () => {
    const next: Record<string, HunkDecision> = {};
    for (const hunk of hunks) next[hunk.id] = "accepted";
    setAppliedCount(null);
    setDecisions(next);
  };

  const handleReset = () => {
    setAppliedCount(null);
    setDecisions({});
  };

  const handleApply = () => {
    const acceptedIds = hunks
      .filter((h) => (decisions[h.id] ?? "pending") === "accepted")
      .map((h) => h.id);
    setAppliedCount(acceptedIds.length);
    onApplyAccepted?.(acceptedIds);
  };

  if (hunks.length === 0) {
    return (
      <div className="fg-pane flex flex-col items-center justify-center px-6 py-10 text-center">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] bg-[var(--muted)] text-[var(--muted-foreground)]">
          <Code className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="mt-3 text-sm font-medium text-[var(--foreground)]">No pending patch hunks</p>
        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          All agent edits are reviewed and synced to your branch.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Queue Summary Toolbar */}
      <div className="fg-pane flex flex-wrap items-center justify-between gap-2.5 px-3.5 py-2.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--foreground)]">
            <Sparkle className="h-3.5 w-3.5 text-[var(--primary)]" weight="fill" aria-hidden="true" />
            <span>Agent Patch Queue</span>
          </span>

          <span className="fg-mono inline-flex items-center gap-1.5 rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--muted)] px-2 py-0.5 text-[11px]">
            <span style={{ color: "var(--fg-diff-add-ink)" }}>+{stats.additions}</span>
            <span className="text-[var(--muted-foreground)]">/</span>
            <span style={{ color: "var(--fg-diff-remove-ink)" }}>-{stats.deletions}</span>
          </span>

          <span className="fg-mono text-[11px] text-[var(--muted-foreground)]">
            {stats.accepted} accepted · {stats.rejected} rejected · {stats.pending} pending
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowContext((prev) => !prev)}
            aria-pressed={showContext}
            className="fg-btn-secondary px-2.5 py-1 text-[11.5px]"
          >
            {showContext ? "Hide context" : "Show context"}
          </button>

          <button
            type="button"
            onClick={handleAcceptAll}
            className="fg-btn-secondary px-2.5 py-1 text-[11.5px]"
          >
            <Check className="h-3 w-3" aria-hidden="true" />
            <span>Accept all</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset hunk decisions"
            className="fg-btn-secondary px-2 py-1 text-[11.5px]"
          >
            <ArrowsClockwise className="h-3 w-3" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleApply}
            disabled={stats.accepted === 0}
            className="fg-btn-primary px-3 py-1 text-[11.5px] disabled:opacity-45"
          >
            <CheckCircle className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
            <span>Apply {stats.accepted > 0 ? `${stats.accepted} ` : ""}hunks</span>
          </button>
        </div>
      </div>

      {appliedCount !== null && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center justify-between rounded-[var(--radius-btn)] border px-3 py-2 text-xs"
          style={{
            backgroundColor: "var(--success-wash)",
            borderColor: "var(--success-border)",
            color: "var(--fg-diff-add-ink)",
          }}
        >
          <span className="font-mono">
            Applied {appliedCount} accepted {appliedCount === 1 ? "hunk" : "hunks"} to working tree.
          </span>
          <button
            type="button"
            onClick={() => setAppliedCount(null)}
            aria-label="Dismiss apply confirmation"
            className="rounded-[var(--radius-xs)] p-0.5 hover:bg-[var(--secondary)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Hunk Stack */}
      {hunks.map((hunk) => {
        const decision = decisions[hunk.id] ?? "pending";
        const visibleLines = showContext
          ? hunk.lines
          : hunk.lines.filter((line) => line.kind !== "context");

        const borderColor =
          decision === "accepted"
            ? "var(--diff-add-border)"
            : decision === "rejected"
              ? "var(--diff-remove-border)"
              : "var(--border)";

        return (
          <article
            key={hunk.id}
            style={{ borderColor }}
            className="fg-pane fg-diff-hunk-enter overflow-hidden transition-colors"
          >
            {/* Hunk Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--fg-gutter)] px-3 py-2">
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <FileCode className="h-3.5 w-3.5 shrink-0 text-[var(--highlight)]" aria-hidden="true" />
                <span className="truncate font-mono text-[12px] font-medium text-[var(--foreground)]">
                  {hunk.filePath}
                </span>
                <span className="hidden text-xs text-[var(--muted-foreground)] sm:inline">
                  — {hunk.summary}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <span
                  className="rounded-[var(--radius-pill)] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em]"
                  style={
                    decision === "accepted"
                      ? {
                          backgroundColor: "var(--diff-add-wash)",
                          borderColor: "var(--diff-add-border)",
                          color: "var(--fg-diff-add-ink)",
                        }
                      : decision === "rejected"
                        ? {
                            backgroundColor: "var(--diff-remove-wash)",
                            borderColor: "var(--diff-remove-border)",
                            color: "var(--fg-diff-remove-ink)",
                          }
                        : {
                            backgroundColor: "var(--accent-wash)",
                            borderColor: "var(--accent-border)",
                            color: "var(--primary)",
                          }
                  }
                >
                  {decision}
                </span>

                <button
                  type="button"
                  onClick={() => setHunkDecision(hunk.id, decision === "accepted" ? "pending" : "accepted")}
                  aria-pressed={decision === "accepted"}
                  className="inline-flex items-center gap-1 rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono text-[11px] font-medium text-[var(--foreground)] hover:border-[var(--diff-add-border)]"
                >
                  <Check className="h-3 w-3" style={{ color: "var(--fg-diff-add-ink)" }} aria-hidden="true" />
                  <span>Accept</span>
                </button>

                <button
                  type="button"
                  onClick={() => setHunkDecision(hunk.id, decision === "rejected" ? "pending" : "rejected")}
                  aria-pressed={decision === "rejected"}
                  className="inline-flex items-center gap-1 rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono text-[11px] font-medium text-[var(--foreground)] hover:border-[var(--diff-remove-border)]"
                >
                  <X className="h-3 w-3" style={{ color: "var(--fg-diff-remove-ink)" }} aria-hidden="true" />
                  <span>Reject</span>
                </button>
              </div>
            </div>

            {/* Range Subheader */}
            <div className="border-b border-[var(--border)] bg-[var(--muted)] px-3 py-1 font-mono text-[11px] text-[var(--highlight)]">
              {hunk.rangeHeader}
            </div>

            {/* Diff Rows */}
            <div className="overflow-x-auto bg-[var(--surface)]">
              <table className="w-full border-collapse font-mono text-[12.5px]">
                <tbody className={decision === "rejected" ? "opacity-55" : ""}>
                  {visibleLines.map((line, idx) => {
                    const rowClass =
                      line.kind === "add"
                        ? "fg-diff-line-add"
                        : line.kind === "remove"
                          ? "fg-diff-line-remove"
                          : "";
                    const gutterBg =
                      line.kind === "add"
                        ? "var(--diff-add-gutter)"
                        : line.kind === "remove"
                          ? "var(--diff-remove-gutter)"
                          : "var(--fg-gutter)";
                    const signColor =
                      line.kind === "add"
                        ? "var(--fg-diff-add-ink)"
                        : line.kind === "remove"
                          ? "var(--fg-diff-remove-ink)"
                          : "var(--muted-foreground)";
                    const signChar = line.kind === "add" ? "+" : line.kind === "remove" ? "-" : " ";
                    const padY = compact ? "py-0.5" : "py-1";

                    return (
                      <tr key={`${hunk.id}-${idx}`} className={rowClass}>
                        <td
                          style={{ backgroundColor: gutterBg }}
                          className={`fg-mono w-10 select-none border-r border-[var(--border)] px-2 ${padY} text-right text-[11px] text-[var(--muted-foreground)]`}
                        >
                          {line.oldLine ?? ""}
                        </td>
                        <td
                          style={{ backgroundColor: gutterBg }}
                          className={`fg-mono w-10 select-none border-r border-[var(--border)] px-2 ${padY} text-right text-[11px] text-[var(--muted-foreground)]`}
                        >
                          {line.newLine ?? ""}
                        </td>
                        <td
                          style={{ color: signColor }}
                          className={`w-6 select-none px-1.5 ${padY} text-center font-semibold`}
                          aria-label={
                            line.kind === "add"
                              ? "Added line"
                              : line.kind === "remove"
                                ? "Removed line"
                                : "Context line"
                          }
                        >
                          {signChar}
                        </td>
                        <td className={`whitespace-pre pr-4 ${padY} text-[var(--foreground)]`}>
                          {line.code}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </article>
        );
      })}
    </div>
  );
}
