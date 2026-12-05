import type { ReactNode } from "react";
import {
  Info,
  CheckCircle as CheckCircle2,
  WarningCircle as AlertCircle,
} from "@phosphor-icons/react";

type Variant = "info" | "verified" | "terracotta";

const VARIANT_MAP: Record<
  Variant,
  { box: string; iconColor: string; Icon: typeof Info }
> = {
  info: {
    box: "border-[var(--al-info-border)] bg-[var(--al-info-surface)] text-[var(--al-info-ink)]",
    iconColor: "text-[var(--al-info)]",
    Icon: Info,
  },
  verified: {
    box: "border-[var(--al-verified-border)] bg-[var(--al-verified-surface)] text-[var(--al-verified-ink)]",
    iconColor: "text-[var(--al-verified)]",
    Icon: CheckCircle2,
  },
  terracotta: {
    box: "border-[var(--al-terracotta-border)] bg-[var(--al-terracotta-surface)] text-[var(--al-terracotta-ink)]",
    iconColor: "text-[var(--accent)]",
    Icon: AlertCircle,
  },
};

export interface EditorialCalloutProps {
  variant?: Variant;
  title: string;
  children: ReactNode;
}

export function EditorialCallout({
  variant = "info",
  title,
  children,
}: EditorialCalloutProps) {
  const cfg = VARIANT_MAP[variant];
  const Icon = cfg.Icon;
  return (
    <div
      role="note"
      className={`rounded-[12px] border p-3.5 text-xs ${cfg.box}`}
    >
      <div className="flex items-center gap-2 font-medium">
        <Icon className={`h-4 w-4 shrink-0 ${cfg.iconColor}`} />
        <span>{title}</span>
      </div>
      <div className="mt-1 pl-6 leading-relaxed opacity-90">{children}</div>
    </div>
  );
}
