import {
  CheckCircle,
  Clock,
  Hash,
  Lightning,
  Tray,
  VideoCamera,
} from "@phosphor-icons/react";

export type CommsStatus =
  | "unread"
  | "triaged"
  | "snoozed"
  | "clip"
  | "urgent"
  | "channel";

const STATUS_CONFIG: Record<
  CommsStatus,
  {
    label: string;
    toneClass: string;
  }
> = {
  unread: {
    label: "Unread",
    toneClass: "text-[var(--iz-highlight-ink)] bg-[var(--iz-highlight-wash)]",
  },
  triaged: {
    label: "Done",
    toneClass: "text-[var(--iz-success)] bg-[var(--iz-success-wash)]",
  },
  snoozed: {
    label: "Snoozed",
    toneClass: "text-[var(--iz-warning)] bg-[var(--iz-warning-wash)]",
  },
  clip: {
    label: "Clip",
    toneClass: "text-[var(--iz-violet-ink)] bg-[var(--iz-violet-wash)]",
  },
  urgent: {
    label: "Urgent",
    toneClass: "text-[var(--iz-destructive-ink)] bg-[var(--iz-destructive-wash)]",
  },
  channel: {
    label: "Channel",
    toneClass: "text-[var(--muted-foreground)] bg-[var(--secondary)]",
  },
};

function StatusIcon({ status }: { status: CommsStatus }) {
  const cls = "h-3 w-3 shrink-0";
  if (status === "triaged") return <CheckCircle className={cls} weight="regular" aria-hidden="true" />;
  if (status === "snoozed") return <Clock className={cls} weight="regular" aria-hidden="true" />;
  if (status === "clip") return <VideoCamera className={cls} weight="regular" aria-hidden="true" />;
  if (status === "urgent") return <Lightning className={cls} weight="fill" aria-hidden="true" />;
  if (status === "channel") return <Hash className={cls} weight="regular" aria-hidden="true" />;
  return <Tray className={cls} weight="regular" aria-hidden="true" />;
}

export interface StatusBadgeProps {
  status: CommsStatus;
  showLabel?: boolean;
  className?: string;
}

export function StatusBadge({
  status,
  showLabel = true,
  className = "",
}: StatusBadgeProps) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-[4px] border border-[var(--border)] px-1.5 py-0.5 text-[11px] font-medium leading-none ${cfg.toneClass} ${className}`.trim()}
    >
      <StatusIcon status={status} />
      {showLabel ? <span>{cfg.label}</span> : <span className="sr-only">{cfg.label}</span>}
    </span>
  );
}
