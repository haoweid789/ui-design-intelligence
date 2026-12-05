"use client";

import { useState, type ReactNode } from "react";
import { Check, DownloadSimple as Download } from "@phosphor-icons/react";

export interface ExtensionCardProps {
  name: string;
  author: string;
  description: string;
  installs: string;
  commandsCount: number;
  icon: ReactNode;
  initialInstalled?: boolean;
  onToggleInstall?: (installed: boolean) => void;
}

/**
 * Frosted glass extension marketplace tile using 100% semantic CSS custom properties.
 */
export function ExtensionCard({
  name,
  author,
  description,
  installs,
  commandsCount,
  icon,
  initialInstalled = false,
  onToggleInstall,
}: ExtensionCardProps) {
  const [installed, setInstalled] = useState(initialInstalled);

  function handleToggle() {
    const next = !installed;
    setInstalled(next);
    onToggleInstall?.(next);
  }

  return (
    <div className="flex flex-col justify-between rounded-[12px] border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--card-foreground)] shadow-[var(--bc-specular)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--input)]">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)]">
              {icon}
            </div>
            <div className="min-w-0">
              <h4 className="truncate text-xs font-semibold text-[var(--foreground)]">{name}</h4>
              <div className="truncate font-mono text-[10.5px] text-[var(--muted-foreground)] tabular-nums">
                @{author} · {installs}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleToggle}
            aria-pressed={installed}
            style={
              installed
                ? {
                    backgroundColor: "color-mix(in srgb, var(--chart-3) 14%, transparent)",
                    borderColor: "color-mix(in srgb, var(--chart-3) 40%, transparent)",
                    color: "var(--chart-3)",
                  }
                : undefined
            }
            className={`inline-flex shrink-0 items-center gap-1 rounded-[7px] px-2.5 py-1 font-mono text-[10.5px] font-medium transition-all duration-150 active:scale-[0.97] cursor-pointer ${
              installed
                ? "border"
                : "bg-[var(--foreground)] text-[var(--background)] hover:opacity-90"
            }`}
          >
            {installed ? <Check className="h-3 w-3" /> : <Download className="h-3 w-3" />}
            <span>{installed ? "Installed" : "Install"}</span>
          </button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[var(--muted-foreground)]">{description}</p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-2.5 font-mono text-[10px] text-[var(--muted-foreground)]">
        <span className="tabular-nums">{commandsCount} commands</span>
        <span>Cross-platform</span>
      </div>
    </div>
  );
}
