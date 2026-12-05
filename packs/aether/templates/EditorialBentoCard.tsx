"use client";

import { CaretRight } from "@phosphor-icons/react";

export interface EditorialBentoCardProps {
  title: string;
  date: string;
  category: string;
  href?: string;
  tone?: "blue" | "slate" | "mint";
}

const TONE_CLASSES: Record<NonNullable<EditorialBentoCardProps["tone"]>, string> = {
  blue: "ae-tone-blue",
  slate: "ae-tone-slate",
  mint: "ae-tone-mint",
};

export function EditorialBentoCard({
  title,
  date,
  category,
  href = "#article",
  tone = "blue",
}: EditorialBentoCardProps) {
  return (
    <a
      href={href}
      className="group ae-card flex flex-col justify-between overflow-hidden p-5 sm:flex-row sm:items-center sm:gap-6"
    >
      <div className="min-w-0 flex-1">
        <h3 className="text-[20px] font-medium leading-snug tracking-[-0.015em] text-[var(--foreground)]">
          {title}
        </h3>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-[13px] text-[var(--muted-foreground)]">
          <span className="ae-mono">{date}</span>
          <span>{category}</span>
          <span className="inline-flex items-center gap-1 font-medium text-[var(--foreground)]">
            Learn more
            <CaretRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>

      <div className="relative mt-4 h-28 w-full shrink-0 overflow-hidden rounded-[16px] sm:mt-0 sm:h-24 sm:w-32">
        <div
          aria-hidden="true"
          className={`h-full w-full ${TONE_CLASSES[tone]} transition-transform duration-500 ease-out group-hover:scale-105`}
        />
        <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          <span className="ae-orbital-pulse h-12 w-12 rounded-full border-4 border-[var(--ae-halo-ring)] bg-[var(--ae-halo-fill)] backdrop-blur-sm" />
        </div>
      </div>
    </a>
  );
}
