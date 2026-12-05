"use client";

import { useState } from "react";
import { Check, Copy, TerminalWindow as Terminal } from "@phosphor-icons/react";

export interface BuildLogEntry {
  time: string;
  phase: string;
  message: string;
  level?: "info" | "success" | "warn" | "error";
}

export function BuildLogStream({
  deploymentId,
  logs,
}: {
  deploymentId: string;
  logs: BuildLogEntry[];
}) {
  const [copyState, setCopyState] = useState<"idle" | "ok" | "error">("idle");

  const handleCopy = async () => {
    const raw = logs.map((l) => `${l.time} [${l.phase}] ${l.message}`).join("\n");
    try {
      await navigator.clipboard.writeText(raw);
      setCopyState("ok");
    } catch {
      setCopyState("error");
    }
    setTimeout(() => setCopyState("idle"), 1800);
  };

  return (
    <div className="overflow-hidden rounded-[8px] border border-[var(--border)] bg-[var(--terminal-bg)] text-[var(--terminal-foreground)]">
      <div className="flex items-center justify-between border-b border-[var(--terminal-border)] bg-[var(--terminal-header)] px-3.5 py-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--terminal-muted)]">
          <Terminal aria-hidden="true" className="h-3.5 w-3.5 text-[var(--terminal-foreground)]" />
          <span className="tabular-nums">Build Logs · {deploymentId}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-live="polite"
          className="inline-flex cursor-pointer items-center gap-1 rounded-[6px] border border-[var(--terminal-border)] px-2 py-0.5 font-mono text-[10px] text-[var(--terminal-foreground)] transition-colors hover:bg-[var(--terminal-border)]"
        >
          {copyState === "ok" ? (
            <Check aria-hidden="true" className="h-3 w-3 text-[var(--chart-3)]" />
          ) : (
            <Copy aria-hidden="true" className="h-3 w-3" />
          )}
          <span>
            {copyState === "ok" ? "Copied" : copyState === "error" ? "Copy failed" : "Copy logs"}
          </span>
        </button>
      </div>

      <div
        role="log"
        aria-label={`Build log output for ${deploymentId}`}
        className="max-h-56 space-y-1 overflow-y-auto p-3.5 font-mono text-[11px] leading-relaxed"
      >
        {logs.map((entry, idx) => (
          <div
            key={`${entry.time}-${idx}`}
            style={{ animationDelay: `${Math.min(idx * 24, 240)}ms` }}
            className="mo-log-line flex flex-wrap gap-x-3 sm:flex-nowrap"
          >
            <span className="shrink-0 tabular-nums text-[var(--terminal-faint)]">{entry.time}</span>
            <span
              className={`shrink-0 ${
                entry.level === "error"
                  ? "text-[var(--destructive)]"
                  : entry.level === "warn"
                  ? "text-[var(--chart-4)]"
                  : entry.level === "success"
                  ? "text-[var(--chart-3)]"
                  : "text-[var(--terminal-muted)]"
              }`}
            >
              [{entry.phase}]
            </span>
            <span className="text-[var(--terminal-foreground)]">{entry.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
