"use client";

import { useEffect, useId, useState, type KeyboardEvent } from "react";
import {
  ArrowUp,
  Books,
  Globe,
  GraduationCap,
  MagnifyingGlass,
  Paperclip,
  Sparkle,
} from "@phosphor-icons/react";

export type ResearchMode = "search" | "deep-brief" | "academic";
export type CorpusScope = "all" | "primary-only" | "last-30d";

export interface FloatingPromptBarProps {
  value?: string;
  onChange?: (next: string) => void;
  onSubmit?: (payload: { query: string; mode: ResearchMode; scope: CorpusScope }) => void;
  mode?: ResearchMode;
  onModeChange?: (mode: ResearchMode) => void;
  scope?: CorpusScope;
  onScopeChange?: (scope: CorpusScope) => void;
  placeholder?: string;
  submitLabel?: string;
  isLoading?: boolean;
  starterQueries?: readonly string[];
  onAttachSource?: () => void;
}

const MODES: ReadonlyArray<{ id: ResearchMode; label: string }> = [
  { id: "search", label: "Search" },
  { id: "deep-brief", label: "Deep Brief" },
  { id: "academic", label: "Academic" },
];

const SCOPE_LABELS: Record<CorpusScope, string> = {
  all: "All Sources",
  "primary-only": "Primary Only",
  "last-30d": "Last 30 Days",
};

const SCOPE_ORDER: readonly CorpusScope[] = ["all", "primary-only", "last-30d"];

function ModeGlyph({ mode }: { mode: ResearchMode }) {
  if (mode === "search") return <MagnifyingGlass className="h-3.5 w-3.5" aria-hidden="true" />;
  if (mode === "deep-brief") return <Books className="h-3.5 w-3.5" aria-hidden="true" />;
  return <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />;
}

/**
 * Centered floating Clarity prompt composer with pill mode toggle, corpus scope selector,
 * Enter-to-submit (Shift+Enter newline), focus halo settle, and optional starter inquiry chips.
 */
export function FloatingPromptBar({
  value: controlledValue,
  onChange,
  onSubmit,
  mode: controlledMode,
  onModeChange,
  scope: controlledScope,
  onScopeChange,
  placeholder = "Ask a research question or paste a primary source URL...",
  submitLabel = "Submit research inquiry",
  isLoading = false,
  starterQueries,
  onAttachSource,
}: FloatingPromptBarProps) {
  const [internalValue, setInternalValue] = useState("");
  const [internalMode, setInternalMode] = useState<ResearchMode>("search");
  const [internalScope, setInternalScope] = useState<CorpusScope>("all");
  const textareaId = useId();
  const helperId = useId();

  const query = controlledValue ?? internalValue;
  const activeMode = controlledMode ?? internalMode;
  const activeScope = controlledScope ?? internalScope;

  useEffect(() => {
    if (controlledMode) {
      setInternalMode(controlledMode);
    }
  }, [controlledMode]);

  function updateQuery(next: string) {
    if (controlledValue === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
  }

  function updateMode(next: ResearchMode) {
    if (controlledMode === undefined) {
      setInternalMode(next);
    }
    onModeChange?.(next);
  }

  function cycleScope() {
    const idx = SCOPE_ORDER.indexOf(activeScope);
    const next = SCOPE_ORDER[(idx + 1) % SCOPE_ORDER.length];
    if (controlledScope === undefined) {
      setInternalScope(next);
    }
    onScopeChange?.(next);
  }

  function triggerSubmit(overrideQuery?: string) {
    const clean = (overrideQuery ?? query).trim();
    if (!clean || isLoading) return;
    onSubmit?.({ query: clean, mode: activeMode, scope: activeScope });
    if (overrideQuery === undefined && controlledValue === undefined) {
      setInternalValue("");
    }
  }

  function handleTextareaKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      triggerSubmit();
    }
  }

  function handleModeKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const idx = MODES.findIndex((entry) => entry.id === activeMode);
    if (event.key === "ArrowRight") {
      event.preventDefault();
      updateMode(MODES[(idx + 1) % MODES.length].id);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      updateMode(MODES[(idx - 1 + MODES.length) % MODES.length].id);
    }
  }

  const canSubmit = query.trim().length > 0 && !isLoading;

  return (
    <div className="mx-auto w-full max-w-[680px]">
      <div className="cl-prompt-shell cl-prompt-pill-lift p-3 sm:p-4">
        <label htmlFor={textareaId} className="sr-only">
          Research inquiry
        </label>
        <textarea
          id={textareaId}
          aria-describedby={helperId}
          rows={2}
          value={query}
          onChange={(event) => updateQuery(event.target.value)}
          onKeyDown={handleTextareaKeyDown}
          placeholder={placeholder}
          className="w-full resize-none bg-transparent px-1.5 py-1 text-[15px] leading-[1.5] text-[var(--foreground)] placeholder:text-[var(--cl-subtle)] focus:outline-none"
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--cl-hairline-soft)] pt-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="radiogroup"
              aria-label="Research depth mode"
              onKeyDown={handleModeKeyDown}
              className="inline-flex items-center rounded-full bg-[var(--cl-toggle-track)] p-0.5"
            >
              {MODES.map((entry) => {
                const checked = entry.id === activeMode;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    role="radio"
                    aria-checked={checked}
                    onClick={() => updateMode(entry.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                      checked
                        ? "cl-focus-settle bg-[var(--card)] text-[var(--foreground)] shadow-[var(--cl-shadow-card)]"
                        : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    <ModeGlyph mode={entry.id} />
                    <span>{entry.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={cycleScope}
              aria-label={`Corpus filter: ${SCOPE_LABELS[activeScope]}. Click to switch.`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 text-xs font-medium text-[var(--muted-foreground)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
            >
              <Globe className="h-3.5 w-3.5 text-[var(--cl-accent-ink)]" aria-hidden="true" />
              <span>{SCOPE_LABELS[activeScope]}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {onAttachSource && (
              <button
                type="button"
                aria-label="Attach PDF or citation document"
                onClick={onAttachSource}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
              >
                <Paperclip className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              disabled={!canSubmit}
              aria-label={submitLabel}
              onClick={() => triggerSubmit()}
              style={!canSubmit ? { opacity: "var(--disabled-opacity)" } : undefined}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-foreground)] transition-colors hover:bg-[var(--cl-accent-hover)] disabled:pointer-events-none"
            >
              <ArrowUp className="h-4 w-4" weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>

        <p id={helperId} className="sr-only">
          Press Enter to submit your research inquiry, or Shift plus Enter to insert a new line.
        </p>
      </div>

      {starterQueries && starterQueries.length > 0 && (
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {starterQueries.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => {
                updateQuery(prompt);
                triggerSubmit(prompt);
              }}
              className="group flex items-start gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3 text-left text-xs leading-relaxed text-[var(--cl-ink-secondary)] transition-colors hover:border-[var(--cl-hairline-strong)] hover:bg-[var(--card)] hover:text-[var(--foreground)]"
            >
              <Sparkle
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--cl-accent-ink)]"
                aria-hidden="true"
              />
              <span className="line-clamp-2">{prompt}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
