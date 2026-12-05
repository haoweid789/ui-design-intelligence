"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  Check,
  Copy,
  CreditCard,
  LockSimple,
  Minus,
  Plus,
  ShieldCheck,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface VirtualCardWidgetProps {
  cardName?: string;
  holderName?: string;
  department?: string;
  last4?: string;
  expiry?: string;
  spentDollars?: number;
  initialLimitDollars?: number;
  initialFrozen?: boolean;
  onFreezeChange?: (frozen: boolean) => void;
  onLimitChange?: (limitDollars: number) => void;
}

function formatWholeUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Interactive Tally metallic virtual corporate card with reduced-motion-safe 3D micro-tilt,
 * offscreen-paused specular sheen, policy utilization bar fill, monthly limit steppers,
 * copyable suffix, and instant freeze/resume control.
 */
export function VirtualCardWidget({
  cardName = "Kestrel Cloud Infra",
  holderName = "Elena Vance",
  department = "Infrastructure",
  last4 = "4821",
  expiry = "08/29",
  spentDollars = 18450,
  initialLimitDollars = 25000,
  initialFrozen = false,
  onFreezeChange,
  onLimitChange,
}: VirtualCardWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offscreen, setOffscreen] = useState(false);
  const [frozen, setFrozen] = useState(initialFrozen);
  const [limitDollars, setLimitDollars] = useState(initialLimitDollars);
  const [copied, setCopied] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setOffscreen(!entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const utilizationPct = Math.min(
    100,
    Math.round((spentDollars / Math.max(1, limitDollars)) * 100),
  );

  const barColorClass = frozen
    ? "bg-[var(--muted-foreground)]"
    : utilizationPct >= 95
      ? "bg-[var(--destructive)]"
      : utilizationPct >= 80
        ? "bg-[var(--warning)]"
        : "bg-[var(--primary)]";

  function handlePointerMove(e: MouseEvent<HTMLDivElement>) {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 6).toFixed(2)),
      ry: Number((px * 6).toFixed(2)),
    });
  }

  function resetTilt() {
    setTilt({ rx: 0, ry: 0 });
  }

  function toggleFreeze() {
    const next = !frozen;
    setFrozen(next);
    setAnnouncement(
      next
        ? `Card ending in ${last4} frozen. New authorizations will decline.`
        : `Card ending in ${last4} resumed and active.`,
    );
    onFreezeChange?.(next);
  }

  function adjustLimit(delta: number) {
    const next = Math.max(5000, Math.min(100000, limitDollars + delta));
    setLimitDollars(next);
    setAnnouncement(`Monthly cap updated to ${formatWholeUsd(next)}.`);
    onLimitChange?.(next);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard?.writeText(`•••• ${last4}`);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
    setCopied(true);
    setAnnouncement(`Copied card reference ending in ${last4}.`);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      ref={containerRef}
      data-offscreen={offscreen ? "true" : "false"}
      className="tl-stone-card p-4 sm:p-5 space-y-4"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-medium text-[var(--foreground)] truncate">{cardName}</h3>
          <p className="text-xs text-[var(--muted-foreground)] truncate">
            {holderName} · {department}
          </p>
        </div>
        <StatusBadge
          label={frozen ? "Frozen" : "Active"}
          tone={frozen ? "frozen" : "policy"}
        />
      </div>

      {/* Brushed Metallic Corporate Card Chassis */}
      <div
        onMouseMove={handlePointerMove}
        onMouseLeave={resetTilt}
        style={{
          background: "var(--tl-card-metallic)",
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform var(--duration-base) var(--ease-tilt)",
        }}
        className={`tl-card-sheen relative flex aspect-[1.586/1] w-full flex-col justify-between rounded-[var(--radius-card)] border border-[var(--tl-card-edge)] p-5 text-[var(--tl-on-charcoal)] shadow-[var(--tl-shadow-virtual)] ${
          frozen ? "opacity-75" : ""
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--tl-on-charcoal-muted)]">
            <CreditCard className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
            <span>Tally Virtual</span>
          </span>
          <span className="inline-flex h-2 w-8 rounded-full bg-[var(--primary)]" aria-hidden="true" />
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-base tracking-[0.14em] tabular-nums">
              •••• •••• •••• {last4}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Copy card ending in ${last4}`}
              className="rounded-[var(--radius-btn)] border border-[var(--tl-card-edge)] px-2 py-1 font-mono text-[10px] text-[var(--tl-on-charcoal)] hover:opacity-85 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
            >
              <span className="inline-flex items-center gap-1">
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[var(--primary)]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </span>
            </button>
          </div>
          <div className="flex items-center justify-between font-mono text-[10.5px] text-[var(--tl-on-charcoal-muted)] tabular-nums">
            <span>{holderName.toUpperCase()}</span>
            <span>EXP {expiry}</span>
          </div>
        </div>
      </div>

      {/* Policy Utilization Gauge */}
      <div className="space-y-2">
        <div className="flex items-baseline justify-between gap-2 text-xs">
          <span className="text-[var(--muted-foreground)]">Monthly spend cap</span>
          <span className="font-mono tabular-nums text-[var(--foreground)]">
            {formatWholeUsd(spentDollars)}{" "}
            <span className="text-[var(--muted-foreground)]">
              / {formatWholeUsd(limitDollars)} ({utilizationPct}%)
            </span>
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="Monthly card spend utilization"
          aria-valuenow={utilizationPct}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2 w-full overflow-hidden rounded-full border border-[var(--border)] bg-[var(--card)]"
        >
          <div
            style={{ width: `${utilizationPct}%` }}
            className={`tl-policy-bar h-full rounded-full transition-all ${barColorClass}`}
          />
        </div>
      </div>

      {/* Controls: Limit Steppers & Freeze/Resume */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="inline-flex items-center gap-1 rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--card)] p-0.5">
          <button
            type="button"
            onClick={() => adjustLimit(-2500)}
            disabled={limitDollars <= 5000}
            aria-label="Decrease monthly limit by $2,500"
            className="rounded-[var(--radius-btn)] p-1.5 text-[var(--foreground)] hover:bg-[var(--surface)] disabled:opacity-40 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="px-2 font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
            Cap {formatWholeUsd(limitDollars)}
          </span>
          <button
            type="button"
            onClick={() => adjustLimit(2500)}
            disabled={limitDollars >= 100000}
            aria-label="Increase monthly limit by $2,500"
            className="rounded-[var(--radius-btn)] p-1.5 text-[var(--foreground)] hover:bg-[var(--surface)] disabled:opacity-40 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={toggleFreeze}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
            frozen ? "tl-btn-primary" : "tl-btn-charcoal"
          }`}
        >
          {frozen ? (
            <>
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume card</span>
            </>
          ) : (
            <>
              <LockSimple className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Freeze card</span>
            </>
          )}
        </button>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}
