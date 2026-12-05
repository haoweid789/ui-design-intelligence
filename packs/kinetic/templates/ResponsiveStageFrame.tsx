"use client";

import type { ReactNode } from "react";
import { Desktop, DeviceMobile, DeviceTablet, GridFour } from "@phosphor-icons/react";

export type StudioBreakpoint = "desktop" | "tablet" | "mobile";

export interface ResponsiveStageFrameProps {
  breakpoint: StudioBreakpoint;
  onChangeBreakpoint: (bp: StudioBreakpoint) => void;
  showGuides?: boolean;
  onToggleGuides?: () => void;
  stageKey?: number;
  reducedMotion?: boolean;
  children: ReactNode;
}

const BP_WIDTHS: Record<StudioBreakpoint, { px: string; maxWidth: string }> = {
  desktop: { px: "1,440px", maxWidth: "100%" },
  tablet: { px: "768px", maxWidth: "620px" },
  mobile: { px: "390px", maxWidth: "360px" },
};

/**
 * Responsive breakpoint stage viewport with Desktop/Tablet/Mobile toggles,
 * optional 12-column ice-cyan layout guides, and spring resize animation.
 */
export function ResponsiveStageFrame({
  breakpoint,
  onChangeBreakpoint,
  showGuides = false,
  onToggleGuides,
  stageKey = 0,
  reducedMotion = false,
  children,
}: ResponsiveStageFrameProps) {
  const cfg = BP_WIDTHS[breakpoint];

  return (
    <div className="kn-panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--kn-panel-inset)] px-4 py-2.5">
        <div
          role="group"
          aria-label="Viewport breakpoint"
          className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--background)] p-1"
        >
          {(
            [
              { id: "desktop", label: "Desktop", Icon: Desktop },
              { id: "tablet", label: "Tablet", Icon: DeviceTablet },
              { id: "mobile", label: "Mobile", Icon: DeviceMobile },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = breakpoint === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => onChangeBreakpoint(id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-colors ${
                  active
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                <Icon size={13} weight="regular" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <span className="kn-mono text-[11px] text-[var(--muted-foreground)]">
            {cfg.px}
          </span>
          {onToggleGuides && (
            <button
              type="button"
              aria-pressed={showGuides}
              onClick={onToggleGuides}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                showGuides
                  ? "border-[var(--kn-cyan-border)] bg-[var(--kn-cyan-wash)] text-[var(--highlight)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              <GridFour size={13} weight="regular" aria-hidden="true" />
              <span>Guides</span>
            </button>
          )}
        </div>
      </div>

      <div className="relative flex justify-center bg-[var(--app-bg)] p-5 sm:p-7">
        <div
          key={`${breakpoint}-${stageKey}`}
          style={{ maxWidth: cfg.maxWidth }}
          className={`relative w-full overflow-hidden rounded-[var(--radius)] border border-[var(--kn-border-strong)] bg-[var(--surface)] transition-all duration-200 ${
            reducedMotion ? "" : "kn-stage-resize"
          }`}
        >
          {showGuides && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 grid grid-cols-6 gap-2 px-4 sm:grid-cols-12"
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="h-full border-x border-[var(--kn-cyan-border)] bg-[var(--kn-cyan-wash)] opacity-35"
                />
              ))}
            </div>
          )}

          <div className="relative z-0 p-5">{children}</div>
        </div>
      </div>
    </div>
  );
}
