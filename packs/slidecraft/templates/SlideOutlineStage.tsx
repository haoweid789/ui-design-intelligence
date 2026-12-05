"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ChartBar,
  Columns,
  Quotes,
  Rows,
  Sparkle,
} from "@phosphor-icons/react";
import type { SlideThemeId } from "./ThemeGradientPicker";

export type SlideLayoutKind = "hero" | "metrics" | "timeline" | "quote";

export interface SlideDraft {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  layout: SlideLayoutKind;
  speakerNotes: string;
  metricValue?: string;
  metricLabel?: string;
}

export interface SlideOutlineStageProps {
  initialSlides?: SlideDraft[];
  themeId?: SlideThemeId;
  aspectRatio?: "16:9" | "4:3";
  showSpeakerNotes?: boolean;
}

const DEFAULT_SLIDES: SlideDraft[] = [
  {
    id: "s1",
    kicker: "COVER",
    title: "Northstar Q4 Expansion",
    subtitle: "Interactive regional rollout and enterprise platform roadmap across EMEA and APAC.",
    layout: "hero",
    speakerNotes: "Open with customer velocity across Q3 and frame why Q4 focuses on self-serve decks.",
    metricValue: "94.2%",
    metricLabel: "Deck completion",
  },
  {
    id: "s2",
    kicker: "PERFORMANCE",
    title: "Revenue & Retention Momentum",
    subtitle: "Net dollar retention rose 14 points following collaborative outline templates.",
    layout: "metrics",
    speakerNotes: "Highlight tabular ARR lift and steady slide dwell times across executive buyers.",
    metricValue: "$4,820,000",
    metricLabel: "Annualized run rate",
  },
  {
    id: "s3",
    kicker: "ROADMAP",
    title: "Three-Phase Launch Schedule",
    subtitle: "Structured weekly delivery gates from design token sync to enterprise SSO.",
    layout: "timeline",
    speakerNotes: "Walk through October outline studio, November analytics drawer, and December rollout.",
  },
  {
    id: "s4",
    kicker: "CUSTOMER VOICE",
    title: "Briefings shipped in half the time",
    subtitle: "Kestrel Cloud trimmed quarterly board prep from four days to ninety minutes.",
    layout: "quote",
    speakerNotes: "Read the verified Kestrel Cloud operations director testimonial verbatim.",
  },
];

const THEME_GRADIENT_VAR: Record<SlideThemeId, string> = {
  twilight: "var(--sc-deck-gradient-twilight)",
  dawn: "var(--sc-deck-gradient-dawn)",
  nebula: "var(--sc-deck-gradient-nebula)",
  ice: "var(--sc-deck-gradient-ice)",
};

const LAYOUT_OPTIONS: { id: SlideLayoutKind; label: string }[] = [
  { id: "hero", label: "Hero" },
  { id: "metrics", label: "Split Metrics" },
  { id: "timeline", label: "Timeline" },
  { id: "quote", label: "Quote" },
];

/**
 * Interactive Slidecraft outline rail + live editable stage supporting
 * slide selection, keyboard reordering, 4 layout archetypes, and speaker notes.
 */
export function SlideOutlineStage({
  initialSlides = DEFAULT_SLIDES,
  themeId = "twilight",
  aspectRatio = "16:9",
  showSpeakerNotes = true,
}: SlideOutlineStageProps) {
  const [slides, setSlides] = useState<SlideDraft[]>(initialSlides);
  const [activeId, setActiveId] = useState<string>(initialSlides[0]?.id ?? "s1");

  const activeIndex = Math.max(
    0,
    slides.findIndex((slide) => slide.id === activeId),
  );
  const activeSlide = slides[activeIndex] ?? slides[0];

  function updateActiveSlide(patch: Partial<SlideDraft>) {
    if (!activeSlide) return;
    setSlides((prev) =>
      prev.map((slide) => (slide.id === activeSlide.id ? { ...slide, ...patch } : slide)),
    );
  }

  function moveSlide(index: number, delta: -1 | 1) {
    const nextIdx = index + delta;
    if (nextIdx < 0 || nextIdx >= slides.length) return;
    setSlides((prev) => {
      const copy = [...prev];
      const [moved] = copy.splice(index, 1);
      if (moved) copy.splice(nextIdx, 0, moved);
      return copy;
    });
  }

  if (!activeSlide) return null;

  return (
    <div className="grid gap-5 lg:grid-cols-[270px_minmax(0,1fr)]">
      <aside
        aria-label="Slide outline"
        className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[var(--sc-shadow-card)]"
      >
        <div className="mb-3 flex items-center justify-between px-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
            Outline
          </span>
          <span className="sc-mono text-xs text-[var(--muted-foreground)]">
            {String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
        </div>

        <div className="space-y-2">
          {slides.map((slide, idx) => {
            const isSelected = slide.id === activeSlide.id;
            return (
              <div
                key={slide.id}
                className={`sc-outline-snap flex items-center gap-2 rounded-[var(--radius-sm)] border p-2 transition-colors ${
                  isSelected
                    ? "border-[var(--primary)] bg-[var(--sc-surface-active)]"
                    : "border-[var(--border)] bg-[var(--app-bg)] hover:border-[var(--sc-border-strong)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(slide.id)}
                  className="min-w-0 flex-1 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <span className="sc-mono text-[11px] font-semibold text-[var(--primary)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate text-[10px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                      {slide.kicker}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs font-semibold text-[var(--foreground)]">
                    {slide.title}
                  </p>
                </button>

                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    aria-label={`Move slide ${idx + 1} up`}
                    disabled={idx === 0}
                    onClick={() => moveSlide(idx, -1)}
                    className="rounded p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp size={11} weight="bold" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Move slide ${idx + 1} down`}
                    disabled={idx === slides.length - 1}
                    onClick={() => moveSlide(idx, 1)}
                    className="rounded p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown size={11} weight="bold" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </aside>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Slide layout">
            {LAYOUT_OPTIONS.map((opt) => {
              const active = activeSlide.layout === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateActiveSlide({ layout: opt.id })}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "border border-[var(--border)] bg-[var(--app-bg)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {opt.id === "hero" && <Sparkle size={12} aria-hidden="true" />}
                  {opt.id === "metrics" && <ChartBar size={12} aria-hidden="true" />}
                  {opt.id === "timeline" && <Rows size={12} aria-hidden="true" />}
                  {opt.id === "quote" && <Quotes size={12} aria-hidden="true" />}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
          <span className="sc-mono rounded-full border border-[var(--border)] bg-[var(--app-bg)] px-2.5 py-1 text-[11px] text-[var(--muted-foreground)]">
            Ratio {aspectRatio}
          </span>
        </div>

        <div
          key={`${activeSlide.id}-${activeSlide.layout}-${themeId}`}
          style={{
            background: THEME_GRADIENT_VAR[themeId],
            aspectRatio: aspectRatio === "4:3" ? "4 / 3" : "16 / 9",
          }}
          className="sc-slide-glide flex flex-col justify-between rounded-[var(--radius)] border border-[var(--border)] p-6 shadow-[var(--sc-shadow-stage)] sm:p-8"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--highlight-border)] bg-[var(--highlight-wash)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--sc-lavender-ink)]">
              <Columns size={12} aria-hidden="true" />
              <span>{activeSlide.kicker}</span>
            </span>
            <span className="sc-mono text-xs text-[var(--muted-foreground)]">
              Slide {String(activeIndex + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="my-auto space-y-4 py-4">
            <label className="sr-only" htmlFor={`slide-title-${activeSlide.id}`}>
              Slide title
            </label>
            <input
              id={`slide-title-${activeSlide.id}`}
              type="text"
              value={activeSlide.title}
              onChange={(e) => updateActiveSlide({ title: e.target.value })}
              className="w-full bg-transparent text-2xl font-bold tracking-tight text-[var(--foreground)] focus:outline-none sm:text-3xl"
            />
            <p className="max-w-xl text-sm leading-relaxed text-[var(--sc-ink-secondary)]">
              {activeSlide.subtitle}
            </p>

            {activeSlide.layout === "metrics" && (
              <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
                <div className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] p-3">
                  <span className="sc-mono block text-lg font-bold text-[var(--primary)]">
                    {activeSlide.metricValue ?? "$4,820,000"}
                  </span>
                  <span className="text-[11px] text-[var(--muted-foreground)]">
                    {activeSlide.metricLabel ?? "Annualized run rate"}
                  </span>
                </div>
                <div className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] p-3">
                  <span className="sc-mono block text-lg font-bold text-[var(--success)]">
                    118%
                  </span>
                  <span className="text-[11px] text-[var(--muted-foreground)]">
                    Net retention
                  </span>
                </div>
                <div className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] p-3">
                  <span className="sc-mono block text-lg font-bold text-[var(--foreground)]">
                    2m 14s
                  </span>
                  <span className="text-[11px] text-[var(--muted-foreground)]">
                    Avg viewer dwell
                  </span>
                </div>
              </div>
            )}

            {activeSlide.layout === "timeline" && (
              <div className="grid gap-2.5 pt-2 sm:grid-cols-3">
                {["Phase 01 · Outline", "Phase 02 · Themes", "Phase 03 · Share"].map((step, i) => (
                  <div
                    key={step}
                    className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] p-3"
                  >
                    <span className="sc-mono text-[11px] text-[var(--primary)]">W{i + 1}</span>
                    <p className="mt-1 text-xs font-semibold text-[var(--foreground)]">{step}</p>
                  </div>
                ))}
              </div>
            )}

            {activeSlide.layout === "quote" && (
              <blockquote className="rounded-[var(--radius-sm)] border-l-2 border-[var(--primary)] bg-[var(--surface)] px-4 py-3 text-xs italic text-[var(--sc-ink-secondary)]">
                &ldquo;Every investor update now ships in one cohesive deck with live metrics.&rdquo;
                <footer className="mt-1 not-italic font-semibold text-[var(--foreground)]">
                  Elena Park · Operations Director, Kestrel Cloud
                </footer>
              </blockquote>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 text-[11px] text-[var(--muted-foreground)]">
            <span>Northstar Studio · Q4 Briefing</span>
            <span className="sc-mono">decks.example.com/northstar-q4</span>
          </div>
        </div>

        {showSpeakerNotes && (
          <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-4">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
              Speaker Notes
            </span>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--sc-ink-secondary)]">
              {activeSlide.speakerNotes}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
