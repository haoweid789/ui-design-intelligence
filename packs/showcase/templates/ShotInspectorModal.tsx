"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  BookmarkSimple,
  Check,
  Copy,
  Heart,
  Palette,
  X,
} from "@phosphor-icons/react";
import type { ShowcaseShotItem } from "./MasonryShotGrid";

export interface ShotInspectorModalProps {
  shot: ShowcaseShotItem | null;
  liked: boolean;
  saved: boolean;
  onClose: () => void;
  onToggleLike: (id: string) => void;
  onToggleSave: (id: string) => void;
  renderPreview?: (shot: ShowcaseShotItem) => ReactNode;
}

/**
 * Accessible Showcase shot detail dialog with interactive Like bounce, Save,
 * and 5-swatch clickable hex palette extractor with clipboard feedback.
 */
export function ShotInspectorModal({
  shot,
  liked,
  saved,
  onClose,
  onToggleLike,
  onToggleSave,
  renderPreview,
}: ShotInspectorModalProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copyNote, setCopyNote] = useState<string | null>(null);

  useEffect(() => {
    if (!shot) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [shot, onClose]);

  if (!shot) return null;

  async function handleCopySwatch(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setCopyNote(`Copied ${hex.toUpperCase()} to clipboard`);
    } catch {
      setCopiedHex(hex);
      setCopyNote(`Clipboard restricted — copy ${hex.toUpperCase()} manually`);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sh-inspector-title"
      onClick={onClose}
      className="sh-scrim-fade fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] p-4 sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="sh-modal-settle flex max-h-[90vh] w-full max-w-[860px] flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--sh-shadow-modal)]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
          <div className="min-w-0">
            <h2
              id="sh-inspector-title"
              className="truncate text-[18px] font-bold text-[var(--foreground)]"
            >
              {shot.title}
            </h2>
            <p className="mt-0.5 text-[13px] text-[var(--muted-foreground)]">
              {shot.author} · {shot.category}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-pressed={liked}
              onClick={() => onToggleLike(shot.id)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold transition-colors ${
                liked
                  ? "sh-heart-bounce bg-[var(--accent)] text-[var(--accent-foreground)]"
                  : "border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--surface)]"
              }`}
            >
              <Heart size={15} weight={liked ? "fill" : "bold"} aria-hidden="true" />
              <span className="sh-mono">
                {(shot.likes + (liked ? 1 : 0)).toLocaleString("en-US")}
              </span>
            </button>

            <button
              type="button"
              aria-pressed={saved}
              onClick={() => onToggleSave(shot.id)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold transition-colors ${
                saved
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                  : "border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--surface)]"
              }`}
            >
              <BookmarkSimple size={15} weight={saved ? "fill" : "bold"} aria-hidden="true" />
              <span>{saved ? "Saved" : "Save"}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close shot inspector"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:bg-[var(--surface)]"
            >
              <X size={16} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-5">
          <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--muted)] aspect-[16/10]">
            {renderPreview ? (
              renderPreview(shot)
            ) : shot.imageSrc ? (
              <img
                src={shot.imageSrc}
                alt={shot.imageAlt ?? `${shot.title} full exhibition view`}
                className="h-full w-full object-cover"
              />
            ) : shot.renderArtwork ? (
              shot.renderArtwork()
            ) : null}
          </div>

          <div className="mt-5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[13px] font-bold text-[var(--foreground)]">
                <Palette size={16} weight="regular" aria-hidden="true" />
                <span>Extracted 5-Swatch Palette</span>
              </span>
              {copyNote && (
                <span
                  role="status"
                  aria-live="polite"
                  className="sh-mono text-[12px] font-medium text-[var(--accent)]"
                >
                  {copyNote}
                </span>
              )}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {shot.swatches.slice(0, 5).map((hex) => {
                const isCopied = copiedHex === hex;
                return (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => handleCopySwatch(hex)}
                    className="group flex flex-col overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] text-left transition-transform hover:-translate-y-0.5"
                  >
                    <span
                      style={{ backgroundColor: hex }}
                      className="block h-12 w-full border-b border-[var(--border)]"
                      aria-hidden="true"
                    />
                    <span className="sh-mono flex items-center justify-between px-2.5 py-2 text-[11px] font-semibold text-[var(--foreground)]">
                      <span>{hex.toUpperCase()}</span>
                      {isCopied ? (
                        <Check size={12} weight="bold" aria-hidden="true" />
                      ) : (
                        <Copy size={12} weight="regular" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
