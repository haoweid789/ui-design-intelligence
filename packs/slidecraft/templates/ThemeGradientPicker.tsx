"use client";

import { Check, Palette } from "@phosphor-icons/react";

export type SlideThemeId = "twilight" | "dawn" | "nebula" | "ice";

export interface SlideThemeOption {
  id: SlideThemeId;
  name: string;
  caption: string;
  gradientVar: string;
}

export const SLIDE_THEME_OPTIONS: readonly SlideThemeOption[] = [
  {
    id: "twilight",
    name: "Twilight",
    caption: "Starry navy & luminous sky",
    gradientVar: "var(--sc-deck-gradient-twilight)",
  },
  {
    id: "dawn",
    name: "Dawn",
    caption: "Deep slate & horizon blue",
    gradientVar: "var(--sc-deck-gradient-dawn)",
  },
  {
    id: "nebula",
    name: "Nebula",
    caption: "Indigo dusk & soft lavender",
    gradientVar: "var(--sc-deck-gradient-nebula)",
  },
  {
    id: "ice",
    name: "Ice",
    caption: "Crisp arctic sky & teal slate",
    gradientVar: "var(--sc-deck-gradient-ice)",
  },
] as const;

export interface ThemeGradientPickerProps {
  value: SlideThemeId;
  onChange: (themeId: SlideThemeId) => void;
  label?: string;
}

/**
 * Interactive 4-theme sky/twilight deck backdrop picker strictly driven
 * by Slidecraft semantic CSS gradient variables.
 */
export function ThemeGradientPicker({
  value,
  onChange,
  label = "Deck Atmosphere",
}: ThemeGradientPickerProps) {
  return (
    <div className="space-y-2.5" role="group" aria-label={label}>
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
        <Palette size={14} aria-hidden="true" />
        <span>{label}</span>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {SLIDE_THEME_OPTIONS.map((option) => {
          const isSelected = option.id === value;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onChange(option.id)}
              className={`flex items-center gap-2.5 rounded-[var(--radius-sm)] border p-2.5 text-left transition-all cursor-pointer ${
                isSelected
                  ? "border-[var(--primary)] bg-[var(--sc-surface-active)]"
                  : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--sc-border-strong)]"
              }`}
            >
              <span
                style={{ background: option.gradientVar }}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border)]"
              >
                {isSelected && (
                  <Check size={13} weight="bold" className="text-[var(--primary)]" aria-hidden="true" />
                )}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-xs font-semibold text-[var(--foreground)]">
                  {option.name}
                </span>
                <span className="block truncate text-[10px] text-[var(--muted-foreground)]">
                  {option.caption}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
