"use client";

import { useState } from "react";
import { Check, Sparkle } from "@phosphor-icons/react";
import { HotkeyChord } from "./HotkeyChord";

export interface ProPricingGlassProps {
  onSelectPlan?: (plan: "free" | "pro", withAi: boolean) => void;
}

/**
 * Beacon Free vs Pro frosted glass pricing cards with specular top rim
 * and interactive AI add-on toggle, built exclusively on semantic CSS variables.
 */
export function ProPricingGlass({ onSelectPlan }: ProPricingGlassProps) {
  const [withAi, setWithAi] = useState(true);

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <div className="flex flex-col justify-between rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-6 text-[var(--card-foreground)] shadow-[var(--bc-specular)]">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-[var(--foreground)]">Free</h3>
            <HotkeyChord keys={["⌘", "Space"]} />
          </div>
          <div className="mt-2 font-mono text-2xl font-semibold text-[var(--foreground)] tabular-nums">
            $0 <span className="text-xs font-normal text-[var(--muted-foreground)]">/ forever</span>
          </div>
          <ul className="mt-5 space-y-2 text-xs text-[var(--muted-foreground)]">
            {[
              "Core launcher & calculator",
              "Clipboard history",
              "Community extensions",
              "Custom hotkeys",
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-[var(--chart-3)]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={() => onSelectPlan?.("free", false)}
          className="mt-6 w-full rounded-[8px] border border-[var(--border)] bg-[var(--muted)] py-2 text-xs font-medium text-[var(--foreground)] transition-opacity duration-150 hover:opacity-90 active:scale-[0.98] cursor-pointer"
        >
          Download Free
        </button>
      </div>

      <div
        style={{
          borderColor: "color-mix(in srgb, var(--accent) 42%, transparent)",
          boxShadow: "var(--bc-specular), var(--bc-crimson-aura)",
        }}
        className="flex flex-col justify-between rounded-[14px] border bg-[var(--card)] p-6 text-[var(--card-foreground)]"
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-base font-semibold text-[var(--foreground)]">
              <Sparkle className="h-4 w-4 text-[var(--accent)]" weight="fill" />
              <span>Pro</span>
            </span>
            <button
              type="button"
              onClick={() => setWithAi((v) => !v)}
              aria-pressed={withAi}
              style={{
                borderColor: "color-mix(in srgb, var(--accent) 42%, transparent)",
                backgroundColor: "color-mix(in srgb, var(--accent) 14%, transparent)",
              }}
              className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] text-[var(--accent)] transition-opacity duration-150 hover:opacity-90 cursor-pointer"
            >
              {withAi ? "+ Advanced AI ($16)" : "Standard ($8)"}
            </button>
          </div>
          <div className="mt-2 font-mono text-2xl font-semibold text-[var(--foreground)] tabular-nums">
            {withAi ? "$16" : "$8"}{" "}
            <span className="text-xs font-normal text-[var(--muted-foreground)]">/ month</span>
          </div>
          <ul className="mt-5 space-y-2 text-xs text-[var(--muted-foreground)]">
            {[
              "Quick AI & custom commands",
              "Encrypted cloud sync across devices",
              "Unlimited clipboard & glass themes",
              "Window management presets",
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={() => onSelectPlan?.("pro", withAi)}
          className="mt-6 w-full rounded-[8px] bg-[var(--primary)] py-2 text-xs font-semibold text-[var(--primary-foreground)] transition-opacity duration-150 hover:opacity-95 active:scale-[0.98] cursor-pointer"
        >
          Upgrade to Pro
        </button>
      </div>
    </div>
  );
}
