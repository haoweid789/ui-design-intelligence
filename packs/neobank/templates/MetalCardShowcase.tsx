"use client";

import { useState } from "react";
import {
  CreditCard,
  Eye,
  EyeSlash,
  Globe,
  Lock,
  LockOpen,
  ShieldCheck,
  WifiHigh,
} from "@phosphor-icons/react";

export type MetalFinish = "obsidian" | "slate" | "bronze";

export interface MetalCardShowcaseProps {
  holderName?: string;
  lastFour?: string;
  initialFrozen?: boolean;
  onToggleFreeze?: (frozen: boolean) => void;
}

const FINISH_LABELS: Record<MetalFinish, string> = {
  obsidian: "Obsidian Titanium",
  slate: "Brushed Cobalt",
  bronze: "Warm Bronze",
};

/**
 * Neobank interactive brushed-metal payment card showcase with specular shimmer,
 * instant Freeze Card toggle, contactless & online security switches, and PAN masking.
 */
export function MetalCardShowcase({
  holderName = "ELENA VANCE",
  lastFour = "8419",
  initialFrozen = false,
  onToggleFreeze,
}: MetalCardShowcaseProps) {
  const [finish, setFinish] = useState<MetalFinish>("obsidian");
  const [frozen, setFrozen] = useState(initialFrozen);
  const [revealPan, setRevealPan] = useState(false);
  const [contactless, setContactless] = useState(true);
  const [onlineSpend, setOnlineSpend] = useState(true);

  function toggleFreeze() {
    const next = !frozen;
    setFrozen(next);
    onToggleFreeze?.(next);
  }

  return (
    <section aria-label="Metal card showcase and instant controls" className="nb-panel p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CreditCard className="h-4 w-4 text-[var(--accent)]" weight="bold" aria-hidden="true" />
          <h3 className="text-[15px] font-semibold text-[var(--foreground)]">
            Metal Card Controls
          </h3>
        </div>
        <div className="flex items-center gap-1">
          {(["obsidian", "slate", "bronze"] as MetalFinish[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setFinish(mode)}
              aria-pressed={finish === mode}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                finish === mode
                  ? "bg-[var(--nb-surface-active)] text-[var(--foreground)]"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              {FINISH_LABELS[mode].split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      <div
        className="nb-metal-card mt-4 p-5"
        style={{
          aspectRatio: "1.586 / 1",
          borderColor:
            finish === "bronze"
              ? "var(--nb-bronze-border)"
              : finish === "slate"
                ? "var(--nb-blue-border)"
                : "var(--nb-border-strong)",
          opacity: frozen ? 0.72 : 1,
        }}
      >
        {!frozen && (
          <div
            aria-hidden="true"
            className="nb-metal-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, var(--nb-blue-wash) 50%, transparent 100%)",
            }}
          />
        )}

        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[var(--accent)]" weight="fill" aria-hidden="true" />
              <span className="nb-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--foreground)]">
                Neobank Metal
              </span>
            </div>
            <span
              className={`nb-badge-settle nb-mono inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] ${
                frozen
                  ? "border-[var(--nb-amber-border)] bg-[var(--nb-amber-wash)] text-[var(--warning)]"
                  : "border-[var(--nb-emerald-border)] bg-[var(--nb-emerald-wash)] text-[var(--highlight)]"
              }`}
            >
              {frozen ? "Frozen" : "Active"}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div
              aria-hidden="true"
              className="h-8 w-11 rounded-[var(--radius-xs)] border border-[var(--nb-bronze-border)] bg-[var(--nb-bronze-wash)]"
            />
            <WifiHigh className="h-5 w-5 rotate-90 text-[var(--muted-foreground)]" weight="bold" aria-hidden="true" />
          </div>

          <div>
            <p className="nb-mono text-[15px] font-semibold tracking-[0.16em] text-[var(--foreground)]">
              {revealPan ? `4532 8910 2044 ${lastFour}` : `•••• •••• •••• ${lastFour}`}
            </p>
            <div className="mt-2 flex items-end justify-between text-[11px]">
              <div>
                <p className="nb-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                  Cardholder
                </p>
                <p className="nb-mono mt-0.5 font-semibold tracking-[0.08em] text-[var(--foreground)]">
                  {holderName}
                </p>
              </div>
              <div className="text-right">
                <p className="nb-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                  Finish
                </p>
                <p className="nb-mono mt-0.5 font-medium text-[var(--nb-ink-secondary)]">
                  {FINISH_LABELS[finish]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          role="switch"
          aria-checked={frozen}
          onClick={toggleFreeze}
          className={`flex-1 ${frozen ? "nb-btn-primary" : "nb-btn-outline"} h-10 px-4 text-[13px]`}
        >
          {frozen ? (
            <LockOpen className="h-4 w-4" weight="bold" aria-hidden="true" />
          ) : (
            <Lock className="h-4 w-4" weight="bold" aria-hidden="true" />
          )}
          <span>{frozen ? "Unfreeze card" : "Freeze card"}</span>
        </button>

        <button
          type="button"
          aria-pressed={revealPan}
          onClick={() => setRevealPan((prev) => !prev)}
          className="nb-btn-outline h-10 px-4 text-[13px]"
        >
          {revealPan ? (
            <EyeSlash className="h-4 w-4" weight="bold" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4" weight="bold" aria-hidden="true" />
          )}
          <span>{revealPan ? "Mask" : "Reveal"}</span>
        </button>
      </div>

      <div className="mt-3.5 grid grid-cols-2 gap-2">
        <button
          type="button"
          role="switch"
          aria-checked={contactless}
          onClick={() => setContactless((v) => !v)}
          className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--nb-panel-inset)] px-3 py-2 text-[12px]"
        >
          <span className="inline-flex items-center gap-1.5 text-[var(--nb-ink-secondary)]">
            <WifiHigh className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            Contactless
          </span>
          <span className={`nb-mono text-[11px] font-semibold ${contactless ? "text-[var(--highlight)]" : "text-[var(--muted-foreground)]"}`}>
            {contactless ? "ON" : "OFF"}
          </span>
        </button>

        <button
          type="button"
          role="switch"
          aria-checked={onlineSpend}
          onClick={() => setOnlineSpend((v) => !v)}
          className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--nb-panel-inset)] px-3 py-2 text-[12px]"
        >
          <span className="inline-flex items-center gap-1.5 text-[var(--nb-ink-secondary)]">
            <Globe className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            Online FX
          </span>
          <span className={`nb-mono text-[11px] font-semibold ${onlineSpend ? "text-[var(--highlight)]" : "text-[var(--muted-foreground)]"}`}>
            {onlineSpend ? "ON" : "OFF"}
          </span>
        </button>
      </div>
    </section>
  );
}
