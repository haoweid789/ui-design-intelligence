"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowClockwise,
  Pause,
  Play,
  SkipForward,
  TerminalWindow,
} from "@phosphor-icons/react";

export interface StreamLogLine {
  id: string;
  ts: string;
  stage: "PLAN" | "TOOL" | "GUARD" | "OUT";
  summary: string;
  verboseDetail: string;
  latencyMs: number;
  tokens: number;
}

export interface LiveAgentStreamPanelProps {
  command?: string;
  lines?: readonly StreamLogLine[];
  verbose?: boolean;
  className?: string;
}

const DEFAULT_LINES: readonly StreamLogLine[] = [
  {
    id: "l1",
    ts: "12:04:01.08",
    stage: "PLAN",
    summary: "Decomposed northstar-billing migration into 3 isolated diffs",
    verboseDetail: "planner=dag-v2 depth=3 sandbox=strict",
    latencyMs: 36,
    tokens: 2840,
  },
  {
    id: "l2",
    ts: "12:04:01.49",
    stage: "TOOL",
    summary: "fs.read(schema/invoices.sql) -> 184 lines verified",
    verboseDetail: "sha256=9a7e4f12 read_only=true",
    latencyMs: 42,
    tokens: 4610,
  },
  {
    id: "l3",
    ts: "12:04:01.94",
    stage: "GUARD",
    summary: "Policy check sql.migration_safe -> APPROVED (0 destructive drops)",
    verboseDetail: "rule=no-table-drop confidence=1.00",
    latencyMs: 28,
    tokens: 3120,
  },
  {
    id: "l4",
    ts: "12:04:02.31",
    stage: "OUT",
    summary: "Emitted signed patch artifact + trace #AO-742 (exit 0)",
    verboseDetail: "bytes=4182 duration_total=106ms",
    latencyMs: 118,
    tokens: 3710,
  },
];

/**
 * Agentops specular hairline terminal cockpit streaming live execution lines
 * with interactive Run / Pause / Step / Reset controls and offscreen pause guard.
 */
export function LiveAgentStreamPanel({
  command = "agentops run --supervisor --sandbox=strict northstar-billing",
  lines = DEFAULT_LINES,
  verbose = false,
  className = "",
}: LiveAgentStreamPanelProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(2);
  const [running, setRunning] = useState(true);
  const [offscreen, setOffscreen] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setOffscreen(!entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!running || offscreen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setVisibleCount((prev) => (prev >= lines.length ? 1 : prev + 1));
    }, 1500);
    return () => window.clearInterval(timer);
  }, [lines.length, offscreen, running]);

  const activeLines = lines.slice(0, visibleCount);
  const totalTokens = activeLines.reduce((acc, item) => acc + item.tokens, 0);

  const stageColor = (stage: StreamLogLine["stage"]) => {
    switch (stage) {
      case "PLAN":
        return "var(--ao-violet)";
      case "TOOL":
        return "var(--ao-sky)";
      case "GUARD":
        return "var(--ao-amber)";
      case "OUT":
        return "var(--highlight)";
    }
  };

  return (
    <section
      ref={hostRef}
      data-offscreen={offscreen ? "true" : "false"}
      aria-label="Live terminal agent execution cockpit"
      className={`ao-pane overflow-hidden ${className}`}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        style={{
          backgroundColor: "var(--ao-panel-inset)",
          borderColor: "var(--border)",
        }}
      >
        <div className="ao-mono flex items-center gap-2 text-xs min-w-0">
          <TerminalWindow size={15} weight="bold" style={{ color: "var(--highlight)" }} aria-hidden="true" />
          <span className="truncate font-semibold">{command}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRunning((prev) => !prev)}
            className="ao-btn-primary h-7 px-2.5 text-[11px]"
            aria-label={running ? "Pause live stream" : "Run live stream"}
          >
            {running ? <Pause size={12} weight="fill" aria-hidden="true" /> : <Play size={12} weight="fill" aria-hidden="true" />}
            <span>{running ? "Pause" : "Run"}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setVisibleCount((prev) => (prev >= lines.length ? 1 : prev + 1));
            }}
            className="ao-btn-outline h-7 px-2.5 text-[11px]"
            aria-label="Step next execution line"
          >
            <SkipForward size={12} weight="bold" aria-hidden="true" />
            <span>Step</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setVisibleCount(1);
              setRunning(true);
            }}
            className="ao-btn-outline h-7 w-7"
            aria-label="Reset terminal stream"
          >
            <ArrowClockwise size={12} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        className="ao-mono grid gap-2 p-4 text-xs"
        style={{ backgroundColor: "var(--ao-code-bg)", color: "var(--ao-code-foreground)" }}
      >
        {activeLines.map((line) => (
          <div key={line.id} className="ao-line-append flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-2 min-w-0">
              <span style={{ color: "var(--ao-code-muted)" }}>{line.ts}</span>
              <span style={{ color: stageColor(line.stage), fontWeight: 700 }}>[{line.stage}]</span>
              <span>{line.summary}</span>
              {verbose && (
                <span style={{ color: "var(--ao-code-muted)" }}>({line.verboseDetail})</span>
              )}
            </div>
            <span style={{ color: "var(--highlight)" }}>{line.latencyMs} ms</span>
          </div>
        ))}
        <div className="flex items-center gap-2 pt-1" style={{ color: "var(--ao-code-muted)" }}>
          <span>$</span>
          <span>{running ? "streaming tool calls..." : "paused — press Step or Run"}</span>
          <span className="ao-caret" aria-hidden="true" />
        </div>
      </div>

      <div
        className="ao-mono flex flex-wrap items-center justify-between gap-3 border-t px-4 py-2.5 text-[11px]"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
          color: "var(--muted-foreground)",
        }}
      >
        <span>
          Stages: <strong style={{ color: "var(--foreground)" }}>{visibleCount}/{lines.length}</strong>
        </span>
        <span>
          Tokens: <strong style={{ color: "var(--highlight)" }}>{totalTokens.toLocaleString("en-US")} tok</strong>
        </span>
        <span>
          Mode: <strong style={{ color: "var(--foreground)" }}>{verbose ? "Verbose" : "Compact"}</strong>
        </span>
      </div>
    </section>
  );
}
