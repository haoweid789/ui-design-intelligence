"use client";

import {
  CalendarBlank,
  CheckCircle,
  Clock,
  Eye,
  WarningCircle,
} from "@phosphor-icons/react";

export type WorkStatus = "working" | "stuck" | "done" | "review" | "planned";

export interface StatusBadgeProps {
  status: WorkStatus;
  interactive?: boolean;
  onClick?: () => void;
  className?: string;
}

const STATUS_CONFIG: Record<WorkStatus, { label: string; bg: string }> = {
  done: { label: "Done", bg: "var(--wg-status-done)" },
  working: { label: "Working", bg: "var(--wg-status-working)" },
  stuck: { label: "Stuck", bg: "var(--wg-status-stuck)" },
  review: { label: "Review", bg: "var(--wg-status-review)" },
  planned: { label: "Planned", bg: "var(--wg-status-planned)" },
};

function StatusIcon({ status }: { status: WorkStatus }) {
  switch (status) {
    case "done":
      return <CheckCircle size={13} weight="fill" aria-hidden="true" />;
    case "working":
      return <Clock size={13} weight="fill" aria-hidden="true" />;
    case "stuck":
      return <WarningCircle size={13} weight="fill" aria-hidden="true" />;
    case "review":
      return <Eye size={13} weight="fill" aria-hidden="true" />;
    case "planned":
      return <CalendarBlank size={13} weight="fill" aria-hidden="true" />;
  }
}

/**
 * Full-fill semantic status cell pill for Workgrid — Multi-Status OS.
 * Supports static rendering or click-to-cycle interaction with WCAG 2.2 AA contrast.
 */
export function StatusBadge({
  status,
  interactive = false,
  onClick,
  className = "",
}: StatusBadgeProps) {
  const cfg = STATUS_CONFIG[status];
  const baseClass = `wg-pill-flip inline-flex min-w-[96px] items-center justify-center gap-1.5 whitespace-nowrap px-2.5 py-1 text-xs font-bold ${className}`.trim();
  const baseStyle = {
    borderRadius: "var(--radius-xs)",
    backgroundColor: cfg.bg,
    color: "var(--wg-status-ink)",
  };

  if (interactive && onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`Status: ${cfg.label}. Click to cycle status`}
        className={`${baseClass} transition-transform active:scale-95`}
        style={baseStyle}
      >
        <StatusIcon status={status} />
        <span>{cfg.label}</span>
      </button>
    );
  }

  return (
    <span className={baseClass} style={baseStyle}>
      <StatusIcon status={status} />
      <span>{cfg.label}</span>
    </span>
  );
}
