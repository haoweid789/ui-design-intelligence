"use client";

import { useState } from "react";
import {
  MagnifyingGlassMinus,
  MagnifyingGlassPlus,
  Plus,
  ThumbsUp,
} from "@phosphor-icons/react";

export type StickyColor = "yellow" | "mint" | "coral" | "sky";

export interface StickyNoteItem {
  id: string;
  cluster: string;
  text: string;
  author: string;
  color: StickyColor;
  votes: number;
}

export interface StickyClusterCanvasProps {
  initialNotes?: StickyNoteItem[];
  showDotGrid?: boolean;
  showVoteTallies?: boolean;
}

const DEFAULT_NOTES: StickyNoteItem[] = [
  {
    id: "n1",
    cluster: "Discovery",
    text: "Unify onboarding checklist inside the first blank board",
    author: "Maya",
    color: "yellow",
    votes: 14,
  },
  {
    id: "n2",
    cluster: "Ship Now",
    text: "Add instant CSV export for dot-voted sprint priorities",
    author: "Devon",
    color: "mint",
    votes: 11,
  },
  {
    id: "n3",
    cluster: "Risk Check",
    text: "Audit keyboard focus trap across nested inspector drawers",
    author: "Priya",
    color: "coral",
    votes: 8,
  },
  {
    id: "n4",
    cluster: "Research",
    text: "Test 3-minute async facilitator timer with remote squads",
    author: "Tomas",
    color: "sky",
    votes: 9,
  },
];

const COLOR_VAR: Record<StickyColor, string> = {
  yellow: "var(--wb-sticky-yellow)",
  mint: "var(--wb-sticky-mint)",
  coral: "var(--wb-sticky-coral)",
  sky: "var(--wb-sticky-sky)",
};

const COLOR_LABELS: { id: StickyColor; label: string }[] = [
  { id: "yellow", label: "Yellow" },
  { id: "mint", label: "Mint" },
  { id: "coral", label: "Coral" },
  { id: "sky", label: "Sky" },
];

/**
 * Interactive Whiteboard dot-grid sticky-note canvas supporting note creation,
 * 4 AAA pastel sticky finishes, live +1 dot voting, and 75%–125% zoom controls.
 */
export function StickyClusterCanvas({
  initialNotes = DEFAULT_NOTES,
  showDotGrid = true,
  showVoteTallies = true,
}: StickyClusterCanvasProps) {
  const [notes, setNotes] = useState<StickyNoteItem[]>(initialNotes);
  const [draftText, setDraftText] = useState("");
  const [draftColor, setDraftColor] = useState<StickyColor>("yellow");
  const [zoomPct, setZoomPct] = useState<75 | 100 | 125>(100);

  function addNote(event: React.FormEvent) {
    event.preventDefault();
    const cleaned = draftText.trim();
    if (!cleaned) return;
    const created: StickyNoteItem = {
      id: `n-${Date.now()}`,
      cluster: "New Idea",
      text: cleaned,
      author: "You",
      color: draftColor,
      votes: 1,
    };
    setNotes((prev) => [created, ...prev]);
    setDraftText("");
  }

  function upvote(id: string) {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, votes: note.votes + 1 } : note)),
    );
  }

  function changeColor(id: string, color: StickyColor) {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, color } : note)),
    );
  }

  const totalVotes = notes.reduce((acc, item) => acc + item.votes, 0);

  return (
    <section
      aria-label="Sticky cluster canvas"
      className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--wb-shadow-stage)] sm:p-5"
    >
      <form
        onSubmit={addNote}
        className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4"
      >
        <div className="flex min-w-[220px] flex-1 items-center gap-2">
          <label htmlFor="wb-new-sticky" className="sr-only">
            New sticky note idea
          </label>
          <input
            id="wb-new-sticky"
            type="text"
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            placeholder="Write a workshop idea to pin onto the canvas..."
            className="h-9 w-full rounded-[var(--radius-sm)] border border-[var(--input)] bg-[var(--background)] px-3 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[var(--primary)] px-4 text-xs font-bold text-[var(--primary-foreground)] hover:opacity-92 cursor-pointer"
          >
            <Plus size={14} weight="bold" aria-hidden="true" />
            <span>Add note</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5" role="group" aria-label="New sticky color">
            {COLOR_LABELS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Use ${item.label} sticky`}
                aria-pressed={draftColor === item.id}
                onClick={() => setDraftColor(item.id)}
                style={{ backgroundColor: COLOR_VAR[item.id] }}
                className={`h-6 w-6 rounded-full border border-[var(--border)] cursor-pointer ${
                  draftColor === item.id ? "ring-2 ring-[var(--primary)] ring-offset-1" : ""
                }`}
              />
            ))}
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--secondary)] p-1">
            <button
              type="button"
              aria-label="Zoom out"
              disabled={zoomPct === 75}
              onClick={() => setZoomPct((z) => (z === 125 ? 100 : 75))}
              className="rounded-full p-1 text-[var(--foreground)] disabled:opacity-35 cursor-pointer"
            >
              <MagnifyingGlassMinus size={14} aria-hidden="true" />
            </button>
            <span className="wb-mono px-2 text-[11px] font-semibold text-[var(--foreground)]">
              {zoomPct}%
            </span>
            <button
              type="button"
              aria-label="Zoom in"
              disabled={zoomPct === 125}
              onClick={() => setZoomPct((z) => (z === 75 ? 100 : 125))}
              className="rounded-full p-1 text-[var(--foreground)] disabled:opacity-35 cursor-pointer"
            >
              <MagnifyingGlassPlus size={14} aria-hidden="true" />
            </button>
          </div>

          <span className="wb-mono rounded-full bg-[var(--highlight)] px-2.5 py-1 text-[11px] font-bold text-[var(--highlight-foreground)]">
            {totalVotes.toLocaleString("en-US")} votes
          </span>
        </div>
      </form>

      <div
        className={`wb-zoom-settle rounded-[var(--radius)] border border-[var(--border)] p-4 sm:p-6 ${
          showDotGrid ? "wb-dot-grid" : "bg-[var(--background)]"
        }`}
      >
        <div
          className={`grid gap-4 ${
            zoomPct === 75
              ? "sm:grid-cols-3 lg:grid-cols-4"
              : zoomPct === 125
                ? "sm:grid-cols-1 lg:grid-cols-2"
                : "sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {notes.map((note) => (
            <article
              key={note.id}
              style={{ backgroundColor: COLOR_VAR[note.color] }}
              className="wb-sticky wb-sticky-enter flex flex-col justify-between gap-4 p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[10.5px] font-bold uppercase tracking-wider opacity-75">
                  <span>{note.cluster}</span>
                  <span>{note.author}</span>
                </div>
                <p className="mt-2 text-sm font-semibold leading-snug text-[var(--wb-sticky-ink)]">
                  {note.text}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5">
                <div className="flex items-center gap-1" role="group" aria-label="Change sticky color">
                  {COLOR_LABELS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`Recolor sticky to ${item.label}`}
                      onClick={() => changeColor(note.id, item.id)}
                      style={{ backgroundColor: COLOR_VAR[item.id] }}
                      className={`h-4 w-4 rounded-full border border-[var(--wb-sticky-ink)] cursor-pointer ${
                        note.color === item.id ? "scale-110" : "opacity-65 hover:opacity-100"
                      }`}
                    />
                  ))}
                </div>

                {showVoteTallies && (
                  <button
                    type="button"
                    onClick={() => upvote(note.id)}
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--surface)] px-2.5 py-1 wb-mono text-[11px] font-bold text-[var(--foreground)] cursor-pointer"
                  >
                    <ThumbsUp size={12} weight="fill" aria-hidden="true" />
                    <span>+{note.votes}</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
