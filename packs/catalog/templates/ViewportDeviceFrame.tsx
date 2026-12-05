"use client";

import { useState, type ReactNode } from "react";
import {
  ArrowsClockwise,
  Desktop,
  DeviceMobile,
  DeviceTablet,
  FrameCorners,
  GridFour,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export type ViewportPresetId = "mobile" | "tablet" | "desktop" | "fluid";

export interface ViewportDeviceFrameProps {
  children: ReactNode;
  title?: string;
  initialPreset?: ViewportPresetId;
  onPresetChange?: (preset: ViewportPresetId) => void;
  showGridByDefault?: boolean;
  className?: string;
}

interface PresetSpec {
  id: ViewportPresetId;
  label: string;
  width: number | null;
  height: number;
}

const PRESETS: PresetSpec[] = [
  { id: "mobile", label: "Mobile", width: 390, height: 540 },
  { id: "tablet", label: "Tablet", width: 768, height: 520 },
  { id: "desktop", label: "Desktop", width: 1080, height: 520 },
  { id: "fluid", label: "Fluid", width: null, height: 500 },
];

const ZOOM_STEPS = [75, 100, 115] as const;

/**
 * Interactive cross-platform web & mobile device preview simulator with
 * smooth stage-resize-glide width transitions, orientation flip, zoom control,
 * and toggleable precision dot-grid backdrop.
 */
export function ViewportDeviceFrame({
  children,
  title = "northstar.example.com/preview",
  initialPreset = "desktop",
  onPresetChange,
  showGridByDefault = true,
  className = "",
}: ViewportDeviceFrameProps) {
  const [preset, setPreset] = useState<ViewportPresetId>(initialPreset);
  const [landscape, setLandscape] = useState(false);
  const [showGrid, setShowGrid] = useState(showGridByDefault);
  const [zoom, setZoom] = useState<(typeof ZOOM_STEPS)[number]>(100);

  const activeSpec = PRESETS.find((p) => p.id === preset) ?? PRESETS[2];
  const computedWidth =
    activeSpec.width === null
      ? null
      : landscape && (preset === "mobile" || preset === "tablet")
        ? Math.min(activeSpec.height + 160, 960)
        : activeSpec.width;

  const computedHeight =
    landscape && (preset === "mobile" || preset === "tablet")
      ? Math.max(activeSpec.width ?? 420, 380)
      : activeSpec.height;

  function selectPreset(next: ViewportPresetId) {
    setPreset(next);
    if (next === "desktop" || next === "fluid") {
      setLandscape(false);
    }
    onPresetChange?.(next);
  }

  return (
    <section
      aria-label="Cross-platform viewport preview simulator"
      className={`overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--ct-specular)] ${className}`}
    >
      {/* Simulator Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
        <div
          role="group"
          aria-label="Viewport device presets"
          className="inline-flex flex-wrap items-center gap-1 rounded-[8px] border border-[var(--border)] bg-[var(--ct-panel-inset)] p-1"
        >
          {PRESETS.map((item) => {
            const selected = preset === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => selectPreset(item.id)}
                style={
                  selected
                    ? {
                        backgroundColor: "var(--ct-surface-active)",
                        color: "var(--ct-cyan)",
                      }
                    : undefined
                }
                className={`inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 font-mono text-[11px] font-medium transition-colors duration-150 ${
                  selected
                    ? ""
                    : "text-[var(--muted-foreground)] hover:bg-[var(--ct-surface-hover)] hover:text-[var(--foreground)]"
                }`}
              >
                {item.id === "mobile" && <DeviceMobile className="h-3.5 w-3.5" aria-hidden="true" />}
                {item.id === "tablet" && <DeviceTablet className="h-3.5 w-3.5" aria-hidden="true" />}
                {item.id === "desktop" && <Desktop className="h-3.5 w-3.5" aria-hidden="true" />}
                {item.id === "fluid" && <FrameCorners className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge
            tone="cyan"
            label={computedWidth ? `${computedWidth} × ${computedHeight}px` : "100% Fluid"}
          />

          {(preset === "mobile" || preset === "tablet") && (
            <button
              type="button"
              onClick={() => setLandscape((prev) => !prev)}
              aria-pressed={landscape}
              aria-label="Toggle device orientation"
              className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border)] bg-[var(--ct-surface-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--foreground)] transition-colors duration-150 hover:border-[var(--ct-border-strong)]"
            >
              <ArrowsClockwise className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{landscape ? "Landscape" : "Portrait"}</span>
            </button>
          )}

          <div
            role="group"
            aria-label="Stage zoom level"
            className="inline-flex items-center rounded-[6px] border border-[var(--border)] bg-[var(--ct-panel-inset)] p-0.5 font-mono text-[10.5px]"
          >
            {ZOOM_STEPS.map((step) => (
              <button
                key={step}
                type="button"
                aria-pressed={zoom === step}
                onClick={() => setZoom(step)}
                className={`rounded-[5px] px-2 py-0.5 tabular-nums transition-colors duration-150 ${
                  zoom === step
                    ? "bg-[var(--ct-surface-elevated)] text-[var(--foreground)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {step}%
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            aria-pressed={showGrid}
            aria-label="Toggle canvas dot grid"
            style={
              showGrid
                ? {
                    borderColor: "var(--ct-pin-coral-border)",
                    color: "var(--ct-coral)",
                    backgroundColor: "var(--ct-pin-coral-bg)",
                  }
                : undefined
            }
            className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted-foreground)] transition-colors duration-150 hover:text-[var(--foreground)]"
          >
            <GridFour className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Grid</span>
          </button>
        </div>
      </div>

      {/* Stage Backdrop & Animated Device Frame */}
      <div
        className={`flex min-h-[380px] items-start justify-center overflow-x-auto p-4 sm:p-6 ${
          showGrid ? "ct-stage-canvas" : "bg-[var(--ct-stage-bg)]"
        }`}
      >
        <div
          key={`${preset}-${landscape ? "l" : "p"}`}
          style={{
            width: computedWidth ? `${computedWidth}px` : "100%",
            maxWidth: "100%",
            transform: zoom === 100 ? undefined : `scale(${zoom / 100})`,
            transformOrigin: "top center",
          }}
          className="ct-stage-glide overflow-hidden rounded-[12px] border border-[var(--ct-border-strong)] bg-[var(--background)] shadow-[var(--ct-chrome-shadow)] transition-[width] duration-[260ms] ease-[var(--ct-ease-glide)]"
        >
          {/* Device Top Chrome Bar */}
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-3.5 py-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--ct-coral)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--ct-amber)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--ct-emerald)]" />
            </div>
            <div className="truncate rounded-full border border-[var(--border)] bg-[var(--ct-panel-inset)] px-3 py-0.5 font-mono text-[10.5px] text-[var(--muted-foreground)]">
              {title}
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ct-ink-faint)]">
              {preset}
            </span>
          </div>

          {/* Rendered Component Slot */}
          <div className="p-5 sm:p-6">{children}</div>
        </div>
      </div>
    </section>
  );
}
