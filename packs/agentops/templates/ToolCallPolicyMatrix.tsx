"use client";

import { ShieldCheck, ShieldWarning, Wrench } from "@phosphor-icons/react";

export type PolicyMode = "allow" | "prompt" | "deny";

export interface ToolPolicyRule {
  id: string;
  tool: string;
  scope: string;
  maxLatencyMs: number;
  mode: PolicyMode;
}

export interface ToolCallPolicyMatrixProps {
  rules: readonly ToolPolicyRule[];
  onChangeMode: (ruleId: string, nextMode: PolicyMode) => void;
  className?: string;
}

const MODES: readonly PolicyMode[] = ["allow", "prompt", "deny"];

/**
 * Agentops tool-call permission and guardrail policy matrix.
 * Allows operators to toggle Allow / Prompt / Deny rules per sandboxed tool.
 */
export function ToolCallPolicyMatrix({
  rules,
  onChangeMode,
  className = "",
}: ToolCallPolicyMatrixProps) {
  return (
    <section
      aria-label="Tool call guardrail policy matrix"
      className={`ao-card overflow-hidden ${className}`}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        style={{
          backgroundColor: "var(--ao-panel-inset)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex items-center gap-2">
          <ShieldCheck size={16} weight="bold" style={{ color: "var(--highlight)" }} aria-hidden="true" />
          <h2 className="ao-display text-sm">Tool-Call Guardrail Policy</h2>
        </div>
        <span className="ao-mono text-[11px]" style={{ color: "var(--muted-foreground)" }}>
          {rules.length} sandbox rules
        </span>
      </div>

      <div className="divide-y" style={{ borderColor: "var(--border)" }}>
        {rules.map((rule) => (
          <div
            key={rule.id}
            className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="min-w-0">
              <div className="ao-mono flex items-center gap-2 text-xs font-semibold">
                {rule.mode === "deny" ? (
                  <ShieldWarning size={14} weight="fill" style={{ color: "var(--destructive)" }} aria-hidden="true" />
                ) : (
                  <Wrench size={14} weight="bold" style={{ color: "var(--highlight)" }} aria-hidden="true" />
                )}
                <span>{rule.tool}</span>
              </div>
              <div className="mt-0.5 text-xs" style={{ color: "var(--muted-foreground)" }}>
                {rule.scope} · SLA {rule.maxLatencyMs} ms
              </div>
            </div>

            <div className="flex items-center gap-1" role="group" aria-label={`Policy mode for ${rule.tool}`}>
              {MODES.map((mode) => {
                const active = rule.mode === mode;
                const activeBg =
                  mode === "allow"
                    ? "var(--primary)"
                    : mode === "prompt"
                      ? "var(--ao-amber-wash)"
                      : "var(--ao-crimson-wash)";
                const activeFg =
                  mode === "allow"
                    ? "var(--primary-foreground)"
                    : mode === "prompt"
                      ? "var(--warning)"
                      : "var(--destructive)";
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeMode(rule.id, mode)}
                    className="ao-mono rounded-[var(--radius)] border px-2.5 py-1 text-[11px] font-semibold uppercase"
                    style={{
                      backgroundColor: active ? activeBg : "var(--ao-panel-inset)",
                      borderColor: active ? "var(--border-strong)" : "var(--border)",
                      color: active ? activeFg : "var(--muted-foreground)",
                    }}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
