"use client";

import { useId, useState, type KeyboardEvent } from "react";
import {
  CaretRight,
  Check,
  ClockCounterClockwise,
  Code,
  Copy,
  Desktop,
  FolderOpen,
  Plus,
  PuzzlePiece,
  TerminalWindow,
} from "@phosphor-icons/react";

export type SurfaceKey = "app" | "cli" | "ide" | "sdk";

interface SurfaceItem {
  id: SurfaceKey;
  title: string;
  subtitle: string;
  badge: string;
  icon: typeof Desktop;
}

const SURFACES: SurfaceItem[] = [
  { id: "app", title: "Aether App", subtitle: "Desktop application", badge: "v2.5+", icon: Desktop },
  { id: "cli", title: "Aether CLI", subtitle: "Terminal client", badge: "ae · v1.2+", icon: TerminalWindow },
  { id: "ide", title: "For IDEs", subtitle: "Editor extensions", badge: "6 IDEs", icon: PuzzlePiece },
  { id: "sdk", title: "Aether SDK", subtitle: "Programmatic runtime", badge: "TypeScript", icon: Code },
];

const SUPPORTED_EDITORS = ["Workspace IDE", "Desktop Editor", "Terminal Editor", "Cloud Sandbox"];

export function AgentSurfaceSwitcher() {
  const id = useId();
  const [active, setActive] = useState<SurfaceKey>("app");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % SURFACES.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + SURFACES.length) % SURFACES.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = SURFACES.length - 1;
    else return;
    event.preventDefault();
    const target = SURFACES[next];
    if (!target) return;
    setActive(target.id);
    document.getElementById(`${id}-tab-${target.id}`)?.focus();
  }

  const sdkSnippet = `import { createAgent } from "@aether/sdk";

const runner = createAgent({ model: "apex-4-neon", sandbox: "strict" });
const result = await runner.run("Validate coupon expiration in checkout-service");
console.log(result.summary, result.verifiedTests);`;

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard is unavailable");
      await navigator.clipboard.writeText(sdkSnippet);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
    window.setTimeout(() => setCopyStatus("idle"), 2500);
  };

  return (
    <section aria-label="Agent product surfaces" className="space-y-5">
      <div
        role="tablist"
        aria-label="Choose product surface"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {SURFACES.map((surface, index) => {
          const Icon = surface.icon;
          const isSelected = active === surface.id;
          return (
            <button
              key={surface.id}
              type="button"
              role="tab"
              id={`${id}-tab-${surface.id}`}
              aria-controls={`${id}-panel`}
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onKeyDown={(event) => handleTabKey(event, index)}
              onClick={() => setActive(surface.id)}
              className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[16px] border p-4 text-left transition-all ${
                isSelected
                  ? "border-[var(--foreground)] bg-[var(--background)] shadow-[var(--ae-shadow-float)]"
                  : "border-[var(--border)] bg-[var(--card)] hover:border-[var(--foreground)]/30"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                    isSelected
                      ? "bg-[var(--foreground)] text-[var(--background)]"
                      : "bg-[var(--secondary)] text-[var(--foreground)]"
                  }`}
                >
                  <Icon className="h-4 w-4" weight="regular" aria-hidden="true" />
                </span>
                <span className="ae-mono rounded-full border border-[var(--border)] bg-[var(--secondary)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--muted-foreground)]">
                  {surface.badge}
                </span>
              </div>

              <div className="mt-4">
                <div className="text-[15px] font-medium text-[var(--foreground)]">
                  {surface.title}
                </div>
                <div className="mt-0.5 text-[13px] text-[var(--muted-foreground)]">
                  {surface.subtitle}
                </div>
              </div>

              {isSelected && (
                <span
                  aria-hidden="true"
                  className="ae-surface-bar absolute inset-x-0 bottom-0 h-[3px] bg-[var(--accent)]"
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        key={active}
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active}`}
        className="ae-chip-in overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--background)] shadow-[var(--ae-shadow-card)]"
      >
        {active === "app" && (
          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr]">
            <aside className="border-b border-[var(--border)] bg-[var(--card)] p-4 md:border-b-0 md:border-r">
              <div className="flex w-full items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[13px] font-medium text-[var(--foreground)]">
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Sample conversation
              </div>
              <div className="mt-4 space-y-2 text-[12.5px] text-[var(--muted-foreground)]">
                <div className="flex items-center gap-2 px-2 py-1">
                  <ClockCounterClockwise className="h-3.5 w-3.5" aria-hidden="true" />
                  Conversation History
                </div>
                <div className="px-2 pt-2 text-[11px] font-medium uppercase tracking-wider opacity-70">
                  Projects
                </div>
                <div className="flex items-center gap-2 px-2 py-1 text-[var(--foreground)]">
                  <FolderOpen className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  checkout-service
                </div>
                <div className="rounded-xl bg-[var(--secondary)] px-3 py-2 text-[12.5px] font-medium text-[var(--foreground)]">
                  Discount Code Validation
                </div>
              </div>
            </aside>
            <div className="p-5 sm:p-6">
              <div className="text-[12px] text-[var(--muted-foreground)]">
                checkout-service / <span className="text-[var(--foreground)]">Discount Code Validation</span>
              </div>
              <div className="mt-4 rounded-[16px] border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-[13.5px] text-[var(--foreground)]">
                Add promo code validation and expired coupon checks to the checkout endpoint.
              </div>
              <div className="ae-mono mt-4 flex items-center gap-1.5 text-[12px] text-[var(--muted-foreground)]">
                <span>Worked for 11s</span>
                <CaretRight className="h-3 w-3" aria-hidden="true" />
              </div>
              <div className="mt-3 space-y-2.5 text-[13.5px] leading-relaxed text-[var(--foreground)]">
                <p>
                  Updated{" "}
                  <code className="ae-mono rounded-md bg-[var(--secondary)] px-1.5 py-0.5 text-[12px] text-[var(--accent)]">
                    checkout-service
                  </code>{" "}
                  to verify coupon expiration windows before issuing a payment intent:
                </p>
                <ul className="list-disc space-y-1.5 pl-5 text-[var(--muted-foreground)]">
                  <li>
                    <strong className="font-medium text-[var(--foreground)]">PromoValidator</strong>: Enforce UTC expiry timestamps and minimum cart subtotal.
                  </li>
                  <li>
                    <strong className="font-medium text-[var(--foreground)]">CheckoutController</strong>: Return structured <code className="ae-mono text-[12px]">400 Bad Request</code> diagnostics.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {active === "cli" && (
          <div className="bg-[var(--ae-terminal-bg)] p-5 text-[var(--ae-terminal-fg)] sm:p-6">
            <div className="flex items-center justify-between border-b border-[var(--ae-terminal-border)] pb-3">
              <span className="ae-mono text-[12px] text-[var(--ae-terminal-muted)]">aether-cli · session 402</span>
              <span className="ae-mono rounded-full bg-[var(--ae-terminal-success-bg)] px-2.5 py-0.5 text-[11px] text-[var(--ae-terminal-success)]">
                exit 0 · 8.4s
              </span>
            </div>
            <pre className="ae-mono mt-4 overflow-x-auto text-[12.5px] leading-6 text-[var(--ae-terminal-code)]">
{`$ ae run "audit coupon validation and run checkout unit tests"
[plan]   Inspecting src/validators/promo.ts (248 lines)
[edit]   Patched PromoValidator.verifyExpiry() + CheckoutController.ts
[verify] 18/18 tests passed (checkout-service) in 1.12s`}
            </pre>
          </div>
        )}

        {active === "ide" && (
          <div className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[14px] font-medium text-[var(--foreground)]">
                Multi-Editor Inline Agent Panel
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SUPPORTED_EDITORS.map((ide) => (
                  <span
                    key={ide}
                    className="rounded-full border border-[var(--border)] bg-[var(--secondary)] px-2.5 py-0.5 text-[11.5px] text-[var(--muted-foreground)]"
                  >
                    {ide}
                  </span>
                ))}
              </div>
            </div>
            <div className="ae-mono mt-4 rounded-[16px] border border-[var(--border)] bg-[var(--card)] p-4 text-[12.5px]">
              <div className="text-[var(--highlight)]">
                + if (coupon.expiresAt &lt; Date.now()) return reject(&quot;COUPON_EXPIRED&quot;);
              </div>
              <div className="mt-1 text-[var(--muted-foreground)]">
                {"  "}return applyDiscount(cart, coupon.basisPoints);
              </div>
            </div>
          </div>
        )}

        {active === "sdk" && (
          <div className="bg-[var(--ae-terminal-bg)] p-5 text-[var(--ae-terminal-fg)] sm:p-6">
            <div className="flex items-center justify-between border-b border-[var(--ae-terminal-border)] pb-3">
              <span className="ae-mono text-[12px] text-[var(--ae-terminal-muted)]">orchestrator.ts</span>
              <button
                type="button"
                onClick={handleCopy}
                aria-live="polite"
                className="ae-pill inline-flex cursor-pointer items-center gap-1.5 border border-[var(--ae-terminal-border)] bg-[var(--ae-terminal-surface)] px-3 py-1 text-[11.5px] text-[var(--ae-terminal-fg)] hover:bg-[var(--ae-terminal-surface-hover)]"
              >
                {copyStatus === "copied" ? (
                  <Check className="h-3.5 w-3.5 text-[var(--ae-terminal-success)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {copyStatus === "copied" ? "Copied" : copyStatus === "error" ? "Copy failed" : "Copy snippet"}
              </button>
            </div>
            <pre className="ae-mono mt-4 overflow-x-auto text-[12.5px] leading-6 text-[var(--ae-terminal-code)]">
              {sdkSnippet}
            </pre>
          </div>
        )}
      </div>
    </section>
  );
}
