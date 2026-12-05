"use client";

import {
  FlowArrow,
  FrameCorners,
  Hand,
  NoteBlank,
  Selection,
} from "@phosphor-icons/react";

export type BoardToolId = "select" | "sticky" | "connector" | "frame" | "hand";

export interface FloatingToolDockProps {
  activeTool: BoardToolId;
  onSelectTool: (tool: BoardToolId) => void;
  orientation?: "horizontal" | "vertical";
}

const TOOLS: { id: BoardToolId; label: string; keyHint: string }[] = [
  { id: "select", label: "Select", keyHint: "V" },
  { id: "sticky", label: "Sticky note", keyHint: "N" },
  { id: "connector", label: "Connector", keyHint: "L" },
  { id: "frame", label: "Frame", keyHint: "F" },
  { id: "hand", label: "Pan hand", keyHint: "H" },
];

/**
 * Floating Whiteboard tool dock with accessible aria-pressed toggles and shortcut hints.
 */
export function FloatingToolDock({
  activeTool,
  onSelectTool,
  orientation = "horizontal",
}: FloatingToolDockProps) {
  return (
    <div
      role="toolbar"
      aria-label="Whiteboard canvas tools"
      className={`wb-dock wb-dock-enter inline-flex items-center gap-1 p-1.5 ${
        orientation === "vertical" ? "flex-col" : "flex-row flex-wrap"
      }`}
    >
      {TOOLS.map((tool) => {
        const isActive = tool.id === activeTool;
        return (
          <button
            key={tool.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectTool(tool.id)}
            className={`inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              isActive
                ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                : "text-[var(--foreground)] hover:bg-[var(--wb-surface-hover)]"
            }`}
          >
            {tool.id === "select" && <Selection size={15} aria-hidden="true" />}
            {tool.id === "sticky" && <NoteBlank size={15} aria-hidden="true" />}
            {tool.id === "connector" && <FlowArrow size={15} aria-hidden="true" />}
            {tool.id === "frame" && <FrameCorners size={15} aria-hidden="true" />}
            {tool.id === "hand" && <Hand size={15} aria-hidden="true" />}
            <span>{tool.label}</span>
            <kbd className="wb-mono ml-0.5 rounded border border-[var(--border)] px-1 text-[10px] opacity-80">
              {tool.keyHint}
            </kbd>
          </button>
        );
      })}
    </div>
  );
}
