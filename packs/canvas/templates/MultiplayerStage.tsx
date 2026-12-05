"use client";

import { useEffect, useRef, useState } from "react";
import { ChatCircle, Cursor, FrameCorners, PenNib } from "@phosphor-icons/react";

const TOOLS = [
  { id: "select", label: "Move", shortcut: "V", icon: Cursor },
  { id: "frame", label: "Frame", shortcut: "F", icon: FrameCorners },
  { id: "pen", label: "Pen", shortcut: "P", icon: PenNib },
  { id: "comment", label: "Comment", shortcut: "C", icon: ChatCircle },
] as const;

const ARTBOARDS = [
  {
    id: "hero",
    name: "Hero Frame",
    dimensions: "320 × 180",
    title: "Collaborative Canvas",
    subtitle: "Vector precision + live multiplayer tokens.",
  },
  {
    id: "card",
    name: "Pricing Card",
    dimensions: "360 × 216",
    title: "Studio Team Plan",
    subtitle: "Unlimited shared libraries and token variables.",
  },
  {
    id: "sheet",
    name: "Token Sheet",
    dimensions: "400 × 240",
    title: "Dual-Mode Swatches",
    subtitle: "Synchronized Light and Dark CSS variables.",
  },
] as const;

/**
 * Canvas multiplayer design stage with floating bottom tool dock,
 * artboard switcher, live collaborator cursor tags, offscreen pause,
 * and tabular-nums frame inspector bound strictly to semantic CSS variables.
 */
export function MultiplayerStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tool, setTool] = useState<(typeof TOOLS)[number]["id"]>("select");
  const [artboardId, setArtboardId] = useState<(typeof ARTBOARDS)[number]["id"]>("hero");
  const [radius, setRadius] = useState(16);
  const [offscreen, setOffscreen] = useState(false);

  const activeArtboard = ARTBOARDS.find((item) => item.id === artboardId) ?? ARTBOARDS[0];
  const activeTool = TOOLS.find((item) => item.id === tool) ?? TOOLS[0];

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setOffscreen(!entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={stageRef}
      data-offscreen={offscreen ? "true" : "false"}
      className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--card)] px-4 py-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="truncate font-medium text-[var(--foreground)]">
            Design System / {activeArtboard.name}
          </span>
          <div className="hidden sm:flex items-center gap-1" role="group" aria-label="Artboard presets">
            {ARTBOARDS.map((board) => {
              const selected = board.id === artboardId;
              return (
                <button
                  key={board.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setArtboardId(board.id)}
                  className={`rounded-[var(--radius)] px-2 py-0.5 font-mono text-[10.5px] transition-colors cursor-pointer ${
                    selected
                      ? "bg-[var(--accent-wash)] text-[var(--accent-ink)]"
                      : "text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {board.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums">
          <span className="text-[var(--muted-foreground)]">Radius: {radius}px</span>
          <input
            type="range"
            min={0}
            max={24}
            value={radius}
            aria-label="Corner radius"
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-20 accent-[var(--accent)] cursor-pointer"
          />
          <span className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[var(--foreground)]">
            100%
          </span>
        </div>
      </div>

      {/* Canvas Grid Stage */}
      <div className="relative flex min-h-[260px] items-center justify-center p-8 cv-stage-backdrop">
        {/* Collaborator cursors */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-6 sm:left-10 top-8 flex items-center gap-1 cv-cursor-float"
        >
          <Cursor className="h-3.5 w-3.5 text-[var(--accent)]" weight="fill" />
          <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent-foreground)]">
            Northstar
          </span>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-6 sm:right-12 top-12 flex items-center gap-1 cv-cursor-float-delayed"
        >
          <Cursor className="h-3.5 w-3.5 text-[var(--highlight)]" weight="fill" />
          <span className="rounded-full bg-[var(--highlight)] px-2 py-0.5 text-[10px] font-medium text-[var(--highlight-foreground)]">
            Meridian
          </span>
        </div>

        {/* Selected Frame */}
        <div
          className="relative w-64 border-2 border-[var(--accent)] bg-[var(--card)] p-5 shadow-[var(--cv-shadow-stage)] transition-[border-radius] duration-150"
          style={{ borderRadius: `${radius}px` }}
        >
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--accent-ink)] tabular-nums">
            <span>Frame {activeArtboard.dimensions}</span>
            <span>{activeTool.label} ({activeTool.shortcut})</span>
          </div>
          <div className="mt-2 text-lg font-normal tracking-[-0.02em] text-[var(--card-foreground)]">
            {activeArtboard.title}
          </div>
          <p className="mt-1 text-xs text-[var(--muted-foreground)]">
            {activeArtboard.subtitle}
          </p>
        </div>

        {/* Floating Bottom Tool Dock */}
        <div
          role="toolbar"
          aria-label="Canvas vector tools"
          className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--popover)] p-1 shadow-[var(--cv-shadow-dock)]"
        >
          {TOOLS.map((item) => {
            const Icon = item.icon;
            const active = tool === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTool(item.id)}
                aria-label={`${item.label} (${item.shortcut})`}
                aria-pressed={active}
                className={`rounded-[var(--radius-md)] p-2 transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--accent)] text-[var(--accent-foreground)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
