"use client";

import { useState } from "react";
import {
  ArrowsClockwise,
  BezierCurve,
  BoundingBox,
  Check,
  Copy,
  GridFour,
  SlidersHorizontal,
  Swatches,
} from "@phosphor-icons/react";

export interface SwatchOption {
  id: string;
  label: string;
  tokenVar: string;
  strokeVar: string;
}

export interface VectorInspectorStageProps {
  showPixelGrid?: boolean;
  showCoordinates?: boolean;
  initialRadius?: number;
  initialBlur?: number;
  initialStrokeWidth?: number;
}

const SWATCHES: SwatchOption[] = [
  { id: "amber", label: "Diamond Amber", tokenVar: "var(--vl-highlight)", strokeVar: "var(--vl-ink)" },
  { id: "jet", label: "Studio Jet", tokenVar: "var(--vl-accent)", strokeVar: "var(--vl-highlight)" },
  { id: "cobalt", label: "Blueprint Cobalt", tokenVar: "var(--vl-info)", strokeVar: "var(--vl-surface)" },
  { id: "emerald", label: "Stable Emerald", tokenVar: "var(--vl-verified)", strokeVar: "var(--vl-surface)" },
  { id: "orchid", label: "Halo Orchid", tokenVar: "var(--vl-halo-violet)", strokeVar: "var(--vl-ink)" },
];

/**
 * Interactive Vectorlab artboard and real-time property inspector.
 * Tweaks corner radius, shadow blur, stroke width, and semantic fill swatch
 * updating the coordinate-framed SVG artwork live with tabular-nums readouts.
 */
export function VectorInspectorStage({
  showPixelGrid = true,
  showCoordinates = true,
  initialRadius = 24,
  initialBlur = 18,
  initialStrokeWidth = 2.5,
}: VectorInspectorStageProps) {
  const [cornerRadius, setCornerRadius] = useState(initialRadius);
  const [shadowBlur, setShadowBlur] = useState(initialBlur);
  const [strokeWidth, setStrokeWidth] = useState(initialStrokeWidth);
  const [swatchId, setSwatchId] = useState<string>("amber");
  const [copiedSvg, setCopiedSvg] = useState(false);

  const activeSwatch = SWATCHES.find((s) => s.id === swatchId) ?? SWATCHES[0];

  function handleReset() {
    setCornerRadius(initialRadius);
    setShadowBlur(initialBlur);
    setStrokeWidth(initialStrokeWidth);
    setSwatchId("amber");
  }

  async function handleCopySpec() {
    const snippet = `<rect x="136" y="76" width="208" height="168" rx="${cornerRadius}" fill="${activeSwatch.tokenVar}" stroke="${activeSwatch.strokeVar}" stroke-width="${strokeWidth}" />`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedSvg(true);
      window.setTimeout(() => setCopiedSvg(false), 1800);
    } catch {
      setCopiedSvg(false);
    }
  }

  return (
    <section
      aria-label="Vector inspector workbench"
      className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-5 items-stretch"
    >
      {/* Floating Coordinate Artboard */}
      <div className="vl-floating-card vl-artboard-snap flex flex-col overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--vl-bg-soft)] px-4 py-3">
          <div className="flex items-center gap-2">
            <BoundingBox size={16} weight="regular" aria-hidden="true" className="text-[var(--muted-foreground)]" />
            <span className="text-[13px] font-semibold text-[var(--foreground)]">
              Northstar_Crest.vlab
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="vl-mono rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--muted-foreground)]">
              480 × 320 px
            </span>
            {showPixelGrid && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--vl-amber-surface)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--vl-amber-text)]">
                <GridFour size={12} weight="bold" aria-hidden="true" />
                Grid 24px
              </span>
            )}
          </div>
        </div>

        <div className="relative flex-1 flex items-center justify-center p-4 sm:p-6 bg-[var(--background)]">
          <svg
            viewBox="0 0 480 320"
            role="img"
            aria-label={`Live vector artboard showing ${activeSwatch.label} frame with ${cornerRadius}px corner radius, ${strokeWidth}px stroke width, and ${shadowBlur}px ambient shadow blur`}
            className="w-full max-w-[540px] h-auto rounded-[14px] border border-[var(--border)] bg-[var(--surface)]"
          >
            <defs>
              <pattern
                id="vl-tpl-grid"
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="var(--chart-grid)"
                  strokeWidth="1"
                />
              </pattern>
              <filter id="vl-tpl-blur" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation={Math.max(0.5, shadowBlur * 0.45)} />
              </filter>
            </defs>

            {showPixelGrid && (
              <rect x="0" y="0" width="480" height="320" fill="url(#vl-tpl-grid)" />
            )}

            {/* Ruler Axis Marks */}
            {showCoordinates && (
              <g
                fontFamily="var(--font-mono)"
                fontSize="10"
                fill="var(--chart-axis)"
              >
                <text x="12" y="16">0</text>
                <text x="120" y="16">120</text>
                <text x="240" y="16">240</text>
                <text x="360" y="16">360</text>
                <text x="10" y="124">120</text>
                <text x="10" y="244">240</text>
              </g>
            )}

            {/* Live Shadow Layer */}
            {shadowBlur > 0 && (
              <rect
                x="140"
                y="88"
                width="200"
                height="156"
                rx={cornerRadius}
                fill={activeSwatch.tokenVar}
                fillOpacity="0.28"
                filter="url(#vl-tpl-blur)"
              />
            )}

            {/* Primary Vector Frame */}
            <rect
              x="140"
              y="78"
              width="200"
              height="156"
              rx={cornerRadius}
              fill={activeSwatch.tokenVar}
              fillOpacity="0.92"
              stroke={activeSwatch.strokeVar}
              strokeWidth={strokeWidth}
            />

            {/* Precision Inner Bezier Curve */}
            <path
              d="M 178 184 C 204 114, 276 114, 302 184"
              fill="none"
              stroke="var(--vl-surface)"
              strokeWidth={Math.max(1.75, strokeWidth)}
              strokeLinecap="round"
            />

            {/* Tangent Handle Guides */}
            <line
              x1="178"
              y1="184"
              x2="204"
              y2="114"
              stroke="var(--vl-info)"
              strokeWidth="1.25"
              strokeDasharray="3 3"
            />
            <line
              x1="302"
              y1="184"
              x2="276"
              y2="114"
              stroke="var(--vl-info)"
              strokeWidth="1.25"
              strokeDasharray="3 3"
            />

            {/* Anchor Points & Tangent Handles */}
            <circle cx="204" cy="114" r="4.5" fill="var(--vl-surface)" stroke="var(--vl-info)" strokeWidth="2" />
            <circle cx="276" cy="114" r="4.5" fill="var(--vl-surface)" stroke="var(--vl-info)" strokeWidth="2" />
            <rect
              x="173"
              y="179"
              width="10"
              height="10"
              rx="2"
              fill="var(--vl-highlight)"
              stroke="var(--vl-ink)"
              strokeWidth="1.5"
              className="vl-bezier-pulse"
            />
            <rect
              x="297"
              y="179"
              width="10"
              height="10"
              rx="2"
              fill="var(--vl-highlight)"
              stroke="var(--vl-ink)"
              strokeWidth="1.5"
            />

            {/* Opaque Non-Colliding Coordinate Pills */}
            {showCoordinates && (
              <g fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
                <rect
                  x="26"
                  y="256"
                  width="118"
                  height="26"
                  rx="6"
                  fill="var(--vl-surface)"
                  stroke="var(--vl-border-strong)"
                />
                <text x="38" y="273" fill="var(--vl-ink)">
                  R {cornerRadius}px · S {strokeWidth.toFixed(1)}
                </text>

                <rect
                  x="332"
                  y="256"
                  width="122"
                  height="26"
                  rx="6"
                  fill="var(--vl-surface)"
                  stroke="var(--vl-border-strong)"
                />
                <text x="344" y="273" fill="var(--vl-ink)">
                  Blur {shadowBlur}px
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--vl-bg-soft)] px-4 py-2.5 text-[12px] text-[var(--muted-foreground)]">
          <span className="inline-flex items-center gap-1.5">
            <BezierCurve size={14} weight="regular" aria-hidden="true" />
            Cubic Bezier · 2 anchors · 2 tangent handles
          </span>
          <span className="vl-mono text-[var(--foreground)] font-medium">
            {activeSwatch.label}
          </span>
        </div>
      </div>

      {/* Floating Inspector Controls */}
      <div className="vl-floating-card vl-inspector-fade flex flex-col justify-between p-5 gap-5">
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={16} weight="regular" aria-hidden="true" />
              <h2 className="text-[15px] font-semibold text-[var(--foreground)]">
                Vector Inspector
              </h2>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--vl-bg-soft)] px-3 py-1 text-[12px] font-medium text-[var(--foreground)] hover:bg-[var(--vl-surface-muted)] transition-colors cursor-pointer"
            >
              <ArrowsClockwise size={13} weight="bold" aria-hidden="true" />
              Reset
            </button>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="vl-tpl-radius" className="font-medium text-[var(--foreground)]">
                  Corner Radius
                </label>
                <span className="vl-mono rounded-[6px] border border-[var(--border)] bg-[var(--vl-field)] px-2 py-0.5 text-[12px] text-[var(--foreground)]">
                  {cornerRadius} px
                </span>
              </div>
              <input
                id="vl-tpl-radius"
                type="range"
                min={0}
                max={48}
                step={2}
                value={cornerRadius}
                aria-valuetext={`${cornerRadius} pixels`}
                onChange={(e) => setCornerRadius(Number(e.target.value))}
                className="w-full accent-[var(--vl-highlight)] cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="vl-tpl-blur" className="font-medium text-[var(--foreground)]">
                  Shadow Blur
                </label>
                <span className="vl-mono rounded-[6px] border border-[var(--border)] bg-[var(--vl-field)] px-2 py-0.5 text-[12px] text-[var(--foreground)]">
                  {shadowBlur} px
                </span>
              </div>
              <input
                id="vl-tpl-blur"
                type="range"
                min={0}
                max={40}
                step={2}
                value={shadowBlur}
                aria-valuetext={`${shadowBlur} pixels`}
                onChange={(e) => setShadowBlur(Number(e.target.value))}
                className="w-full accent-[var(--vl-highlight)] cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="vl-tpl-stroke" className="font-medium text-[var(--foreground)]">
                  Stroke Width
                </label>
                <span className="vl-mono rounded-[6px] border border-[var(--border)] bg-[var(--vl-field)] px-2 py-0.5 text-[12px] text-[var(--foreground)]">
                  {strokeWidth.toFixed(1)} px
                </span>
              </div>
              <input
                id="vl-tpl-stroke"
                type="range"
                min={1}
                max={8}
                step={0.5}
                value={strokeWidth}
                aria-valuetext={`${strokeWidth.toFixed(1)} pixels`}
                onChange={(e) => setStrokeWidth(Number(e.target.value))}
                className="w-full accent-[var(--vl-highlight)] cursor-pointer"
              />
            </div>

            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-1.5 text-[13px] font-medium text-[var(--foreground)]">
                <Swatches size={14} weight="regular" aria-hidden="true" />
                <span>Fill Swatch</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {SWATCHES.map((swatch) => {
                  const selected = swatch.id === swatchId;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => setSwatchId(swatch.id)}
                      aria-pressed={selected}
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                        selected
                          ? "border-[var(--foreground)] bg-[var(--vl-surface-muted)] text-[var(--foreground)]"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:border-[var(--vl-border-strong)]"
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-[var(--border)]"
                        style={{ backgroundColor: swatch.tokenVar }}
                        aria-hidden="true"
                      />
                      {swatch.label.split(" ")[1]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopySpec}
          className="vl-gloss-pill inline-flex h-10 w-full items-center justify-center gap-2 px-4 text-[13.5px] font-semibold cursor-pointer"
        >
          {copiedSvg ? (
            <>
              <Check size={15} weight="bold" aria-hidden="true" />
              Copied SVG layer
            </>
          ) : (
            <>
              <Copy size={15} weight="regular" aria-hidden="true" />
              Copy SVG geometry
            </>
          )}
        </button>
      </div>
    </section>
  );
}
