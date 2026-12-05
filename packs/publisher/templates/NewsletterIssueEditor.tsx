"use client";

import { useState } from "react";
import {
  CheckCircle,
  EnvelopeSimple,
  Globe,
  Lock,
  LockOpen,
  PaperPlaneTilt,
  Warning,
} from "@phosphor-icons/react";

export type IssueAccessLevel = "free" | "paid";
export type IssueDeliveryChannel = "both" | "email" | "web";

export interface IssueDraftPayload {
  subject: string;
  excerpt: string;
  access: IssueAccessLevel;
  channel: IssueDeliveryChannel;
  paywallCutoffPct: number;
}

export interface NewsletterIssueEditorProps {
  publicationName?: string;
  paidSubscribers?: number;
  freeSubscribers?: number;
  monthlyPriceUsd?: number;
  initialAccess?: IssueAccessLevel;
  onPublish?: (payload: IssueDraftPayload) => void;
  onSaveDraft?: (payload: IssueDraftPayload) => void;
}

/**
 * Interactive independent-press issue composer with Free/Paid paywall toggle,
 * delivery channel switcher, real-time open-rate & MRR estimate, and reader preview.
 */
export function NewsletterIssueEditor({
  publicationName = "Northstar Review",
  paidSubscribers = 3500,
  freeSubscribers = 14800,
  monthlyPriceUsd = 10,
  initialAccess = "paid",
  onPublish,
  onSaveDraft,
}: NewsletterIssueEditorProps) {
  const [subject, setSubject] = useState(
    "Why small reader-funded desks outlast ad-driven networks"
  );
  const [excerpt, setExcerpt] = useState(
    "A quarterly breakdown of retention curves, annual billing lift, and editorial focus across independent publications."
  );
  const [access, setAccess] = useState<IssueAccessLevel>(initialAccess);
  const [channel, setChannel] = useState<IssueDeliveryChannel>("both");
  const [paywallCutoffPct, setPaywallCutoffPct] = useState(35);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const audienceCount =
    access === "paid" ? paidSubscribers : paidSubscribers + freeSubscribers;
  const openRatePct =
    access === "paid"
      ? channel === "web"
        ? 44.2
        : 64.8
      : channel === "web"
        ? 31.5
        : 48.6;
  const projectedConversions =
    access === "paid"
      ? Math.round(freeSubscribers * 0.0085 * (paywallCutoffPct / 35))
      : Math.round(freeSubscribers * 0.0032);
  const projectedMrrImpact = projectedConversions * monthlyPriceUsd;

  function validateAndEmit(kind: "publish" | "draft") {
    const cleanSubject = subject.trim();
    const cleanExcerpt = excerpt.trim();
    if (!cleanSubject || !cleanExcerpt) {
      setErrorText("Both a headline and preview excerpt are required before saving.");
      setStatusNotice(null);
      return;
    }
    setErrorText(null);
    const payload: IssueDraftPayload = {
      subject: cleanSubject,
      excerpt: cleanExcerpt,
      access,
      channel,
      paywallCutoffPct,
    };
    if (kind === "publish") {
      onPublish?.(payload);
      setStatusNotice(
        `Queued "${cleanSubject}" for ${audienceCount.toLocaleString("en-US")} recipients.`
      );
    } else {
      onSaveDraft?.(payload);
      setStatusNotice(`Saved draft "${cleanSubject}" in studio workspace.`);
    }
  }

  return (
    <section
      aria-label="Newsletter issue composer"
      className="grid gap-6 lg:grid-cols-12"
    >
      <div className="lg:col-span-7 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
              Issue Composer · {publicationName}
            </p>
            <h2 className="mt-1 text-lg font-bold tracking-tight text-[var(--foreground)]">
              Draft &amp; gate your next dispatch
            </h2>
          </div>

          <div
            role="group"
            aria-label="Issue access gate"
            className="inline-flex rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-1"
          >
            <button
              type="button"
              onClick={() => setAccess("free")}
              aria-pressed={access === "free"}
              className={`inline-flex items-center gap-1.5 rounded-[var(--radius-xs)] px-3 py-1 text-xs font-semibold transition-colors ${
                access === "free"
                  ? "bg-[var(--card)] text-[var(--foreground)] shadow-sm"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              <LockOpen size={13} weight="bold" aria-hidden="true" />
              Free Public
            </button>
            <button
              type="button"
              onClick={() => setAccess("paid")}
              aria-pressed={access === "paid"}
              className={`inline-flex items-center gap-1.5 rounded-[var(--radius-xs)] px-3 py-1 text-xs font-semibold transition-colors ${
                access === "paid"
                  ? "bg-[var(--card)] text-[var(--foreground)] shadow-sm"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              <Lock size={13} weight="bold" aria-hidden="true" />
              Paid Members
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="pb-editor-subject"
              className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]"
            >
              Subject / Headline
            </label>
            <input
              id="pb-editor-subject"
              type="text"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              className="mt-1.5 w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--background)] px-3.5 py-2.5 text-sm font-semibold text-[var(--foreground)]"
              placeholder="Write a concise, authoritative issue headline..."
            />
          </div>

          <div>
            <label
              htmlFor="pb-editor-excerpt"
              className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]"
            >
              Email Preview Excerpt
            </label>
            <textarea
              id="pb-editor-excerpt"
              rows={3}
              value={excerpt}
              onChange={(event) => setExcerpt(event.target.value)}
              className="mt-1.5 w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--background)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--foreground)]"
              placeholder="Summarize what readers gain in two crisp sentences..."
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">
                Delivery Channel
              </span>
              <div className="mt-1.5 flex gap-1.5">
                {(
                  [
                    { id: "both", label: "Web + Email" },
                    { id: "email", label: "Email" },
                    { id: "web", label: "Web" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChannel(opt.id)}
                    aria-pressed={channel === opt.id}
                    className={`flex-1 rounded-[var(--radius)] border px-2.5 py-2 text-xs font-semibold transition-colors ${
                      channel === opt.id
                        ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold">
                <label
                  htmlFor="pb-paywall-cutoff"
                  className="uppercase tracking-wide text-[var(--muted-foreground)]"
                >
                  Free Preview Cutoff
                </label>
                <span className="pb-mono text-[var(--foreground)]">
                  {access === "paid" ? `${paywallCutoffPct}%` : "100% open"}
                </span>
              </div>
              <input
                id="pb-paywall-cutoff"
                type="range"
                min={15}
                max={60}
                step={5}
                disabled={access !== "paid"}
                value={paywallCutoffPct}
                onChange={(event) => setPaywallCutoffPct(Number(event.target.value))}
                className="mt-3 w-full accent-[var(--pb-growth)] disabled:opacity-45"
              />
            </div>
          </div>

          {errorText && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-[var(--radius)] border border-[var(--pb-crimson-border)] bg-[var(--pb-crimson-wash)] px-3 py-2 text-xs font-medium text-[var(--destructive)]"
            >
              <Warning size={15} weight="bold" aria-hidden="true" />
              <span>{errorText}</span>
            </div>
          )}

          {statusNotice && (
            <div
              role="status"
              aria-live="polite"
              className="flex items-center gap-2 rounded-[var(--radius)] border border-[var(--pb-growth-border)] bg-[var(--pb-growth-wash)] px-3 py-2 text-xs font-semibold text-[var(--pb-growth-wash-ink)]"
            >
              <CheckCircle size={15} weight="fill" aria-hidden="true" />
              <span>{statusNotice}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => validateAndEmit("draft")}
              className="pb-btn-outline h-9 px-4 text-xs"
            >
              Save draft
            </button>
            <button
              type="button"
              onClick={() => validateAndEmit("publish")}
              className="pb-btn-primary h-9 px-4 text-xs"
            >
              <PaperPlaneTilt size={14} weight="bold" aria-hidden="true" />
              Publish issue
            </button>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--muted-foreground)]">
            <span className="inline-flex items-center gap-1.5">
              {channel === "web" ? (
                <Globe size={14} weight="bold" aria-hidden="true" />
              ) : (
                <EnvelopeSimple size={14} weight="bold" aria-hidden="true" />
              )}
              Live Reader Preview
            </span>
            <span className="pb-mono uppercase">
              {access === "paid" ? "Paid Paywall" : "Public Edition"}
            </span>
          </div>

          <div className="mt-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-4">
            <h3 className="text-base font-bold leading-snug tracking-tight text-[var(--foreground)]">
              {subject.trim() || "Untitled independent issue"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--pb-ink-secondary)]">
              {excerpt.trim() || "Add an excerpt to preview how your dispatch renders in subscriber inboxes."}
            </p>
            {access === "paid" && (
              <div className="mt-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3 text-center">
                <p className="text-xs font-semibold text-[var(--foreground)]">
                  Preview ends at {paywallCutoffPct}% · Subscribers unlock full analysis
                </p>
                <span className="mt-1 inline-block text-[11px] text-[var(--muted-foreground)]">
                  ${monthlyPriceUsd}/mo or ${(monthlyPriceUsd * 10).toLocaleString("en-US")}/yr · 0% platform cut
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--card)] p-3.5">
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">
              Audience
            </span>
            <span className="pb-mono mt-1 block text-lg font-bold text-[var(--foreground)]">
              {audienceCount.toLocaleString("en-US")}
            </span>
          </div>
          <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--card)] p-3.5">
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">
              Est. Open
            </span>
            <span className="pb-mono mt-1 block text-lg font-bold text-[var(--pb-growth)]">
              {openRatePct.toFixed(1)}%
            </span>
          </div>
          <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--card)] p-3.5">
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">
              MRR Lift
            </span>
            <span className="pb-mono mt-1 block text-lg font-bold text-[var(--pb-growth)]">
              +${projectedMrrImpact.toLocaleString("en-US")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
