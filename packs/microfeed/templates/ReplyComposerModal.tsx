"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Globe, Lock, PaperPlaneRight, X } from "@phosphor-icons/react";

export type AudiencePolicy = "everyone" | "followers" | "mentions";

export interface ReplyComposerModalProps {
  open: boolean;
  onClose: () => void;
  replyToHandle?: string;
  replyToExcerpt?: string;
  maxChars?: number;
  onPublish: (payload: { body: string; topic: string; audience: AudiencePolicy }) => void;
}

/**
 * Monochrome composer sheet with live character budget, reply context spine,
 * audience policy toggle, validation, and nested Escape dismissal.
 */
export function ReplyComposerModal({
  open,
  onClose,
  replyToHandle,
  replyToExcerpt,
  maxChars = 280,
  onPublish,
}: ReplyComposerModalProps) {
  const [body, setBody] = useState("");
  const [topic, setTopic] = useState("Design Systems");
  const [audience, setAudience] = useState<AudiencePolicy>("everyone");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const remaining = maxChars - body.length;
  const isOver = remaining < 0;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = body.trim();
    if (!trimmed) {
      setError("Write a short note before publishing to the stream.");
      return;
    }
    if (trimmed.length > maxChars) {
      setError(`Keep posts within ${maxChars} characters.`);
      return;
    }
    onPublish({ body: trimmed, topic: topic.trim() || "General", audience });
    setBody("");
    setError(null);
    onClose();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={replyToHandle ? `Reply to ${replyToHandle}` : "Compose new stream entry"}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--backdrop)] p-4"
      onClick={onClose}
    >
      <div
        className="mf-sheet-rise w-full max-w-[540px] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--mf-border-column)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--mf-shadow-sheet)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3.5">
          <h2 className="text-[16px] font-semibold tracking-[-0.01em]">
            {replyToHandle ? `Reply to ${replyToHandle}` : "New stream entry"}
          </h2>
          <button
            type="button"
            aria-label="Close composer"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {replyToExcerpt && (
            <div className="border-l-2 border-[var(--mf-border-column)] pl-3 text-[13px] text-[var(--muted-foreground)]">
              <span className="font-semibold text-[var(--foreground)]">{replyToHandle}</span>
              <p className="mt-0.5 line-clamp-2">{replyToExcerpt}</p>
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="mf-composer-topic"
              className="block font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--muted-foreground)]"
            >
              Topic tag
            </label>
            <input
              id="mf-composer-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Design Systems, Typography"
              className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--focus-ring)] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="mf-composer-body" className="sr-only">
              Post message
            </label>
            <textarea
              id="mf-composer-body"
              rows={4}
              autoFocus
              value={body}
              onChange={(e) => {
                setBody(e.target.value);
                if (error) setError(null);
              }}
              placeholder={
                replyToHandle
                  ? `Add your reply to ${replyToHandle}...`
                  : "Share an observation, release note, or question..."
              }
              className={`w-full resize-none rounded-[var(--radius)] border bg-[var(--surface)] p-3.5 text-[15px] leading-[1.45] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none ${
                error || isOver
                  ? "border-[var(--destructive)] bg-[var(--destructive-wash)]"
                  : "border-[var(--border)] focus:border-[var(--focus-ring)]"
              }`}
            />
            {error && (
              <p role="alert" className="font-mono text-xs text-[var(--destructive)]">
                {error}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3.5">
            <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1">
              {(["everyone", "followers", "mentions"] as const).map((policy) => {
                const active = audience === policy;
                return (
                  <button
                    key={policy}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setAudience(policy)}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs capitalize transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--primary)] font-semibold text-[var(--primary-foreground)]"
                        : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {policy === "everyone" ? (
                      <Globe size={12} aria-hidden="true" />
                    ) : (
                      <Lock size={12} aria-hidden="true" />
                    )}
                    <span>{policy}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`mf-tabular font-mono text-xs ${
                  isOver ? "font-semibold text-[var(--destructive)]" : "text-[var(--muted-foreground)]"
                }`}
              >
                {remaining}
              </span>
              <button
                type="submit"
                disabled={isOver}
                className="mf-btn-pill inline-flex h-9 items-center gap-1.5 px-4 text-xs font-semibold disabled:opacity-45 cursor-pointer"
              >
                <PaperPlaneRight size={14} weight="bold" aria-hidden="true" />
                <span>{replyToHandle ? "Reply" : "Publish"}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
