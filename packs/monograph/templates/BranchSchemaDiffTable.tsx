"use client";

import { useState } from "react";
import {
  Check,
  CheckCircle,
  Copy,
  GitBranch,
  GitMerge,
  ShieldCheck,
  Warning,
} from "@phosphor-icons/react";

export interface DdlDiffLine {
  lineNo: number;
  kind: "context" | "add" | "remove";
  sql: string;
}

export interface SchemaBranchDiff {
  id: string;
  branchName: string;
  baseBranch: string;
  tableName: string;
  lockSafety: "online" | "caution";
  lockDurationLabel: string;
  estimatedRows: number;
  state: "open" | "merged" | "blocked";
  lines: DdlDiffLine[];
}

export interface BranchSchemaDiffTableProps {
  branches?: SchemaBranchDiff[];
  showAsciiBorders?: boolean;
  onDeployBranch?: (branchId: string) => void;
}

const DEFAULT_BRANCHES: SchemaBranchDiff[] = [
  {
    id: "br-billing-idx",
    branchName: "feat/billing-index",
    baseBranch: "main",
    tableName: "northstar_invoices",
    lockSafety: "online",
    lockDurationLabel: "0 ms table lock (shadow copy)",
    estimatedRows: 14820400,
    state: "open",
    lines: [
      { lineNo: 14, kind: "context", sql: "CREATE TABLE northstar_invoices (" },
      { lineNo: 15, kind: "context", sql: "  id BIGINT UNSIGNED NOT NULL PRIMARY KEY," },
      { lineNo: 16, kind: "context", sql: "  tenant_id VARCHAR(48) NOT NULL," },
      { lineNo: 17, kind: "remove", sql: "  KEY idx_tenant (tenant_id)" },
      { lineNo: 18, kind: "add", sql: "  settled_at TIMESTAMP NULL DEFAULT NULL," },
      { lineNo: 19, kind: "add", sql: "  KEY idx_tenant_settled (tenant_id, settled_at DESC)" },
      { lineNo: 20, kind: "context", sql: ") ENGINE=InnoDB;" },
    ],
  },
  {
    id: "br-audit-ttl",
    branchName: "feat/audit-retention",
    baseBranch: "main",
    tableName: "kestrel_query_audit",
    lockSafety: "caution",
    lockDurationLabel: "Shadow rewrite queued (~42 s)",
    estimatedRows: 62410900,
    state: "open",
    lines: [
      { lineNo: 8, kind: "context", sql: "ALTER TABLE kestrel_query_audit" },
      { lineNo: 9, kind: "remove", sql: "  DROP COLUMN legacy_trace_blob," },
      { lineNo: 10, kind: "add", sql: "  ADD COLUMN retention_tier SMALLINT NOT NULL DEFAULT 90," },
      { lineNo: 11, kind: "add", sql: "  ADD INDEX idx_retention_created (retention_tier, created_at);" },
    ],
  },
];

/**
 * Monograph interactive branch schema DDL diff viewer with zero-downtime lock check,
 * clipboard copy feedback, and live deploy request state transition.
 */
export function BranchSchemaDiffTable({
  branches = DEFAULT_BRANCHES,
  showAsciiBorders = true,
  onDeployBranch,
}: BranchSchemaDiffTableProps) {
  const [items, setItems] = useState<SchemaBranchDiff[]>(branches);
  const [activeId, setActiveId] = useState<string>(branches[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  const current = items.find((b) => b.id === activeId) ?? items[0];
  if (!current) {
    return (
      <div className="mg-box-dashed p-6 text-center text-[13px] text-[var(--muted-foreground)]">
        No open schema branches available for inspection.
      </div>
    );
  }

  function handleDeploy() {
    setItems((prev) =>
      prev.map((item) =>
        item.id === current.id ? { ...item, state: "merged" } : item,
      ),
    );
    onDeployBranch?.(current.id);
  }

  async function handleCopySql() {
    const text = current.lines
      .map((l) => `${l.kind === "add" ? "+" : l.kind === "remove" ? "-" : " "} ${l.sql}`)
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className={`mg-mono rounded-none bg-[var(--card)] text-[var(--card-foreground)] ${
        showAsciiBorders ? "mg-box" : "border border-[var(--border)]"
      }`}
    >
      <div className="flex flex-wrap border-b border-[var(--mg-rule)] bg-[var(--surface)]">
        {items.map((branch, idx) => {
          const isActive = branch.id === current.id;
          return (
            <button
              key={branch.id}
              type="button"
              onClick={() => setActiveId(branch.id)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-2 rounded-none px-4 py-2.5 text-[12px] font-semibold transition-colors ${
                idx > 0 ? "border-l border-[var(--mg-rule)]" : ""
              } ${
                isActive
                  ? "bg-[var(--highlight)] text-[var(--highlight-foreground)]"
                  : "bg-transparent text-[var(--foreground)] hover:bg-[var(--mg-surface-hover)]"
              }`}
            >
              <GitBranch size={13} weight="bold" aria-hidden="true" />
              <span>{branch.branchName}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3 text-[12px]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold text-[var(--foreground)]">
            {current.baseBranch} &lt;- {current.branchName}
          </span>
          <span className="text-[var(--muted-foreground)]">
            table: {current.tableName} ({current.estimatedRows.toLocaleString("en-US")} rows)
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] font-semibold"
            style={
              current.lockSafety === "online"
                ? {
                    backgroundColor: "var(--mg-emerald-wash)",
                    borderColor: "var(--mg-emerald-border)",
                    color: "var(--success)",
                  }
                : {
                    backgroundColor: "var(--mg-amber-wash)",
                    borderColor: "var(--mg-amber-border)",
                    color: "var(--warning)",
                  }
            }
          >
            {current.lockSafety === "online" ? (
              <ShieldCheck size={13} weight="bold" aria-hidden="true" />
            ) : (
              <Warning size={13} weight="bold" aria-hidden="true" />
            )}
            <span>{current.lockDurationLabel}</span>
          </span>

          <button
            type="button"
            onClick={handleCopySql}
            className="mg-btn-outline px-2.5 py-1 text-[11px]"
          >
            {copied ? (
              <>
                <Check size={12} weight="bold" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={12} weight="regular" aria-hidden="true" />
                <span>Copy DDL</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDeploy}
            disabled={current.state === "merged"}
            className="mg-btn-primary px-3 py-1 text-[11px] disabled:opacity-50"
          >
            {current.state === "merged" ? (
              <>
                <CheckCircle size={12} weight="fill" aria-hidden="true" />
                <span>Deployed</span>
              </>
            ) : (
              <>
                <GitMerge size={12} weight="bold" aria-hidden="true" />
                <span>Deploy Request</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto bg-[var(--mg-panel-inset)]">
        <table className="w-full border-collapse text-left text-[12px]">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--surface)] text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
              <th scope="col" className="w-12 px-3 py-1.5 text-right">Line</th>
              <th scope="col" className="w-8 px-2 py-1.5 text-center">Op</th>
              <th scope="col" className="px-3 py-1.5">DDL Statement</th>
            </tr>
          </thead>
          <tbody>
            {current.lines.map((row, idx) => {
              const rowStyle =
                row.kind === "add"
                  ? { backgroundColor: "var(--mg-emerald-wash)", color: "var(--success)" }
                  : row.kind === "remove"
                    ? { backgroundColor: "var(--mg-crimson-wash)", color: "var(--destructive)" }
                    : undefined;
              return (
                <tr
                  key={`${current.id}-${row.lineNo}`}
                  style={{ ...rowStyle, ["--mg-stagger" as string]: `${Math.min(idx * 18, 160)}ms` }}
                  className="mg-spec-snap border-b border-[var(--border)] last:border-b-0"
                >
                  <td className="px-3 py-1.5 text-right text-[var(--muted-foreground)]">
                    {row.lineNo}
                  </td>
                  <td className="px-2 py-1.5 text-center font-bold">
                    {row.kind === "add" ? "+" : row.kind === "remove" ? "-" : " "}
                  </td>
                  <td className="px-3 py-1.5 whitespace-pre font-medium">{row.sql}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
