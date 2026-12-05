"use client";

import { useEffect, useRef } from "react";
import { Cpu } from "@phosphor-icons/react";

export interface CircuitStatusHudProps {
  activeTitle: string;
  serial: string;
  blocks: number;
  fps?: number;
  amberLedGlow?: boolean;
}

export function CircuitStatusHud({
  activeTitle,
  serial,
  blocks,
  fps = 60,
  amberLedGlow = true,
}: CircuitStatusHudProps) {
  const hudRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = hudRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          el.setAttribute("data-offscreen", entry.isIntersecting ? "false" : "true");
        }
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={hudRef}
      data-offscreen="false"
      className="c1-bevel-panel p-4 flex flex-col gap-3"
      aria-label={`Hardware bus status for ${activeTitle}`}
    >
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-2 font-bold uppercase tracking-wider">
          <Cpu size={15} weight="bold" style={{ color: "var(--highlight)" }} aria-hidden="true" />
          <span>PCB BUS MONITOR</span>
        </span>
        <span className="inline-flex items-center gap-1.5 c1-mono font-bold" style={{ color: "var(--c1-amber-led)" }}>
          <span
            className="w-2 h-2 rounded-full c1-led-pulse"
            style={{
              backgroundColor: "var(--c1-amber-led)",
              boxShadow: amberLedGlow ? "var(--c1-amber-glow)" : "none",
            }}
            aria-hidden="true"
          />
          {serial}
        </span>
      </div>

      <div
        className="rounded border p-2 overflow-hidden"
        style={{ backgroundColor: "var(--c1-panel-inset)", borderColor: "var(--border)" }}
      >
        <svg
          viewBox="0 0 420 156"
          className="w-full h-auto block"
          role="img"
          aria-label={`Circuit telemetry for ${activeTitle}: 64-BIT bus active, ${blocks} blocks SRAM, ${fps} FPS locked`}
        >
          {/* Subtle coordinate grid */}
          <line x1="16" y1="36" x2="404" y2="36" stroke="var(--chart-grid)" strokeWidth="1" />
          <line x1="16" y1="78" x2="404" y2="78" stroke="var(--chart-grid)" strokeWidth="1" />
          <line x1="16" y1="120" x2="404" y2="120" stroke="var(--chart-grid)" strokeWidth="1" />

          {/* Orthogonal PCB schematic traces */}
          <path
            d="M 28 36 H 138 L 158 78 H 262 L 282 36 H 392"
            fill="none"
            stroke="var(--highlight)"
            strokeWidth="2"
            className="c1-circuit-flow"
          />
          <path
            d="M 28 120 H 124 L 146 78 H 274 L 296 120 H 392"
            fill="none"
            stroke="var(--c1-circuit-cyan)"
            strokeWidth="2"
            className="c1-circuit-flow"
          />

          {/* Junction vias */}
          <circle cx="28" cy="36" r="4" fill="var(--c1-amber-led)" />
          <circle cx="392" cy="36" r="4" fill="var(--highlight)" />
          <circle cx="28" cy="120" r="4" fill="var(--c1-circuit-cyan)" />
          <circle cx="392" cy="120" r="4" fill="var(--success)" />

          {/* Collision-free opaque hardware status pills (rx=4) */}
          <rect x="44" y="16" width="96" height="24" rx="4" fill="var(--background)" stroke="var(--border)" />
          <text
            x="92"
            y="32"
            textAnchor="middle"
            fill="var(--foreground)"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
          >
            64-BIT BUS
          </text>

          <rect x="150" y="64" width="120" height="28" rx="4" fill="var(--surface)" stroke="var(--primary)" strokeWidth="1.25" />
          <text
            x="210"
            y="82"
            textAnchor="middle"
            fill="var(--c1-amber-led)"
            fontSize="11"
            fontWeight="700"
            fontFamily="var(--font-mono)"
          >
            C01-X CORE
          </text>

          <rect x="278" y="16" width="98" height="24" rx="4" fill="var(--background)" stroke="var(--border)" />
          <text
            x="327"
            y="32"
            textAnchor="middle"
            fill="var(--c1-circuit-cyan)"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
          >
            {fps} FPS LOCK
          </text>

          <rect x="148" y="114" width="124" height="24" rx="4" fill="var(--background)" stroke="var(--border)" />
          <text
            x="210"
            y="130"
            textAnchor="middle"
            fill="var(--success)"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
          >
            SRAM {blocks} / 16 BLK
          </text>
        </svg>
      </div>
    </div>
  );
}
