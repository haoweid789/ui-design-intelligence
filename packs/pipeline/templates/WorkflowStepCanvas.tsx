"use client";

import { useState } from "react";
import {
  BellRinging,
  CheckCircle,
  Code,
  Funnel,
  Lightning,
  Play,
  Sparkle,
} from "@phosphor-icons/react";
import { StatusBadge, type RunStatus } from "./StatusBadge";

export type StepKind = "trigger" | "transform" | "route" | "notify";

export interface WorkflowStep {
  id: string;
  order: string;
  kind: StepKind;
  title: string;
  connector: string;
  summary: string;
  latencyMs: number;
  enabled: boolean;
  condition?: string;
  payloadPreview: Record<string, string | number | boolean>;
}

export interface WorkflowStepCanvasProps {
  workflowTitle?: string;
  steps: readonly WorkflowStep[];
  selectedStepId?: string;
  runningStepIndex?: number | null;
  showLatency?: boolean;
  autoRetry429?: boolean;
  lastRunStatus?: RunStatus;
  onToggleStep?: (stepId: string) => void;
  onSelectStep?: (stepId: string) => void;
  onUpdateCondition?: (stepId: string, condition: string) => void;
  onRunTest?: () => void;
}

function StepIcon({ kind }: { kind: StepKind }) {
  switch (kind) {
    case "trigger":
      return <Lightning size={16} weight="bold" aria-hidden="true" />;
    case "transform":
      return <Sparkle size={16} weight="bold" aria-hidden="true" />;
    case "route":
      return <Funnel size={16} weight="bold" aria-hidden="true" />;
    case "notify":
      return <BellRinging size={16} weight="bold" aria-hidden="true" />;
  }
}

/**
 * Interactive vertical workflow step canvas with tactile SVG connectors,
 * step enable toggles, inline condition editor, and expandable JSON payload inspector.
 */
export function WorkflowStepCanvas({
  workflowTitle = "northstar-invoice-routing",
  steps,
  selectedStepId,
  runningStepIndex = null,
  showLatency = true,
  autoRetry429 = true,
  lastRunStatus = "succeeded",
  onToggleStep,
  onSelectStep,
  onUpdateCondition,
  onRunTest,
}: WorkflowStepCanvasProps) {
  const [expandedPayloadId, setExpandedPayloadId] = useState<string | null>(
    steps[0]?.id ?? null,
  );

  const enabledSteps = steps.filter((s) => s.enabled);
  const totalLatencyMs = enabledSteps.reduce((acc, s) => acc + s.latencyMs, 0);

  return (
    <section
      aria-label="Workflow automation canvas"
      className="pp-canvas-dots border p-4 sm:p-6"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border-strong)",
        borderRadius: "var(--radius-lg)",
        boxShadow: "var(--pp-shadow-card)",
      }}
    >
      <div
        className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b pb-3.5"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="pp-mono text-sm font-bold">{workflowTitle}</h2>
            <StatusBadge status={runningStepIndex !== null ? "running" : lastRunStatus} />
          </div>
          <p className="mt-1 text-xs" style={{ color: "var(--muted-foreground)" }}>
            {enabledSteps.length} of {steps.length} steps active
            {showLatency ? ` · ${totalLatencyMs.toLocaleString("en-US")} ms est.` : ""}
            {autoRetry429 ? " · 429 auto-retry ON" : " · 429 auto-retry OFF"}
          </p>
        </div>

        {onRunTest ? (
          <button
            type="button"
            onClick={onRunTest}
            disabled={runningStepIndex !== null}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold transition-opacity disabled:opacity-50"
            style={{
              backgroundColor: "var(--primary)",
              color: "var(--primary-foreground)",
              borderRadius: "var(--radius)",
            }}
          >
            <Play size={14} weight="fill" aria-hidden="true" />
            <span>{runningStepIndex !== null ? "Executing..." : "Run Test"}</span>
          </button>
        ) : null}
      </div>

      <ol className="mx-auto flex max-w-2xl flex-col">
        {steps.map((step, index) => {
          const isSelected = step.id === selectedStepId;
          const isRunning = runningStepIndex === index;
          const isCompleted = runningStepIndex !== null && index < runningStepIndex && step.enabled;
          const isPayloadOpen = expandedPayloadId === step.id;

          return (
            <li key={step.id} className="flex flex-col items-center">
              <div
                className={`pp-trigger-pop w-full border p-4 transition-all ${
                  isRunning ? "pp-run-sweep" : ""
                }`}
                style={{
                  backgroundColor: "var(--card)",
                  borderColor:
                    isRunning || isSelected ? "var(--primary)" : "var(--border)",
                  borderRadius: "var(--radius)",
                  boxShadow:
                    isRunning || isSelected
                      ? "var(--pp-shadow-step-active)"
                      : "var(--pp-shadow-card)",
                  opacity: step.enabled ? 1 : 0.56,
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectStep?.(step.id)}
                    className="flex min-w-0 flex-1 items-start gap-3 text-left"
                  >
                    <span
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center border"
                      style={{
                        borderRadius: "var(--radius-sm)",
                        backgroundColor:
                          step.kind === "trigger"
                            ? "var(--pp-vermilion-wash)"
                            : "var(--surface)",
                        borderColor:
                          step.kind === "trigger"
                            ? "var(--pp-vermilion-border)"
                            : "var(--border)",
                        color:
                          step.kind === "trigger"
                            ? "var(--primary)"
                            : "var(--foreground)",
                      }}
                    >
                      <StepIcon kind={step.kind} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="pp-mono px-1.5 py-0.5 text-[11px] font-semibold"
                          style={{
                            borderRadius: "var(--radius-xs)",
                            backgroundColor: "var(--muted)",
                            color: "var(--muted-foreground)",
                          }}
                        >
                          {step.order}
                        </span>
                        <span className="text-sm font-bold">{step.title}</span>
                        {isCompleted ? (
                          <CheckCircle
                            size={15}
                            weight="fill"
                            style={{ color: "var(--success)" }}
                            aria-label="Step completed"
                          />
                        ) : null}
                      </div>
                      <p
                        className="mt-1 text-xs"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        <strong style={{ color: "var(--foreground)" }}>
                          {step.connector}
                        </strong>{" "}
                        — {step.summary}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-2">
                    {showLatency ? (
                      <span
                        className="pp-mono px-2 py-0.5 text-[11px] font-medium border"
                        style={{
                          borderRadius: "var(--radius-xs)",
                          backgroundColor: "var(--surface)",
                          borderColor: "var(--border)",
                          color: "var(--muted-foreground)",
                        }}
                      >
                        {step.enabled ? `${step.latencyMs} ms` : "skipped"}
                      </span>
                    ) : null}

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedPayloadId((prev) =>
                          prev === step.id ? null : step.id,
                        )
                      }
                      aria-expanded={isPayloadOpen}
                      aria-label={`Toggle JSON payload for ${step.title}`}
                      className="inline-flex h-7 w-7 items-center justify-center border"
                      style={{
                        borderRadius: "var(--radius-xs)",
                        borderColor: "var(--border)",
                        backgroundColor: isPayloadOpen
                          ? "var(--pp-vermilion-wash)"
                          : "var(--surface)",
                        color: isPayloadOpen
                          ? "var(--primary)"
                          : "var(--foreground)",
                      }}
                    >
                      <Code size={14} aria-hidden="true" />
                    </button>

                    {onToggleStep ? (
                      <button
                        type="button"
                        role="switch"
                        aria-checked={step.enabled}
                        aria-label={`Toggle ${step.title}`}
                        onClick={() => onToggleStep(step.id)}
                        className="relative inline-flex h-6 w-10 shrink-0 items-center transition-colors"
                        style={{
                          borderRadius: "var(--radius-pill)",
                          backgroundColor: step.enabled
                            ? "var(--primary)"
                            : "var(--border-strong)",
                        }}
                      >
                        <span
                          className="inline-block h-4 w-4 transition-transform"
                          style={{
                            borderRadius: "var(--radius-pill)",
                            backgroundColor: "var(--card)",
                            transform: step.enabled
                              ? "translateX(20px)"
                              : "translateX(4px)",
                          }}
                        />
                      </button>
                    ) : null}
                  </div>
                </div>

                {step.kind === "route" && typeof step.condition === "string" ? (
                  <div
                    className="mt-3 flex flex-wrap items-center gap-2 border-t pt-3"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <label
                      htmlFor={`cond-${step.id}`}
                      className="text-[11px] font-bold uppercase tracking-wider"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      Condition
                    </label>
                    <input
                      id={`cond-${step.id}`}
                      type="text"
                      value={step.condition}
                      onChange={(e) => onUpdateCondition?.(step.id, e.target.value)}
                      className="pp-mono min-w-0 flex-1 border px-2.5 py-1 text-xs"
                      style={{
                        borderRadius: "var(--radius-xs)",
                        borderColor: "var(--input)",
                        backgroundColor: "var(--surface)",
                        color: "var(--foreground)",
                      }}
                    />
                  </div>
                ) : null}

                {isPayloadOpen ? (
                  <pre
                    className="pp-payload-expand pp-mono mt-3 overflow-x-auto border p-3 text-xs leading-relaxed"
                    style={{
                      borderRadius: "var(--radius-sm)",
                      backgroundColor: "var(--pp-code-bg)",
                      color: "var(--pp-code-foreground)",
                      borderColor: "var(--pp-code-border)",
                    }}
                  >
                    {JSON.stringify(step.payloadPreview, null, 2)}
                  </pre>
                ) : null}
              </div>

              {index < steps.length - 1 ? (
                <svg
                  width="120"
                  height="32"
                  viewBox="0 0 120 32"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <line
                    x1="60"
                    y1="0"
                    x2="60"
                    y2="32"
                    stroke={
                      isCompleted || isRunning
                        ? "var(--pp-connector-active)"
                        : "var(--pp-connector)"
                    }
                    strokeWidth="2"
                    strokeDasharray={step.enabled ? undefined : "4 4"}
                    className={step.enabled ? "pp-connector-draw" : undefined}
                  />
                  <rect
                    x="32"
                    y="7"
                    width="56"
                    height="18"
                    rx="4"
                    fill="var(--card)"
                    stroke="var(--border)"
                    strokeWidth="1"
                  />
                  <text
                    x="60"
                    y="19"
                    textAnchor="middle"
                    fill="var(--muted-foreground)"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "10px",
                      fontWeight: 600,
                    }}
                  >
                    {step.enabled ? "NEXT" : "SKIP"}
                  </text>
                </svg>
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
