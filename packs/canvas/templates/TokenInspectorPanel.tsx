"use client";

import { useState } from "react";
import { ArrowsHorizontal, ArrowsVertical, SlidersHorizontal } from "@phosphor-icons/react";

const SWATCH_TOKENS = [
  {
    id: "accent",
    name: "Canvas Blue",
    token: "var(--accent)",
    ink: "var(--accent-ink)",
    foreground: "var(--accent-foreground)",
    cssVar: "--accent",
  },
  {
    id: "highlight",
    name: "Cursor Violet",
    token: "var(--highlight)",
    ink: "var(--highlight-ink)",
    foreground: "var(--highlight-foreground)",
    cssVar: "--highlight",
  },
  {
    id: "success",
    name: "Success Mint",
    token: "var(--success)",
    ink: "var(--success-ink)",
    foreground: "var(--success-foreground)",
    cssVar: "--success",
  },
  {
    id: "destructive",
    name: "Coral Alert",
    token: "var(--destructive)",
    ink: "var(--destructive-ink)",
    foreground: "var(--destructive-foreground)",
    cssVar: "--destructive",
  },
] as const;

/**
 * Interactive right-hand design inspector panel with live Auto-Layout axis switcher,
 * gap & corner radius sliders, semantic token swatch picker, and bounded preview frame.
 */
export function TokenInspectorPanel() {
  const [direction, setDirection] = useState<"row" | "col">("row");
  const [gap, setGap] = useState(12);
  const [radius, setRadius] = useState(12);
  const [swatchId, setSwatchId] = useState<(typeof SWATCH_TOKENS)[number]["id"]>("accent");

  const activeSwatch = SWATCH_TOKENS.find((sw) => sw.id === swatchId) ?? SWATCH_TOKENS[0];

  return (
    <section
      aria-label="Design Token & Auto-Layout Inspector"
      className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]"
    >
      {/* Left Interactive Frame Preview */}
      <div className="flex items-center justify-center p-6 cv-stage-backdrop border-b lg:border-b-0 lg:border-r border-[var(--border)]">
        <div
          style={{ borderRadius: `${radius}px`, borderColor: activeSwatch.token }}
          className="w-full max-w-xs border-2 bg-[var(--card)] p-4 shadow-[var(--cv-shadow-stage)] space-y-3 transition-[border-radius] duration-150"
        >
          <div
            className="flex items-center justify-between font-mono text-[10px] tabular-nums"
            style={{ color: activeSwatch.ink }}
          >
            <span>Frame / Auto-Layout</span>
            <span>
              {activeSwatch.cssVar} · gap: {gap}px
            </span>
          </div>
          <div
            style={{ gap: `${gap}px` }}
            className={`flex ${direction === "row" ? "flex-row" : "flex-col"}`}
          >
            <div
              style={{
                backgroundColor: activeSwatch.token,
                color: activeSwatch.foreground,
              }}
              className="flex-1 rounded-[var(--radius)] px-3 py-2 text-center font-mono text-[11px] font-semibold"
            >
              Primary CTA
            </div>
            <div className="flex-1 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-center font-mono text-[11px] text-[var(--foreground)]">
              Secondary
            </div>
          </div>
        </div>
      </div>

      {/* Right Property Inspector */}
      <div className="bg-[var(--surface)] p-4 space-y-4 font-mono text-xs">
        <div className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]">
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Auto-Layout & Tokens</span>
        </div>

        <div className="space-y-1.5">
          <div className="text-[11px] text-[var(--muted-foreground)]">Direction</div>
          <div className="grid grid-cols-2 gap-1.5" role="group" aria-label="Auto-Layout direction">
            <button
              type="button"
              aria-pressed={direction === "row"}
              onClick={() => setDirection("row")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-[var(--radius)] py-1.5 transition-colors cursor-pointer ${
                direction === "row"
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                  : "border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              <ArrowsHorizontal className="h-3.5 w-3.5" aria-hidden="true" /> Row
            </button>
            <button
              type="button"
              aria-pressed={direction === "col"}
              onClick={() => setDirection("col")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-[var(--radius)] py-1.5 transition-colors cursor-pointer ${
                direction === "col"
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                  : "border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              <ArrowsVertical className="h-3.5 w-3.5" aria-hidden="true" /> Column
            </button>
          </div>
        </div>

        <label className="block space-y-1">
          <div className="flex justify-between text-[11px] tabular-nums">
            <span className="text-[var(--muted-foreground)]">Item Gap</span>
            <span className="text-[var(--foreground)]">{gap}px</span>
          </div>
          <input
            type="range"
            min={4}
            max={24}
            value={gap}
            aria-label="Item gap"
            onChange={(e) => setGap(Number(e.target.value))}
            className="w-full accent-[var(--primary)] cursor-pointer"
          />
        </label>

        <label className="block space-y-1">
          <div className="flex justify-between text-[11px] tabular-nums">
            <span className="text-[var(--muted-foreground)]">Corner Radius</span>
            <span className="text-[var(--foreground)]">{radius}px</span>
          </div>
          <input
            type="range"
            min={0}
            max={24}
            value={radius}
            aria-label="Corner radius"
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-full accent-[var(--primary)] cursor-pointer"
          />
        </label>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-[var(--muted-foreground)]">Fill Style</span>
            <span className="text-[var(--foreground)]">{activeSwatch.cssVar}</span>
          </div>
          <div className="flex items-center gap-2" role="group" aria-label="Semantic fill tokens">
            {SWATCH_TOKENS.map((sw) => {
              const selected = swatchId === sw.id;
              return (
                <button
                  key={sw.id}
                  type="button"
                  aria-label={sw.name}
                  aria-pressed={selected}
                  onClick={() => setSwatchId(sw.id)}
                  style={{ backgroundColor: sw.token }}
                  className={`h-6 w-6 rounded-full border-2 transition-transform cursor-pointer ${
                    selected ? "border-[var(--foreground)] scale-110" : "border-transparent"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
