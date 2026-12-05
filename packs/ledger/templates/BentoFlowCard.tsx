"use client";

import { useEffect, useRef, useState } from "react";

export interface WaterfallSignalRow {
  signal: string;
  detail: string;
  delta: string;
  verdict: "Pass" | "Verified" | "Settled";
}

export interface WaterfallStage {
  id: string;
  shortLabel: string;
  title: string;
  summary: string;
  metric: string;
  durationMs: number;
  barColorVar: string;
  signals: ReadonlyArray<WaterfallSignalRow>;
}

const DEFAULT_STAGES: ReadonlyArray<WaterfallStage> = [
  {
    id: "tokenize",
    shortLabel: "Tokenize",
    title: "Tokenized Checkout Capture",
    summary: "Network token vaulted and 3DS2 frictionless exemption negotiated.",
    metric: "34ms edge parse",
    durationMs: 34,
    barColorVar: "var(--primary)",
    signals: [
      { signal: "network_token", detail: "Visa VTS · cryptogram valid", delta: "11ms", verdict: "Verified" },
      { signal: "three_ds_mode", detail: "TRA exemption · low-risk corridor", delta: "14ms", verdict: "Pass" },
      { signal: "idempotency_key", detail: "idk_northstar_9482 · unique", delta: "9ms", verdict: "Verified" },
    ],
  },
  {
    id: "risk",
    shortLabel: "Risk Radar",
    title: "Real-Time Velocity & Risk Scoring",
    summary: "Rule engine scores device fingerprint, BIN corridor, and 24h velocity.",
    metric: "Score 12 / 100 · Pass",
    durationMs: 44,
    barColorVar: "var(--foreground)",
    signals: [
      { signal: "device_fingerprint", detail: "Known workstation · SFO", delta: "-4 pts", verdict: "Pass" },
      { signal: "bin_corridor_match", detail: "BIN 411111 · domestic corporate", delta: "0 pts", verdict: "Verified" },
      { signal: "velocity_24h_cap", detail: "$12.8k / $250k daily corridor", delta: "+16 pts", verdict: "Pass" },
    ],
  },
  {
    id: "settlement",
    shortLabel: "Settlement",
    title: "Treasury Split Settlement",
    summary: "Processing fee withheld atomically; net proceeds post to treasury.",
    metric: "T+0 Instant payout",
    durationMs: 58,
    barColorVar: "var(--chart-3)",
    signals: [
      { signal: "acquirer_auth", detail: "ISO 8583 · code 00 approved", delta: "38ms", verdict: "Verified" },
      { signal: "ledger_split", detail: "Fee withheld · net queued T+0", delta: "12ms", verdict: "Settled" },
      { signal: "webhook_dispatch", detail: "payment_intent.succeeded · 200 OK", delta: "8ms", verdict: "Settled" },
    ],
  },
];

/**
 * DOM-first Workbench authorization & settlement trace card.
 * Replaces generic circle-and-dashed-arrow SVG diagrams with real software UI:
 * endpoint chrome, focal amount + fee/net split, interactive proportional
 * millisecond waterfall, and a flush hairline signal evaluation matrix.
 */
export function BentoFlowCard({
  endpoint = "/v1/payment_intents",
  intentId = "pi_3Qx8k2L9",
  grossAmount = "$12,840.00",
  feeLabel = "Fee (2.9% + 30¢)",
  feeAmount = "-$372.66",
  netLabel = "Net · T+0 Instant",
  netAmount = "$12,467.34",
  instrument = "Visa Corporate •••• 4242 · US → US · Network Token",
  stages = DEFAULT_STAGES,
}: {
  endpoint?: string;
  intentId?: string;
  grossAmount?: string;
  feeLabel?: string;
  feeAmount?: string;
  netLabel?: string;
  netAmount?: string;
  instrument?: string;
  stages?: ReadonlyArray<WaterfallStage>;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>(stages[1]?.id ?? stages[0]?.id ?? "risk");
  const [offscreen, setOffscreen] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        setOffscreen(!(entries[0]?.isIntersecting ?? true));
      },
      { threshold: 0.05 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const totalMs = stages.reduce((sum, item) => sum + item.durationMs, 0) || 1;
  const activeStage = stages.find((item) => item.id === activeId) ?? stages[0];

  return (
    <div
      ref={rootRef}
      data-offscreen={offscreen ? "true" : undefined}
      className="relative overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--card)] shadow-[var(--ld-shadow-elevated)]"
    >
      <div className="ld-shutter-bar absolute inset-x-0 top-0 h-[3px]" aria-hidden="true" />

      {/* Endpoint & Intent Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-4 pt-3.5 pb-2.5">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="rounded bg-[var(--primary)]/10 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-[var(--primary)]">
            POST
          </span>
          <code className="font-semibold text-[var(--foreground)]">{endpoint}</code>
          <span className="ld-tabular text-[11px] text-[var(--muted-foreground)]">{intentId}</span>
        </div>
        <span className="ld-tabular inline-flex items-center gap-1.5 rounded-full border border-[var(--chart-3)]/30 bg-[var(--chart-3)]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--chart-3)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--chart-3)]" aria-hidden="true" />
          200 OK · {totalMs}ms
        </span>
      </div>

      {/* Focal Transaction & Fee/Net Split */}
      <div className="space-y-3 border-b border-[var(--border)] px-4 py-3.5">
        <div>
          <p className="ld-tabular font-mono text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            {grossAmount}
          </p>
          <p className="mt-1 font-mono text-[11.5px] text-[var(--muted-foreground)]">{instrument}</p>
        </div>

        <dl className="grid grid-cols-2 divide-x divide-[var(--border)] overflow-hidden rounded-md border border-[var(--border)] bg-[var(--surface)]">
          <div className="px-3 py-2">
            <dt className="font-mono text-[10px] text-[var(--muted-foreground)]">{feeLabel}</dt>
            <dd className="ld-tabular mt-0.5 font-mono text-xs font-semibold text-[var(--muted-foreground)]">
              {feeAmount}
            </dd>
          </div>
          <div className="px-3 py-2">
            <dt className="font-mono text-[10px] text-[var(--muted-foreground)]">{netLabel}</dt>
            <dd className="ld-tabular mt-0.5 font-mono text-xs font-semibold text-[var(--foreground)]">
              {netAmount}
            </dd>
          </div>
        </dl>
      </div>

      {/* Proportional Interactive Execution Waterfall */}
      <div className="border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3.5">
        <div
          className="ld-tabular mb-2 flex items-center justify-between font-mono text-[10px] text-[var(--muted-foreground)]"
          aria-hidden="true"
        >
          <span>0ms</span>
          <span>{Math.round(totalMs * 0.33)}ms</span>
          <span>{Math.round(totalMs * 0.66)}ms</span>
          <span>{totalMs}ms total</span>
        </div>

        <div className="flex flex-col gap-1.5 sm:flex-row">
          {stages.map((stage, idx) => {
            const isActive = stage.id === activeStage?.id;
            const pct = (stage.durationMs / totalMs) * 100;
            return (
              <button
                key={stage.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveId(stage.id)}
                style={{ flexBasis: `${pct.toFixed(1)}%` }}
                className={`min-w-0 flex-1 rounded-md border px-2.5 py-2 text-left transition-colors ${
                  isActive
                    ? "border-[var(--primary)] bg-[var(--card)] ring-1 ring-[var(--primary)]"
                    : "border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)]/40"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className={`ld-tabular font-mono text-[10px] font-semibold ${
                      isActive ? "text-[var(--primary)]" : "text-[var(--muted-foreground)]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="truncate text-xs font-semibold text-[var(--foreground)]">
                    {stage.shortLabel}
                  </span>
                </div>
                <span className="mt-1.5 block h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
                  <span
                    className="block h-full w-full rounded-full"
                    style={{ background: stage.barColorVar }}
                  />
                </span>
                <span className="ld-tabular mt-1.5 block font-mono text-[11px] text-[var(--muted-foreground)]">
                  {stage.durationMs}ms
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Flush Dense Signal Matrix */}
      {activeStage && (
        <div aria-live="polite">
          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border)] px-4 py-3">
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-[var(--foreground)]">
                {activeStage.title}
              </p>
              <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                {activeStage.summary}
              </p>
            </div>
            <span className="ld-tabular shrink-0 rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--foreground)]">
              {activeStage.metric}
            </span>
          </div>

          <div className="divide-y divide-[var(--border)]" role="table" aria-label={activeStage.title}>
            <div
              className="grid grid-cols-[minmax(110px,1fr)_minmax(120px,1.4fr)_64px_74px] gap-2 bg-[var(--surface)] px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]"
              role="row"
            >
              <span role="columnheader">Check</span>
              <span role="columnheader">Observed</span>
              <span role="columnheader" className="text-right">
                Delta
              </span>
              <span role="columnheader" className="text-right">
                Verdict
              </span>
            </div>
            {activeStage.signals.map((row) => (
              <div
                key={row.signal}
                role="row"
                className="grid grid-cols-[minmax(110px,1fr)_minmax(120px,1.4fr)_64px_74px] items-center gap-2 px-4 py-2 text-xs transition-colors hover:bg-[var(--surface)]"
              >
                <code role="cell" className="truncate font-mono text-[11px] font-semibold text-[var(--foreground)]">
                  {row.signal}
                </code>
                <span role="cell" className="truncate text-[11.5px] text-[var(--muted-foreground)]">
                  {row.detail}
                </span>
                <span role="cell" className="ld-tabular text-right font-mono text-[11px] text-[var(--muted-foreground)]">
                  {row.delta}
                </span>
                <span
                  role="cell"
                  className="inline-flex items-center justify-end gap-1.5 font-mono text-[11px] font-semibold text-[var(--chart-3)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--chart-3)]" aria-hidden="true" />
                  {row.verdict}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
