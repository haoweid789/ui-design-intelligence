"use client";

import { useEffect, useRef, useState } from "react";
import {
  CaretDown,
  CaretRight,
  ChatText,
  Check,
  Copy,
  FileCode,
  Plus,
} from "@phosphor-icons/react";

export type DiffLineKind = "hunk" | "context" | "add" | "del";

export interface DiffLine {
  id: string;
  kind: DiffLineKind;
  oldLine?: number;
  newLine?: number;
  content: string;
}

export interface PullRequestDiffCardProps {
  filePath?: string;
  commitSha?: string;
  defaultMode?: "unified" | "split";
  lines?: DiffLine[];
  onAddComment?: (lineId: string, body: string) => void;
}

const DEFAULT_LINES: DiffLine[] = [
  {
    id: "h1",
    kind: "hunk",
    content: "@@ -41,8 +41,12 @@ func (p *ConnectionPool) Drain(ctx context.Context) error {",
  },
  {
    id: "l1",
    kind: "context",
    oldLine: 41,
    newLine: 41,
    content: "    p.mu.Lock()",
  },
  {
    id: "l2",
    kind: "del",
    oldLine: 42,
    content: "    p.draining = true",
  },
  {
    id: "l3",
    kind: "del",
    oldLine: 43,
    content: "    deadline := time.Now().Add(5 * time.Second)",
  },
  {
    id: "l4",
    kind: "add",
    newLine: 42,
    content: "    if p.draining.Swap(true) {",
  },
  {
    id: "l5",
    kind: "add",
    newLine: 43,
    content: "        p.mu.Unlock()",
  },
  {
    id: "l6",
    kind: "add",
    newLine: 44,
    content: "        return ErrPoolAlreadyDraining",
  },
  {
    id: "l7",
    kind: "add",
    newLine: 45,
    content: "    }",
  },
  {
    id: "l8",
    kind: "add",
    newLine: 46,
    content: "    deadline := p.clock.Now().Add(p.cfg.DrainGraceWindow)",
  },
  {
    id: "l9",
    kind: "context",
    oldLine: 44,
    newLine: 47,
    content: "    p.mu.Unlock()",
  },
  {
    id: "l10",
    kind: "context",
    oldLine: 45,
    newLine: 48,
    content: "    return p.awaitZeroInflight(ctx, deadline)",
  },
];

/**
 * Gitforge pull-request diff card supporting Unified/Split toggle, file collapse,
 * one-click path copy with aria-live feedback, and inline line-level review comments.
 */
export function PullRequestDiffCard({
  filePath = "pkg/pool/drain.go",
  commitSha = "9f4a2e1",
  defaultMode = "unified",
  lines = DEFAULT_LINES,
  onAddComment,
}: PullRequestDiffCardProps) {
  const [mode, setMode] = useState<"unified" | "split">(defaultMode);
  const [collapsed, setCollapsed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [commentLineId, setCommentLineId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [commentsByLine, setCommentsByLine] = useState<Record<string, string[]>>({
    l8: ["Verified drain grace window defaults to 15s in staging config."],
  });
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const additions = lines.filter((l) => l.kind === "add").length;
  const deletions = lines.filter((l) => l.kind === "del").length;

  const handleCopyPath = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(filePath);
      }
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const submitComment = (lineId: string) => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    setCommentsByLine((prev) => ({
      ...prev,
      [lineId]: [...(prev[lineId] ?? []), trimmed],
    }));
    onAddComment?.(lineId, trimmed);
    setDraft("");
    setCommentLineId(null);
  };

  const rowSurface = (kind: DiffLineKind) => {
    if (kind === "add") {
      return {
        row: { backgroundColor: "var(--gf-diff-add-bg)" },
        gutter: {
          backgroundColor: "var(--gf-diff-add-gutter)",
          borderLeft: "3px solid var(--gf-diff-add-bar)",
        },
        symbol: "+",
        symbolColor: "var(--success)",
      };
    }
    if (kind === "del") {
      return {
        row: { backgroundColor: "var(--gf-diff-del-bg)" },
        gutter: {
          backgroundColor: "var(--gf-diff-del-gutter)",
          borderLeft: "3px solid var(--gf-diff-del-bar)",
        },
        symbol: "-",
        symbolColor: "var(--destructive)",
      };
    }
    return {
      row: { backgroundColor: "var(--card)" },
      gutter: {
        backgroundColor: "var(--surface)",
        borderLeft: "3px solid transparent",
      },
      symbol: " ",
      symbolColor: "var(--gf-faint)",
    };
  };

  return (
    <section
      aria-label={`Diff for ${filePath}`}
      className="gf-card overflow-hidden"
    >
      <div className="gf-card-header flex flex-wrap items-center justify-between gap-2 px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-expanded={!collapsed}
            aria-label={collapsed ? `Expand ${filePath}` : `Collapse ${filePath}`}
            className="rounded-[var(--radius-xs)] p-1 text-[var(--muted-foreground)] hover:bg-[var(--gf-surface-hover)] hover:text-[var(--foreground)]"
          >
            {collapsed ? (
              <CaretRight className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <CaretDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <FileCode className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
          <span className="gf-mono truncate text-xs font-semibold text-[var(--foreground)]">
            {filePath}
          </span>

          <button
            type="button"
            onClick={handleCopyPath}
            aria-label={`Copy path ${filePath}`}
            className="inline-flex items-center gap-1 rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5 text-[11px] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          >
            {copied ? (
              <Check className="h-3 w-3 text-[var(--success)]" weight="bold" aria-hidden="true" />
            ) : (
              <Copy className="h-3 w-3" aria-hidden="true" />
            )}
            <span className="sr-only" aria-live="polite">
              {copied ? "File path copied" : ""}
            </span>
          </button>

          <span className="gf-mono hidden rounded-[var(--radius-xs)] bg-[var(--muted)] px-1.5 py-0.5 text-[10.5px] text-[var(--muted-foreground)] sm:inline">
            {commitSha}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="gf-mono flex items-center gap-1.5 text-xs font-semibold" aria-label={`${additions} additions and ${deletions} deletions`}>
            <span className="text-[var(--success)]">+{additions}</span>
            <span className="text-[var(--destructive)]">-{deletions}</span>
          </div>

          <div
            role="tablist"
            aria-label="Diff display layout"
            className="inline-flex rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-0.5"
          >
            {(["unified", "split"] as const).map((layout) => {
              const active = mode === layout;
              return (
                <button
                  key={layout}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(layout)}
                  className={`rounded-[var(--radius-xs)] px-2 py-0.5 text-[11px] font-medium capitalize transition-colors ${
                    active
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {layout}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {!collapsed && (
        <div className="gf-panel-fade overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="sr-only">
              <tr>
                <th>Old line</th>
                <th>New line</th>
                <th>Diff line</th>
              </tr>
            </thead>
            <tbody className="gf-mono text-[12.5px] leading-[1.6]">
              {lines.map((line) => {
                if (line.kind === "hunk") {
                  return (
                    <tr
                      key={line.id}
                      style={{ backgroundColor: "var(--gf-diff-hunk-bg)" }}
                      className="border-y border-[var(--border)]"
                    >
                      <td
                        colSpan={mode === "split" ? 4 : 3}
                        style={{ color: "var(--gf-diff-hunk-ink)" }}
                        className="px-3 py-1.5 text-[11.5px] font-medium"
                      >
                        {line.content}
                      </td>
                    </tr>
                  );
                }

                const sty = rowSurface(line.kind);
                const lineComments = commentsByLine[line.id] ?? [];

                return (
                  <tr
                    key={`${mode}-${line.id}`}
                    style={sty.row}
                    className="gf-diff-row-enter group border-b border-[var(--gf-border-muted)] last:border-b-0"
                  >
                    <td
                      style={sty.gutter}
                      className="w-11 select-none px-2 py-0.5 text-right text-[11px] text-[var(--gf-faint)]"
                    >
                      {line.oldLine ?? ""}
                    </td>
                    <td
                      style={{ backgroundColor: sty.gutter.backgroundColor }}
                      className="w-11 select-none border-r border-[var(--border)] px-2 py-0.5 text-right text-[11px] text-[var(--gf-faint)]"
                    >
                      {line.newLine ?? ""}
                    </td>
                    {mode === "split" && (
                      <td className="w-1/2 border-r border-[var(--border)] px-3 py-0.5 align-top whitespace-pre text-[var(--foreground)]">
                        {line.kind === "add" ? (
                          <span className="text-[var(--gf-faint)]"> </span>
                        ) : (
                          <>
                            <span style={{ color: sty.symbolColor }} className="mr-2 select-none font-semibold">
                              {line.kind === "del" ? "-" : " "}
                            </span>
                            {line.content}
                          </>
                        )}
                      </td>
                    )}
                    <td className="px-3 py-0.5 align-top whitespace-pre text-[var(--foreground)]">
                      <div className="flex items-start justify-between gap-2">
                        <span className="min-w-0">
                          <span style={{ color: sty.symbolColor }} className="mr-2 select-none font-semibold">
                            {mode === "split" && line.kind === "del" ? " " : sty.symbol}
                          </span>
                          {mode === "split" && line.kind === "del" ? "" : line.content}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setCommentLineId((prev) => (prev === line.id ? null : line.id))
                          }
                          aria-label={`Add review comment on line ${line.newLine ?? line.oldLine ?? ""}`}
                          className="shrink-0 rounded-[var(--radius-xs)] border border-[var(--accent-border)] bg-[var(--primary)] p-0.5 text-[var(--primary-foreground)] opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
                        >
                          <Plus className="h-3 w-3" weight="bold" aria-hidden="true" />
                        </button>
                      </div>

                      {lineComments.length > 0 && (
                        <div className="mt-1.5 space-y-1.5 whitespace-normal font-sans">
                          {lineComments.map((text, idx) => (
                            <div
                              key={idx}
                              className="gf-panel-fade flex items-start gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs text-[var(--foreground)]"
                            >
                              <ChatText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--gf-link)]" aria-hidden="true" />
                              <div>
                                <span className="font-semibold">sara-okafor</span>
                                <span className="ml-1.5 text-[var(--muted-foreground)]">{text}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {commentLineId === line.id && (
                        <div className="gf-panel-fade mt-2 whitespace-normal rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-2.5 font-sans">
                          <label htmlFor={`review-comment-${line.id}`} className="sr-only">
                            Review comment
                          </label>
                          <textarea
                            id={`review-comment-${line.id}`}
                            rows={2}
                            value={draft}
                            onChange={(e) => setDraft(e.target.value)}
                            placeholder="Leave an inline review comment..."
                            className="w-full rounded-[var(--radius-xs)] border border-[var(--input)] bg-[var(--surface)] px-2.5 py-1.5 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--ring)] focus:outline-none"
                          />
                          <div className="mt-2 flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setCommentLineId(null);
                                setDraft("");
                              }}
                              className="gf-btn-secondary px-2.5 py-1 text-xs"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => submitComment(line.id)}
                              className="gf-btn-primary px-2.5 py-1 text-xs"
                            >
                              Add comment
                            </button>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
