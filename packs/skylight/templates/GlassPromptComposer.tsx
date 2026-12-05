"use client";

import { useState, type KeyboardEvent } from "react";
import {
  ArrowUp,
  Atom,
  Check,
  Copy,
  Globe,
  Sparkle,
  StopCircle,
} from "@phosphor-icons/react";

export interface ComposerMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  model?: string;
  latencyMs?: number;
  citations?: string[];
}

export interface PromptSubmitPayload {
  prompt: string;
  model: string;
  deepReason: boolean;
  webSearch: boolean;
}

const DEFAULT_SUGGESTIONS = [
  "Draft a concise architecture memo for real-time voice captions",
  "Compare two pricing tiers for an academic research team",
  "Summarize key risks in our Q4 migration checklist",
];

const MODEL_OPTIONS = ["Skylight-4.2", "Skylight-Reason", "Skylight-Fast"] as const;

export interface GlassPromptComposerProps {
  placeholder?: string;
  suggestions?: string[];
  initialMessages?: ComposerMessage[];
  showConversation?: boolean;
  defaultDeepReason?: boolean;
  defaultWebSearch?: boolean;
  defaultModel?: string;
  isStreaming?: boolean;
  onStopStreaming?: () => void;
  onSubmitPrompt?: (payload: PromptSubmitPayload) => void;
}

/**
 * Signature Skylight frosted-glass prompt composer featuring Deep Reason and Web Search toggles,
 * royal sky blue circular send button, Enter-to-send shortcut, and animated assistant bubble preview.
 */
export function GlassPromptComposer({
  placeholder = "Ask anything, reason step by step...",
  suggestions = DEFAULT_SUGGESTIONS,
  initialMessages = [],
  showConversation = true,
  defaultDeepReason = false,
  defaultWebSearch = true,
  defaultModel = "Skylight-4.2",
  isStreaming = false,
  onStopStreaming,
  onSubmitPrompt,
}: GlassPromptComposerProps) {
  const [prompt, setPrompt] = useState("");
  const [focused, setFocused] = useState(false);
  const [deepReason, setDeepReason] = useState(defaultDeepReason);
  const [webSearch, setWebSearch] = useState(defaultWebSearch);
  const [model, setModel] = useState<string>(defaultModel);
  const [messages, setMessages] = useState<ComposerMessage[]>(initialMessages);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);

  const estimatedTokens = Math.max(0, Math.ceil(prompt.trim().length / 4));
  const canSend = prompt.trim().length > 0 && !isStreaming;

  function submitCurrentPrompt(rawText?: string) {
    const text = (rawText ?? prompt).trim();
    if (!text || isStreaming) return;

    const payload: PromptSubmitPayload = {
      prompt: text,
      model,
      deepReason,
      webSearch,
    };

    if (onSubmitPrompt) {
      onSubmitPrompt(payload);
    } else if (showConversation) {
      const userMsg: ComposerMessage = {
        id: `u-${Date.now()}`,
        role: "user",
        content: text,
      };
      const assistantMsg: ComposerMessage = {
        id: `a-${Date.now() + 1}`,
        role: "assistant",
        model,
        latencyMs: deepReason ? 640 : 280,
        citations: webSearch ? ["docs.example.com/brief", "research.example.com/notes"] : undefined,
        content: deepReason
          ? `Structured synthesis (${model} · Deep Reason): Breaking "${text}" into three clear steps — clarify objective constraints, validate edge-case assumptions, and lock measurable output criteria.`
          : `Concise draft (${model}): Here is a focused response outline for "${text}" ready to refine or export to your workspace notes.`,
      };
      setMessages((prev) => [...prev, userMsg, assistantMsg]);
    }
    setPrompt("");
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submitCurrentPrompt();
    }
  }

  async function handleCopyMessage(msg: ComposerMessage) {
    setCopyStatus(null);
    try {
      if (typeof navigator === "undefined" || !navigator.clipboard) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(msg.content);
      setCopiedId(msg.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === msg.id ? null : prev)), 1800);
    } catch {
      setCopyStatus("Clipboard access is unavailable in this browser context.");
    }
  }

  return (
    <section aria-label="Conversational prompt composer" className="mx-auto w-full max-w-3xl space-y-4">
      {showConversation && messages.length > 0 && (
        <div aria-live="polite" className="space-y-3">
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            const isCopied = copiedId === msg.id;
            return (
              <article
                key={msg.id}
                className={`sk-bubble-in rounded-[var(--radius)] border p-4 text-sm leading-relaxed ${
                  isUser
                    ? "ml-auto max-w-[85%] border-[var(--sk-border-strong)] bg-[var(--sk-surface-muted)] text-[var(--foreground)]"
                    : "border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--sk-shadow-card)]"
                }`}
              >
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                    {!isUser && <Sparkle className="h-3.5 w-3.5 text-[var(--primary)]" weight="fill" aria-hidden="true" />}
                    <span>{isUser ? "You" : msg.model ?? model}</span>
                    {msg.latencyMs !== undefined && (
                      <span className="tabular-nums opacity-80">· {msg.latencyMs}ms</span>
                    )}
                  </span>
                  {!isUser && (
                    <button
                      type="button"
                      onClick={() => handleCopyMessage(msg)}
                      aria-label="Copy assistant response"
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--background)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3 w-3 text-[var(--success)]" weight="bold" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
                <p className="text-[var(--foreground)] whitespace-pre-wrap">{msg.content}</p>
                {msg.citations && msg.citations.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5 pt-2 border-t border-[var(--border)]">
                    {msg.citations.map((src, idx) => (
                      <span
                        key={src}
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--info-border)] bg-[var(--info-wash)] px-2.5 py-0.5 font-mono text-[10.5px] tabular-nums text-[var(--info)]"
                      >
                        <span>[{idx + 1}]</span>
                        <span>{src}</span>
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {isStreaming && (
        <div
          role="status"
          aria-live="polite"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--sk-sky-tint)] px-3.5 py-1.5 text-xs font-medium text-[var(--primary)]"
        >
          <span className="inline-flex items-center gap-1" aria-hidden="true">
            <span className="sk-stream-dot h-1.5 w-1.5" />
            <span className="sk-stream-dot h-1.5 w-1.5" />
            <span className="sk-stream-dot h-1.5 w-1.5" />
          </span>
          <span>Reasoning with {model}...</span>
        </div>
      )}

      {copyStatus && (
        <p role="status" className="font-mono text-[11px] text-[var(--destructive)]">
          {copyStatus}
        </p>
      )}

      {/* Frosted Glass Prompt Box */}
      <div className={`sk-glass-composer p-3 sm:p-3.5 ${focused ? "is-focused sk-composer-expand" : ""}`}>
        <label htmlFor="sk-prompt-input" className="sr-only">
          Message Skylight assistant
        </label>
        <textarea
          id="sk-prompt-input"
          rows={3}
          value={prompt}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full resize-none bg-transparent px-1.5 py-1 text-[15px] leading-relaxed text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
        />

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              aria-pressed={deepReason}
              onClick={() => setDeepReason((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                deepReason
                  ? "border-[var(--accent-border)] bg-[var(--sk-sky-tint)] text-[var(--primary)]"
                  : "border-[var(--sk-border-strong)] bg-[var(--surface)] text-[var(--sk-body-secondary)] hover:text-[var(--foreground)]"
              }`}
            >
              <Atom className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Deep Reason</span>
            </button>

            <button
              type="button"
              aria-pressed={webSearch}
              onClick={() => setWebSearch((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                webSearch
                  ? "border-[var(--accent-border)] bg-[var(--sk-sky-tint)] text-[var(--primary)]"
                  : "border-[var(--sk-border-strong)] bg-[var(--surface)] text-[var(--sk-body-secondary)] hover:text-[var(--foreground)]"
              }`}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Web Search</span>
            </button>

            <select
              aria-label="Select conversational model"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--foreground)] focus:border-[var(--focus-ring)] focus:outline-none"
            >
              {MODEL_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
              ~{estimatedTokens} tok
            </span>
            {isStreaming ? (
              <button
                type="button"
                onClick={onStopStreaming}
                aria-label="Stop response stream"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--highlight)] text-[var(--highlight-foreground)] transition-opacity hover:opacity-90"
              >
                <StopCircle className="h-4 w-4" weight="fill" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                disabled={!canSend}
                onClick={() => submitCurrentPrompt()}
                aria-label="Send message"
                className="sk-btn-send inline-flex h-9 w-9 items-center justify-center disabled:opacity-45"
              >
                <ArrowUp className="h-4 w-4" weight="bold" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Outlined Frosted Glass Starter Pills */}
      {suggestions.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {suggestions.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => submitCurrentPrompt(item)}
              className="sk-glass-pill px-3.5 py-2 text-xs font-medium text-[var(--foreground)] text-left"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
