"use client";

import type { ReactNode } from "react";
import { CheckCircle, Clock, Sparkle, Star, WarningCircle } from "@phosphor-icons/react";

export type BadgeTone = "ready" | "brewing" | "gold" | "seasonal" | "alert";

export interface StatusBadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}

const TONE_STYLES: Record<
  BadgeTone,
  { bg: string; fg: string; border: string; icon: ReactNode }
> = {
  ready: {
    bg: "var(--cf-green-wash)",
    fg: "var(--accent)",
    border: "var(--cf-green-border)",
    icon: <CheckCircle size={13} weight="bold" aria-hidden="true" />,
  },
  brewing: {
    bg: "var(--secondary)",
    fg: "var(--secondary-foreground)",
    border: "var(--cf-green-border)",
    icon: <Clock size={13} weight="bold" aria-hidden="true" />,
  },
  gold: {
    bg: "var(--cf-amber-wash)",
    fg: "var(--cf-gold-ink-on-light)",
    border: "var(--cf-gold-border)",
    icon: <Star size={13} weight="fill" aria-hidden="true" />,
  },
  seasonal: {
    bg: "var(--cf-sage-wash)",
    fg: "var(--foreground)",
    border: "var(--cf-green-border)",
    icon: <Sparkle size={13} weight="bold" aria-hidden="true" />,
  },
  alert: {
    bg: "var(--cf-red-wash)",
    fg: "var(--destructive)",
    border: "var(--cf-red-border)",
    icon: <WarningCircle size={13} weight="bold" aria-hidden="true" />,
  },
};

export function StatusBadge({ tone = "ready", children, className = "" }: StatusBadgeProps) {
  const palette = TONE_STYLES[tone];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${className}`.trim()}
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
