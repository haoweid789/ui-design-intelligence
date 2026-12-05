"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  BookmarkSimple,
  Buildings,
  Check,
  CheckCircle,
  Clock,
  Copy,
  CurrencyDollar,
  MapPin,
  Sparkle,
} from "@phosphor-icons/react";

export interface RoleMatchOpportunity {
  id: string;
  roleTitle: string;
  organization: string;
  location: string;
  workModel: "Remote" | "Hybrid" | "On-site";
  compensation: string;
  matchScore: number;
  postedLabel: string;
  matchedSkills: readonly string[];
  growthSkills: readonly string[];
  highlightNote: string;
}

export interface MatchScoreCardProps {
  role?: RoleMatchOpportunity;
  initialSaved?: boolean;
  initialTracked?: boolean;
  onTrackChange?: (id: string, tracked: boolean) => void;
  onSaveChange?: (id: string, saved: boolean) => void;
}

const DEFAULT_ROLE: RoleMatchOpportunity = {
  id: "role-kestrel-staff-fe",
  roleTitle: "Staff Frontend Systems Engineer",
  organization: "Kestrel Labs",
  location: "Seattle, WA",
  workModel: "Hybrid",
  compensation: "$185k–$215k",
  matchScore: 94,
  postedLabel: "Posted 6h ago",
  matchedSkills: ["TypeScript", "Design Systems", "WCAG 2.2", "React 19"],
  growthSkills: ["WebGPU Profiling"],
  highlightNote: "Strong alignment on component architecture and calm productivity tooling.",
};

/**
 * AI Career Match Score card pairing an animated spring-emerald circular SVG ring
 * (progress-ring-ease), tabular skill overlap chips, safe clipboard sharing,
 * bookmark persistence, and a crisp charcoal pill application tracker.
 */
export function MatchScoreCard({
  role = DEFAULT_ROLE,
  initialSaved = false,
  initialTracked = false,
  onTrackChange,
  onSaveChange,
}: MatchScoreCardProps) {
  const [saved, setSaved] = useState(initialSaved);
  const [tracked, setTracked] = useState(initialTracked);
  const [copied, setCopied] = useState(false);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);

  const clampedScore = Math.max(0, Math.min(100, Math.round(role.matchScore)));
  const radius = 25;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clampedScore / 100);
  const fitTier = clampedScore >= 85 ? "Strong Fit" : clampedScore >= 70 ? "Good Fit" : "Stretch";
  const ringStrokeVar =
    clampedScore >= 80
      ? "var(--highlight)"
      : clampedScore >= 60
        ? "var(--warning)"
        : "var(--muted-foreground)";

  const initials = role.organization
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  async function handleCopyLink() {
    setCopyStatus(null);
    try {
      if (typeof navigator === "undefined" || !navigator.clipboard) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(`https://jobs.example.com/roles/${role.id}`);
      setCopied(true);
      setCopyStatus("Role summary link copied to clipboard.");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopyStatus("Clipboard permission is blocked in this browser window.");
    }
  }

  function handleToggleSave() {
    const next = !saved;
    setSaved(next);
    onSaveChange?.(role.id, next);
  }

  function handleToggleTrack() {
    const next = !tracked;
    setTracked(next);
    onTrackChange?.(role.id, next);
  }

  return (
    <article
      aria-label={`${role.roleTitle} at ${role.organization}, ${clampedScore}% match`}
      className="cr-card flex flex-col gap-4 p-4 sm:p-5"
    >
      {/* Top Row: Organization, Role & Spring-Emerald Progress Ring */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius)] border border-[var(--border)] bg-[var(--secondary)] font-mono text-xs font-bold text-[var(--foreground)]"
            aria-hidden="true"
          >
            {initials}
          </div>

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
              <Buildings className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="font-semibold text-[var(--foreground)]">{role.organization}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] cr-tabular">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {role.postedLabel}
              </span>
            </div>
            <h3 className="text-base font-bold leading-snug tracking-tight text-[var(--foreground)]">
              {role.roleTitle}
            </h3>
          </div>
        </div>

        {/* Circular SVG Match Score Ring */}
        <div className="cr-ring-ease relative flex h-16 w-16 shrink-0 items-center justify-center">
          <svg
            viewBox="0 0 64 64"
            role="img"
            aria-label={`${clampedScore}% career match score (${fitTier})`}
            className="h-16 w-16 -rotate-90"
          >
            <circle
              cx="32"
              cy="32"
              r={radius}
              fill="none"
              stroke="var(--border)"
              strokeWidth="5"
            />
            <circle
              cx="32"
              cy="32"
              r={radius}
              fill="none"
              stroke={ringStrokeVar}
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className="cr-ring-stroke"
            />
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-sm font-bold leading-none cr-tabular text-[var(--cr-highlight-ink)]">
              {clampedScore}%
            </span>
            <span className="mt-0.5 font-mono text-[9px] font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">
              Fit
            </span>
          </div>
        </div>
      </div>

      {/* Compensation & Work-Model Row */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)]">
        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--background)] px-2.5 py-0.5 font-mono text-[11px] font-semibold cr-tabular text-[var(--foreground)]">
          <CurrencyDollar className="h-3 w-3 text-[var(--cr-highlight-ink)]" aria-hidden="true" />
          {role.compensation}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--background)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--foreground)]">
          <MapPin className="h-3 w-3 text-[var(--muted-foreground)]" aria-hidden="true" />
          {role.location} · {role.workModel}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--cr-highlight-border)] bg-[var(--cr-highlight-wash)] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--cr-highlight-ink)]">
          <Sparkle className="h-3 w-3" weight="fill" aria-hidden="true" />
          {fitTier}
        </span>
      </div>

      {/* Editorial Evidence Note */}
      <p className="text-xs leading-relaxed text-[var(--cr-ink-secondary)]">
        <mark className="cr-mark">Match signal:</mark> {role.highlightNote}
      </p>

      {/* Matched vs. Growth Skill Chips */}
      <div className="flex flex-wrap items-center gap-1.5">
        {role.matchedSkills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--cr-highlight-border)] bg-[var(--cr-highlight-wash)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--cr-highlight-ink)]"
          >
            <CheckCircle className="h-3 w-3" weight="fill" aria-hidden="true" />
            {skill}
          </span>
        ))}
        {role.growthSkills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--secondary)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--muted-foreground)]"
          >
            Growth: {skill}
          </span>
        ))}
      </div>

      {copyStatus && (
        <p role="status" aria-live="polite" className="font-mono text-[11px] text-[var(--muted-foreground)]">
          {copyStatus}
        </p>
      )}

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-pressed={saved}
            aria-label={saved ? `Remove ${role.roleTitle} from saved roles` : `Save ${role.roleTitle}`}
            onClick={handleToggleSave}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              saved
                ? "border-[var(--cr-accent-border)] bg-[var(--cr-accent-wash)] text-[var(--cr-accent-ink)]"
                : "border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--secondary)]"
            }`}
          >
            <BookmarkSimple
              className="h-3.5 w-3.5"
              weight={saved ? "fill" : "regular"}
              aria-hidden="true"
            />
            <span>{saved ? "Saved" : "Save"}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            aria-label={`Copy role link for ${role.roleTitle}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--secondary)]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[var(--cr-highlight-ink)]" weight="bold" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-[var(--muted-foreground)]" aria-hidden="true" />
            )}
            <span>{copied ? "Copied" : "Copy Link"}</span>
          </button>
        </div>

        <button
          type="button"
          aria-pressed={tracked}
          onClick={handleToggleTrack}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            tracked
              ? "border border-[var(--cr-highlight-border)] bg-[var(--cr-highlight-wash)] text-[var(--cr-highlight-ink)]"
              : "cr-btn-pill"
          }`}
        >
          {tracked ? (
            <>
              <Check className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
              <span>In Pipeline</span>
            </>
          ) : (
            <>
              <span>Track Application</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </article>
  );
}
