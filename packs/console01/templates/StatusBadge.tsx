"use client";

import type { ReactNode } from "react";
import { CheckCircle, Lightning, Sparkle, Trophy, WarningCircle } from "@phosphor-icons/react";

export type HudBadgeTone = "amber" | "saved" | "chrome" | "club" | "alert";

export interface StatusBadgeProps {
  tone?: HudBadgeTone;
  children: ReactNode;
  className?: string;
}

const TONE_MAP: Record<HudBadgeTone, { bg: string; fg: string; border: string; icon: ReactNode }> = {
  amber: {
    bg: "var(--c1-amber-wash)",
    fg: "var(--c1-amber-led)",
    border: "var(--c1-amber-border)",
    icon: <Lightning size={12} weight="fill" aria-hidden="true" />,
  },
  saved: {
    bg: "var(--c1-emerald-wash)",
    fg: "var(--success)",
    border: "var(--c1-emerald-border)",
    icon: <CheckCircle size={12} weight="bold" aria-hidden="true" />,
  },
  chrome: {
    bg: "var(--c1-indigo-wash)",
    fg: "var(--highlight)",
    border: "var(--c1-indigo-border)",
    icon: <Sparkle size={12} weight="bold" aria-hidden="true" />,
  },
  club: {
    bg: "var(--c1-cyan-wash)",
    fg: "var(--c1-circuit-cyan)",
    border: "var(--c1-cyan-border)",
    icon: <Trophy size={12} weight="bold" aria-hidden="true" />,
  },
  alert: {
    bg: "var(--c1-crimson-wash)",
    fg: "var(--destructive)",
    border: "var(--c1-crimson-border)",
    icon: <WarningCircle size={12} weight="bold" aria-hidden="true" />,
  },
};

export function StatusBadge({ tone = "amber", children, className = "" }: StatusBadgeProps) {
  const palette = TONE_MAP[tone];
  return (
    <span
      className={`c1-mono inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-bold uppercase ${className}`.trim()}
      style={{
        backgroundColor: palette.bg,
        color: palette.fg,
        border: `1px solid ${palette.border}`,
      }}
    >
      {palette.icon}
      <span>{children}</span>
    </span>
  );
}
