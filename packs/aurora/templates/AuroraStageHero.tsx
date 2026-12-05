"use client";

export interface AuroraStageHeroProps {
  modelName?: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
  rangeLabel: string;
  sprintLabel: string;
  chargeLabel: string;
  showAuroraGlow?: boolean;
  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
}

/**
 * Locked 16:9 Aurora studio EV hero stage embedding verified local .webp media
 * with radical-subtraction 0px solid + ghost CTA pair and zero layout shift.
 */
export function AuroraStageHero({
  modelName = "AURORA GT-E",
  subtitle = "800-volt sculpted aerodynamics engineered for silent long-distance velocity.",
  imageSrc = "/images/hero-ev.webp",
  imageAlt = "Aurora GT-E matte obsidian electric fastback under overhead cyan and amber studio aurora lighting",
  rangeLabel,
  sprintLabel,
  chargeLabel,
  showAuroraGlow = true,
  onPrimaryAction,
  onSecondaryAction,
}: AuroraStageHeroProps) {
  return (
    <section className="au-stage-fade relative overflow-hidden border border-[var(--border)] bg-[var(--app-bg)]">
      {showAuroraGlow && (
        <div
          aria-hidden="true"
          className="au-ribbon-drift pointer-events-none absolute inset-x-0 top-0 z-10 h-1 bg-[var(--highlight)]"
        />
      )}

      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <img
          src={imageSrc}
          alt={imageAlt}
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[var(--backdrop)] opacity-45"
        />

        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end gap-5 p-6 sm:p-10">
          <div className="max-w-[540px]">
            <h1 className="au-display text-[32px] tracking-[0.04em] text-[var(--au-code-foreground)] sm:text-[48px]">
              {modelName}
            </h1>
            <p className="mt-2 text-[14px] text-[var(--au-code-foreground)] opacity-90">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[var(--au-code-border)] pt-4">
            <div className="au-mono flex flex-wrap gap-6 text-[var(--au-code-foreground)]">
              <div>
                <div className="text-[10px] uppercase tracking-[0.1em] opacity-75">WLTP Range</div>
                <div className="text-[20px] font-semibold">{rangeLabel}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.1em] opacity-75">0–100 Sprint</div>
                <div className="text-[20px] font-semibold">{sprintLabel}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.1em] opacity-75">800V Charge</div>
                <div className="text-[20px] font-semibold">{chargeLabel}</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {onPrimaryAction && (
                <button
                  type="button"
                  onClick={onPrimaryAction}
                  className="au-btn-solid inline-flex h-11 items-center px-6 text-[12px] font-bold uppercase tracking-[0.1em]"
                >
                  Configure GT-E
                </button>
              )}
              {onSecondaryAction && (
                <button
                  type="button"
                  onClick={onSecondaryAction}
                  className="au-btn-ghost inline-flex h-11 items-center px-6 text-[12px] font-bold uppercase tracking-[0.1em]"
                >
                  Hub Network
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
