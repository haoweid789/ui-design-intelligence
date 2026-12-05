"use client";

import { useState, type ReactNode } from "react";
import {
  ArrowsClockwise,
  Check,
  CheckCircle,
  Code,
  Copy,
  Eye,
  Faders,
  GridFour,
  Lightning,
  SlidersHorizontal,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export type DemoVariant = "primary" | "secondary" | "cyan" | "outline";
export type DemoSize = "sm" | "md" | "lg";
export type InspectorTab = "controls" | "actions" | "a11y" | "code";

export interface StagePropState {
  label: string;
  variant: DemoVariant;
  size: DemoSize;
  radiusPx: number;
  disabled: boolean;
  showIcon: boolean;
}

export interface ComponentPropStageProps {
  componentName?: string;
  storyPath?: string;
  initialProps?: Partial<StagePropState>;
  renderPreview?: (state: StagePropState, logAction: (name: string) => void) => ReactNode;
  className?: string;
}

const DEFAULT_STATE: StagePropState = {
  label: "Publish Component",
  variant: "primary",
  size: "md",
  radiusPx: 8,
  disabled: false,
  showIcon: true,
};

const VARIANTS: DemoVariant[] = ["primary", "secondary", "cyan", "outline"];
const SIZES: DemoSize[] = ["sm", "md", "lg"];

/**
 * Interactive UI component workbench combining a live dot-grid preview stage,
 * reactive prop controls (with prop-knob-snap motion), action event log,
 * WCAG contrast/focus audit, and live copyable JSX snippet.
 */
export function ComponentPropStage({
  componentName = "ActionButton",
  storyPath = "Primitives / ActionButton / Primary",
  initialProps,
  renderPreview,
  className = "",
}: ComponentPropStageProps) {
  const baseline: StagePropState = { ...DEFAULT_STATE, ...initialProps };
  const [state, setState] = useState<StagePropState>(baseline);
  const [activeTab, setActiveTab] = useState<InspectorTab>("controls");
  const [showGrid, setShowGrid] = useState(true);
  const [elevatedStage, setElevatedStage] = useState(false);
  const [copied, setCopied] = useState(false);
  const [knobPulseKey, setKnobPulseKey] = useState(0);
  const [actionLog, setActionLog] = useState<{ id: number; time: string; event: string }[]>([
    { id: 1, time: "14:20:02", event: "story:mounted -> Primitives/ActionButton" },
  ]);

  function recordAction(eventName: string) {
    const now = new Date();
    const stamp = [now.getHours(), now.getMinutes(), now.getSeconds()]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
    setActionLog((prev) => [{ id: Date.now(), time: stamp, event: eventName }, ...prev.slice(0, 7)]);
  }

  function updateProp<K extends keyof StagePropState>(key: K, value: StagePropState[K]) {
    setState((prev) => ({ ...prev, [key]: value }));
    setKnobPulseKey((k) => k + 1);
    recordAction(`prop:${String(key)} = ${JSON.stringify(value)}`);
  }

  function resetProps() {
    setState(baseline);
    setKnobPulseKey((k) => k + 1);
    recordAction("props:reset -> baseline defaults");
  }

  const jsxSnippet = `<${componentName}
  variant="${state.variant}"
  size="${state.size}"
  radius={${state.radiusPx}}
  showIcon={${state.showIcon}}
  disabled={${state.disabled}}
>
  ${state.label}
</${componentName}>`;

  function handleCopyCode() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(jsxSnippet);
    }
    setCopied(true);
    recordAction("clipboard:copied JSX snippet");
    window.setTimeout(() => setCopied(false), 1800);
  }

  const sizeClass =
    state.size === "sm"
      ? "px-3 py-1.5 text-xs"
      : state.size === "lg"
        ? "px-5 py-3 text-sm"
        : "px-4 py-2 text-[13px]";

  const variantStyle =
    state.variant === "primary"
      ? {
          backgroundColor: "var(--primary)",
          color: "var(--primary-foreground)",
          borderColor: "transparent",
          boxShadow: "var(--ct-button-inset)",
        }
      : state.variant === "cyan"
        ? {
            backgroundColor: "var(--ct-pin-cyan-bg)",
            color: "var(--ct-pin-cyan-ink)",
            borderColor: "var(--ct-pin-cyan-border)",
          }
        : state.variant === "secondary"
          ? {
              backgroundColor: "var(--secondary)",
              color: "var(--secondary-foreground)",
              borderColor: "var(--border)",
            }
          : {
              backgroundColor: "transparent",
              color: "var(--foreground)",
              borderColor: "var(--ct-border-strong)",
            };

  return (
    <div
      className={`overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--ct-specular)] ${className}`}
    >
      {/* Top Workbench Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="ct-pin-badge">
            <span className="ct-glow-pulse h-1.5 w-1.5 rounded-full bg-[var(--ct-coral)]" />
            <span>Live Stage</span>
          </span>
          <span className="font-mono text-xs text-[var(--muted-foreground)]">{storyPath}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setElevatedStage((prev) => !prev)}
            aria-pressed={elevatedStage}
            className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--ct-surface-hover)] hover:text-[var(--foreground)]"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{elevatedStage ? "Card Surface" : "Stage Ground"}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            aria-pressed={showGrid}
            className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--ct-surface-hover)] hover:text-[var(--foreground)]"
          >
            <GridFour className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Grid</span>
          </button>

          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border)] bg-[var(--ct-surface-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--foreground)] transition-colors duration-150 hover:border-[var(--ct-border-strong)]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[var(--ct-emerald)]" aria-hidden="true" />
                <span className="text-[var(--ct-emerald)]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy JSX</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Rendered Component Preview Stage */}
      <div
        className={`flex min-h-[210px] items-center justify-center border-b border-[var(--border)] p-8 ${
          showGrid ? "ct-stage-canvas" : "bg-[var(--ct-stage-bg)]"
        }`}
      >
        <div
          className={`flex items-center justify-center rounded-[10px] px-8 py-7 transition-colors duration-150 ${
            elevatedStage
              ? "border border-[var(--border)] bg-[var(--card)] shadow-[var(--ct-specular)]"
              : ""
          }`}
        >
          {renderPreview ? (
            renderPreview(state, recordAction)
          ) : (
            <button
              type="button"
              disabled={state.disabled}
              onClick={() => recordAction(`onClick("${state.label}")`)}
              style={{
                ...variantStyle,
                borderRadius: `${state.radiusPx}px`,
                opacity: state.disabled ? "var(--disabled-opacity)" : 1,
              }}
              className={`inline-flex items-center justify-center gap-2 border font-semibold transition-all duration-150 active:scale-[0.98] ${sizeClass}`}
            >
              {state.showIcon && <Lightning className="h-4 w-4" weight="fill" aria-hidden="true" />}
              <span>{state.label}</span>
            </button>
          )}
        </div>
      </div>

      {/* Docked Inspector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-4">
        <div role="tablist" aria-label="Component inspector panels" className="flex items-center gap-1">
          {(
            [
              { id: "controls", label: "Controls", icon: SlidersHorizontal },
              { id: "actions", label: "Actions", icon: Lightning },
              { id: "a11y", label: "A11y", icon: CheckCircle },
              { id: "code", label: "Code", icon: Code },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex items-center gap-1.5 border-b-2 px-3 py-2.5 font-mono text-xs transition-colors duration-150 ${
                  selected
                    ? "border-[var(--ct-coral)] font-medium text-[var(--foreground)]"
                    : "border-transparent text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
                {tab.id === "actions" && (
                  <span className="rounded-full bg-[var(--muted)] px-1.5 py-0.2 font-mono text-[10px] tabular-nums text-[var(--foreground)]">
                    {actionLog.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={resetProps}
          className="inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 font-mono text-[11px] text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--ct-surface-hover)] hover:text-[var(--foreground)]"
        >
          <ArrowsClockwise className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Props</span>
        </button>
      </div>

      {/* Inspector Body */}
      <div key={activeTab} className="ct-tab-shift bg-[var(--ct-panel-inset)] p-4">
        {activeTab === "controls" && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Label text control */}
            <label className="block space-y-1.5">
              <span className="font-mono text-[11px] font-medium text-[var(--muted-foreground)]">
                label <span className="text-[var(--ct-ink-faint)]">string</span>
              </span>
              <input
                type="text"
                value={state.label}
                onChange={(event) => updateProp("label", event.target.value)}
                className="w-full rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--foreground)] focus:border-[var(--ct-cyan)] focus:outline-none"
              />
            </label>

            {/* Variant enum control */}
            <div className="space-y-1.5">
              <span className="block font-mono text-[11px] font-medium text-[var(--muted-foreground)]">
                variant <span className="text-[var(--ct-ink-faint)]">enum</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {VARIANTS.map((variant) => {
                  const active = state.variant === variant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      aria-pressed={active}
                      onClick={() => updateProp("variant", variant)}
                      style={
                        active
                          ? {
                              backgroundColor: "var(--ct-pin-coral-bg)",
                              borderColor: "var(--ct-pin-coral-border)",
                              color: "var(--ct-pin-coral-ink)",
                            }
                          : undefined
                      }
                      className={`rounded-[6px] border px-2.5 py-1 font-mono text-[11px] transition-colors duration-150 ${
                        active
                          ? "font-medium"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size segmented control */}
            <div className="space-y-1.5">
              <span className="block font-mono text-[11px] font-medium text-[var(--muted-foreground)]">
                size <span className="text-[var(--ct-ink-faint)]">sm | md | lg</span>
              </span>
              <div className="inline-flex rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-0.5">
                {SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    aria-pressed={state.size === sz}
                    onClick={() => updateProp("size", sz)}
                    className={`rounded-[6px] px-3 py-1 font-mono text-[11px] transition-colors duration-150 ${
                      state.size === sz
                        ? "bg-[var(--ct-surface-active)] font-medium text-[var(--ct-cyan)]"
                        : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Radius numeric slider */}
            <label className="block space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="font-medium text-[var(--muted-foreground)]">
                  radius <span className="text-[var(--ct-ink-faint)]">px</span>
                </span>
                <span className="tabular-nums text-[var(--foreground)]">{state.radiusPx}px</span>
              </div>
              <input
                type="range"
                min={0}
                max={24}
                step={2}
                value={state.radiusPx}
                onChange={(event) => updateProp("radiusPx", Number(event.target.value))}
                className="w-full accent-[var(--ct-coral)]"
              />
            </label>

            {/* Boolean prop knobs */}
            <div className="flex flex-wrap items-center gap-6 md:col-span-2">
              {(
                [
                  { key: "showIcon", label: "showIcon" },
                  { key: "disabled", label: "disabled" },
                ] as const
              ).map((toggle) => {
                const checked = state[toggle.key];
                return (
                  <button
                    key={toggle.key}
                    type="button"
                    role="switch"
                    aria-checked={checked}
                    onClick={() => updateProp(toggle.key, !checked)}
                    className="inline-flex items-center gap-2.5 font-mono text-xs text-[var(--foreground)]"
                  >
                    <span
                      style={{
                        backgroundColor: checked ? "var(--primary)" : "var(--muted)",
                        borderColor: checked ? "transparent" : "var(--border)",
                      }}
                      className="relative inline-flex h-5 w-9 items-center rounded-full border p-0.5 transition-colors duration-150"
                    >
                      <span
                        key={`${toggle.key}-${knobPulseKey}`}
                        className={`ct-knob-snap h-3.5 w-3.5 rounded-full bg-[var(--primary-foreground)] transition-transform duration-150 ${
                          checked ? "translate-x-4" : "translate-x-0"
                        }`}
                      />
                    </span>
                    <span>{toggle.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "actions" && (
          <ul className="space-y-1.5 font-mono text-xs">
            {actionLog.map((entry) => (
              <li
                key={entry.id}
                className="flex items-center justify-between gap-3 rounded-[6px] border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5"
              >
                <span className="truncate text-[var(--foreground)]">{entry.event}</span>
                <span className="shrink-0 text-[10.5px] tabular-nums text-[var(--muted-foreground)]">
                  {entry.time}
                </span>
              </li>
            ))}
          </ul>
        )}

        {activeTab === "a11y" && (
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge tone="passed" label="Contrast 4.60:1 AA" />
              <StatusBadge tone="passed" label="Focus Ring Visible" />
              <StatusBadge tone="cyan" label="Touch Target >= 36px" />
            </div>
            <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
              Primary filled controls bind to <code className="font-mono text-[var(--foreground)]">--primary</code>{" "}
              with <code className="font-mono text-[var(--foreground)]">--primary-foreground</code> ink, preserving
              WCAG 2.2 AA contrast in both Midnight Dark and White Catalog Light modes.
            </p>
          </div>
        )}

        {activeTab === "code" && (
          <div className="rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-3.5">
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                <Faders className="h-3.5 w-3.5 text-[var(--ct-coral)]" aria-hidden="true" />
                Live JSX Snippet
              </span>
              <span className="font-mono text-[10.5px] text-[var(--ct-cyan)]">TSX</span>
            </div>
            <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[var(--foreground)]">
              <code>{jsxSnippet}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
