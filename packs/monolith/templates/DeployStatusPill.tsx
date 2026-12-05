export type DeployStatus = "ready" | "building" | "error";

const STATUS_MAP: Record<
  DeployStatus,
  { label: string; dotClass: string; badgeClass: string }
> = {
  ready: {
    label: "Ready",
    dotClass: "bg-[var(--chart-3)]",
    badgeClass: "border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]",
  },
  building: {
    label: "Building",
    dotClass: "bg-[var(--chart-4)] mo-dot-building mo-dot-building",
    badgeClass:
      "border-[var(--status-building-border)] bg-[var(--status-building-bg)] text-[var(--status-building-foreground)]",
  },
  error: {
    label: "Error",
    dotClass: "bg-[var(--destructive)]",
    badgeClass:
      "border-[var(--status-error-border)] bg-[var(--status-error-bg)] text-[var(--destructive)]",
  },
};

export function DeployStatusPill({ status }: { status: DeployStatus }) {
  const cfg = STATUS_MAP[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10.5px] font-medium ${cfg.badgeClass}`}
    >
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${cfg.dotClass}`} />
      <span>{cfg.label}</span>
    </span>
  );
}
