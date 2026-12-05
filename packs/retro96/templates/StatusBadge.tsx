import { CheckCircle, Clock, SealCheck, Warning } from "@phosphor-icons/react";

export type CatalogBadgeTone = "new" | "stock" | "build" | "alert" | "crimson" | "neutral";

export interface StatusBadgeProps {
  tone: CatalogBadgeTone;
  label: string;
}

/**
 * 0px sharp status tags and NEW! burst stickers strictly bound to Retro96 semantic CSS variables.
 */
export function StatusBadge({ tone, label }: StatusBadgeProps) {
  if (tone === "new") {
    return (
      <span className="inline-flex items-center gap-1 rounded-none border border-[var(--border)] bg-[var(--r9-sticker-yellow)] px-1.5 py-0.5 font-sans text-[10px] font-extrabold uppercase tracking-[0.05em] text-[var(--r9-sticker-ink)]">
        <SealCheck size={11} weight="bold" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "crimson") {
    return (
      <span className="inline-flex items-center gap-1 rounded-none border border-[var(--border)] bg-[var(--r9-crimson)] px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[var(--r9-on-crimson)]">
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "stock") {
    return (
      <span className="inline-flex items-center gap-1 rounded-none border border-[var(--border)] bg-[var(--r9-success-wash)] px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[var(--r9-success)]">
        <CheckCircle size={11} weight="bold" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "build") {
    return (
      <span className="inline-flex items-center gap-1 rounded-none border border-[var(--border)] bg-[var(--r9-warning-wash)] px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[var(--r9-warning)]">
        <Clock size={11} weight="bold" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "alert") {
    return (
      <span className="inline-flex items-center gap-1 rounded-none border border-[var(--border)] bg-[var(--r9-destructive-wash)] px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[var(--r9-destructive)]">
        <Warning size={11} weight="bold" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-none border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[var(--foreground)]">
      {label}
    </span>
  );
}

export interface CatalogKpiCardProps {
  label: string;
  value: string;
  note?: string;
  tone?: "paper" | "sage" | "salmon" | "sky" | "peach";
}

const KPI_BG_VAR: Record<NonNullable<CatalogKpiCardProps["tone"]>, string> = {
  paper: "var(--muted)",
  sage: "var(--r9-ribbon-sage)",
  salmon: "var(--r9-ribbon-salmon)",
  sky: "var(--r9-ribbon-sky)",
  peach: "var(--r9-ribbon-peach)",
};

export function CatalogKpiCard({
  label,
  value,
  note,
  tone = "paper",
}: CatalogKpiCardProps) {
  return (
    <div
      className="r9-bevel-box rounded-none border border-[var(--border)] p-3.5"
      style={{ backgroundColor: KPI_BG_VAR[tone] }}
    >
      <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] text-[var(--foreground)]">
        {label}
      </div>
      <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-[var(--foreground)]">
        {value}
      </div>
      {note && (
        <div className="mt-1 font-sans text-xs text-[var(--foreground)]">
          {note}
        </div>
      )}
    </div>
  );
}
