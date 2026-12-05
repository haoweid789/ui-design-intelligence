"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowsClockwise,
  Check,
  CheckCircle,
  Copy,
  GitBranch,
  Play,
  TerminalWindow,
  Warning,
} from "@phosphor-icons/react";

export interface TerminalBlock {
  id: string;
  cwd: string;
  branch: string;
  command: string;
  exitCode: number;
  durationMs: number;
  output: string[];
}

const DEFAULT_BLOCKS: TerminalBlock[] = [
  {
    id: "blk-typecheck",
    cwd: "~/northstar-engine",
    branch: "feat/patch-queue",
    command: "tsc --noEmit --strict",
    exitCode: 0,
    durationMs: 418,
    output: [
      "Checked 48 source files in 418 ms.",
      "0 type errors · strict null checks passed.",
    ],
  },
  {
    id: "blk-tests",
    cwd: "~/northstar-engine",
    branch: "feat/patch-queue",
    command: "node --test tests/scheduler.test.ts",
    exitCode: 0,
    durationMs: 142,
    output: [
      "PASS scheduler retry jitter stays bounded under 12000ms (18.4ms)",
      "PASS cache key encodes active schema revision (6.2ms)",
      "tests 2 · pass 2 · fail 0",
    ],
  },
];

const QUICK_COMMANDS = ["git status --short", "npm run lint", "forge diff --stat"];

function simulateOutput(command: string): { exitCode: number; durationMs: number; output: string[] } {
  const normalized = command.trim().toLowerCase();
  if (normalized.startsWith("git status")) {
    return {
      exitCode: 0,
      durationMs: 38,
      output: [
        " M src/runtime/scheduler.ts",
        " M src/cache/key-store.ts",
        " A src/agent/patch-runner.ts",
      ],
    };
  }
  if (normalized.includes("lint")) {
    return {
      exitCode: 0,
      durationMs: 264,
      output: ["Scanned 48 files · 0 errors · 0 warnings."],
    };
  }
  if (normalized.includes("diff")) {
    return {
      exitCode: 0,
      durationMs: 52,
      output: [
        "src/runtime/scheduler.ts | 4 +++-",
        "src/cache/key-store.ts   | 3 ++-",
        "2 files changed, 5 insertions(+), 2 deletions(-)",
      ],
    };
  }
  if (normalized.includes("fail")) {
    return {
      exitCode: 1,
      durationMs: 96,
      output: ["AssertionError: expected exit code 0, received 1 in smoke suite."],
    };
  }
  return {
    exitCode: 0,
    durationMs: 112,
    output: [`Executed "${command.trim()}" cleanly in workspace sandbox.`],
  };
}

export interface BlockTerminalPanelProps {
  initialBlocks?: TerminalBlock[];
  cwd?: string;
  branch?: string;
  showTimestamps?: boolean;
  onRunCommand?: (command: string) => void;
}

/**
 * Block-based Forge developer terminal grouping each command with branch badge,
 * exit code pill, tabular duration, copy/rerun triggers, interactive prompt execution,
 * and automatic offscreen pause on the blinking amber agent caret.
 */
export function BlockTerminalPanel({
  initialBlocks = DEFAULT_BLOCKS,
  cwd = "~/northstar-engine",
  branch = "feat/patch-queue",
  showTimestamps = true,
  onRunCommand,
}: BlockTerminalPanelProps) {
  const [blocks, setBlocks] = useState<TerminalBlock[]>(initialBlocks);
  const [commandInput, setCommandInput] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [offscreen, setOffscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setOffscreen(!entry.isIntersecting || document.hidden);
        }
      },
      { threshold: 0.05 },
    );

    const onVisChange = () => {
      if (document.hidden) setOffscreen(true);
    };

    io.observe(el);
    document.addEventListener("visibilitychange", onVisChange);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, []);

  const appendBlock = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;
    const result = simulateOutput(trimmed);
    const nextBlock: TerminalBlock = {
      id: `blk-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      cwd,
      branch,
      command: trimmed,
      exitCode: result.exitCode,
      durationMs: result.durationMs,
      output: result.output,
    };
    setBlocks((prev) => [...prev, nextBlock]);
    onRunCommand?.(trimmed);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!commandInput.trim()) return;
    appendBlock(commandInput);
    setCommandInput("");
  };

  const handleCopy = async (block: TerminalBlock) => {
    const payload = `$ ${block.command}\n${block.output.join("\n")}`;
    try {
      await navigator.clipboard?.writeText(payload);
    } catch {
      // Clipboard API may be restricted in headless contexts
    }
    setCopiedId(block.id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === block.id ? null : current));
    }, 1600);
  };

  return (
    <div
      ref={containerRef}
      data-offscreen={offscreen ? "true" : "false"}
      className="fg-pane overflow-hidden"
    >
      {/* Terminal Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--fg-gutter)] px-3.5 py-2">
        <div className="flex items-center gap-2">
          <TerminalWindow className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
          <span className="text-xs font-semibold text-[var(--foreground)]">Block Terminal</span>
          <span
            className="inline-flex items-center gap-1 rounded-[var(--radius-pill)] border px-2 py-0.5 font-mono text-[10px] font-medium"
            style={{
              backgroundColor: "var(--highlight-wash)",
              borderColor: "var(--highlight-border)",
              color: "var(--highlight)",
            }}
          >
            <GitBranch className="h-2.5 w-2.5" aria-hidden="true" />
            <span>{branch}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => appendBlock(cmd)}
              className="rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--muted-foreground)] transition-colors hover:border-[var(--fg-border-strong)] hover:text-[var(--foreground)]"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      {/* Execution Block Ledger */}
      <div className="max-h-[300px] space-y-2.5 overflow-y-auto bg-[var(--background)] p-3">
        {blocks.map((block) => {
          const ok = block.exitCode === 0;
          const isCopied = copiedId === block.id;
          return (
            <div
              key={block.id}
              className="fg-terminal-block-enter overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--fg-gutter)] px-3 py-1.5">
                <div className="flex min-w-0 items-center gap-2 font-mono text-[11.5px]">
                  <span className="text-[var(--muted-foreground)]">{block.cwd}</span>
                  <span className="text-[var(--primary)] font-semibold">$</span>
                  <span className="truncate font-medium text-[var(--foreground)]">
                    {block.command}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <span
                    className="fg-mono inline-flex items-center gap-1 rounded-[var(--radius-pill)] border px-2 py-0.5 text-[10px] font-semibold"
                    style={
                      ok
                        ? {
                            backgroundColor: "var(--success-wash)",
                            borderColor: "var(--success-border)",
                            color: "var(--fg-diff-add-ink)",
                          }
                        : {
                            backgroundColor: "var(--destructive-wash)",
                            borderColor: "var(--destructive-border)",
                            color: "var(--fg-diff-remove-ink)",
                          }
                    }
                  >
                    {ok ? (
                      <CheckCircle className="h-3 w-3" weight="fill" aria-hidden="true" />
                    ) : (
                      <Warning className="h-3 w-3" weight="fill" aria-hidden="true" />
                    )}
                    <span>EXIT {block.exitCode}</span>
                  </span>

                  {showTimestamps && (
                    <span className="fg-mono text-[10.5px] text-[var(--muted-foreground)]">
                      {block.durationMs} ms
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => handleCopy(block)}
                    aria-label={`Copy output for ${block.command}`}
                    className="inline-flex items-center gap-1 rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3 w-3 text-[var(--success)]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <Copy className="h-3 w-3" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => appendBlock(block.command)}
                    aria-label={`Rerun ${block.command}`}
                    className="inline-flex items-center rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  >
                    <ArrowsClockwise className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <pre className="overflow-x-auto px-3 py-2 font-mono text-[12px] leading-[1.55] text-[var(--fg-ink-secondary)]">
                {block.output.join("\n")}
              </pre>
            </div>
          );
        })}
      </div>

      {/* Live Prompt Composer */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-3 py-2"
      >
        <span className="font-mono text-xs font-semibold text-[var(--primary)]" aria-hidden="true">
          $
        </span>
        <span className="fg-agent-caret" aria-hidden="true" />
        <input
          type="text"
          value={commandInput}
          onChange={(e) => setCommandInput(e.target.value)}
          placeholder="Run command (e.g. git status --short, npm run lint)..."
          aria-label="Run workspace terminal command"
          className="w-full bg-transparent font-mono text-[12.5px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
        />
        <button
          type="submit"
          className="fg-btn-primary shrink-0 px-2.5 py-1 text-[11.5px]"
        >
          <Play className="h-3 w-3" weight="fill" aria-hidden="true" />
          <span>Run</span>
        </button>
      </form>
    </div>
  );
}
