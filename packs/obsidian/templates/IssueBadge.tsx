export type IssueStatus = "backlog" | "todo" | "in-progress" | "done" | "urgent";

const STATUS_STYLE: Record<IssueStatus, { dot: string; label: string }> = {
  backlog: { dot: "border border-dashed border-[var(--muted-foreground)] opacity-70", label: "Backlog" },
  todo: { dot: "border border-[var(--muted-foreground)]", label: "Todo" },
  "in-progress": { dot: "border-2 border-[var(--chart-4)]", label: "In Progress" },
  done: { dot: "bg-[var(--accent)]", label: "Done" },
  urgent: { dot: "bg-[var(--destructive)]", label: "Urgent" },
};

export function IssueBadge({
  status,
  showLabel = true,
}: {
  status: IssueStatus;
  showLabel?: boolean;
}) {
  const cfg = STATUS_STYLE[status];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--border)] bg-[var(--secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--foreground)]">
      <span className={`h-2.5 w-2.5 rounded-full ${cfg.dot}`} aria-hidden="true" />
      {showLabel ? <span>{cfg.label}</span> : <span className="sr-only">{cfg.label}</span>}
    </span>
  );
}
