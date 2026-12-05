"use client";

import { Play } from "@phosphor-icons/react";

export interface TimelineKeyframe {
  id: string;
  timeMs: number;
  label: string;
  property: string;
  valueLabel: string;
}

export interface KeyframeTimelineBarProps {
  keyframes: TimelineKeyframe[];
  activeId: string;
  onSelectKeyframe: (id: string) => void;
  onPlayTransition: () => void;
  stiffness: number;
  damping: number;
  durationMs?: number;
}

/**
 * Interactive Kinetic keyframe timeline strip featuring diamond nodes,
 * tabular timing ticks, spring stiffness readout, and Play Transition button.
 */
export function KeyframeTimelineBar({
  keyframes,
  activeId,
  onSelectKeyframe,
  onPlayTransition,
  stiffness,
  damping,
  durationMs = 400,
}: KeyframeTimelineBarProps) {
  const activeKf = keyframes.find((k) => k.id === activeId) ?? keyframes[0];

  return (
    <section
      aria-label="Spring keyframe timeline"
      className="kn-panel p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onPlayTransition}
            className="kn-btn-primary inline-flex h-8 items-center gap-1.5 px-3.5 text-[12px] font-semibold"
          >
            <Play size={12} weight="fill" aria-hidden="true" />
            <span>Play Transition</span>
          </button>
          <span className="kn-mono text-[12px] text-[var(--muted-foreground)]">
            Spring {stiffness} / {damping}
          </span>
        </div>

        {activeKf && (
          <div className="kn-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--kn-panel-inset)] px-2.5 py-1 text-[11px] text-[var(--highlight)]">
            {activeKf.property}: {activeKf.valueLabel} @ {activeKf.timeMs}ms
          </div>
        )}
      </div>

      <div className="relative mt-5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--kn-panel-inset)] px-4 py-5">
        <div className="relative h-1.5 w-full rounded-full bg-[var(--border)]">
          <div
            className="h-full rounded-full bg-[var(--primary)] transition-all duration-200"
            style={{
              width: `${Math.min(100, Math.max(4, ((activeKf?.timeMs ?? 0) / durationMs) * 100))}%`,
            }}
          />

          {keyframes.map((kf) => {
            const pct = Math.min(100, Math.max(0, (kf.timeMs / durationMs) * 100));
            const selected = kf.id === activeId;
            return (
              <button
                key={kf.id}
                type="button"
                aria-pressed={selected}
                aria-label={`Select ${kf.label} keyframe at ${kf.timeMs} milliseconds`}
                onClick={() => onSelectKeyframe(kf.id)}
                style={{ left: `${pct}%` }}
                className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-3.5 w-3.5 rotate-45 rounded-[2px] border transition-colors ${
                  selected
                    ? "kn-diamond-pop border-[var(--foreground)] bg-[var(--highlight)]"
                    : "border-[var(--kn-border-strong)] bg-[var(--surface)] hover:bg-[var(--primary)]"
                }`}
              />
            );
          })}
        </div>

        <div className="kn-mono mt-4 flex items-center justify-between text-[10px] text-[var(--muted-foreground)]">
          <span>0ms</span>
          <span>{Math.round(durationMs * 0.33)}ms</span>
          <span>{Math.round(durationMs * 0.66)}ms</span>
          <span>{durationMs}ms</span>
        </div>
      </div>
    </section>
  );
}
