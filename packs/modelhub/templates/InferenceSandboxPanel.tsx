"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowsClockwise,
  Check,
  Copy,
  Cpu,
  Lightning,
  PaperPlaneTilt,
  Stop,
  TerminalWindow,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface SandboxModelOption {
  slug: string;
  quantization: string;
  vramGb: string;
  medianTokPerSec: number;
  ttftMs: number;
  sampleOutput: string;
}

export const DEFAULT_SANDBOX_MODELS: SandboxModelOption[] = [
  {
    slug: "northstar/kestrel-7b-instruct",
    quantization: "Q4_K_M",
    vramGb: "4.8 GB",
    medianTokPerSec: 84.6,
    ttftMs: 118,
    sampleOutput:
      "Verified 4 safetensors shards (sha256:9f4a2e1). KV-cache allocated at 128k context window using grouped-query attention (8 KV heads). Streaming deterministic completion at 4.8 GB VRAM.",
  },
  {
    slug: "vesper/helios-14b-code",
    quantization: "FP8",
    vramGb: "15.2 GB",
    medianTokPerSec: 61.4,
    ttftMs: 146,
    sampleOutput:
      "export function verifyShardDigest(actual: string, expected: string): boolean {\n  return actual.trim().toLowerCase() === expected.trim().toLowerCase();\n}",
  },
  {
    slug: "arbor/cinder-embed-v2",
    quantization: "BF16",
    vramGb: "1.4 GB",
    medianTokPerSec: 312.0,
    ttftMs: 24,
    sampleOutput:
      '{ "dims": 1024, "norm": 1.0000, "vector_preview": [0.0412, -0.0189, 0.0924, -0.0641], "tokens": 28 }',
  },
];

type SnippetMode = "cli" | "curl" | "json";

export interface InferenceSandboxPanelProps {
  models?: SandboxModelOption[];
  selectedSlug?: string;
  onSelectSlug?: (slug: string) => void;
  defaultPrompt?: string;
  endpointHost?: string;
}

/**
 * Interactive Modelhub inference playground & local CLI pull panel featuring
 * copyable pull commands, streaming token output, live tok/s & TTFT telemetry,
 * CLI/cURL/JSON snippet tabs, and automatic offscreen ambient animation pause.
 */
export function InferenceSandboxPanel({
  models = DEFAULT_SANDBOX_MODELS,
  selectedSlug,
  onSelectSlug,
  defaultPrompt = "Verify checkpoint integrity and summarize VRAM budget for local Q4_K_M execution.",
  endpointHost = "https://api.modelhub.example.com",
}: InferenceSandboxPanelProps) {
  const [internalSlug, setInternalSlug] = useState(models[0]?.slug ?? "");
  const [prompt, setPrompt] = useState(defaultPrompt);
  const [temperature, setTemperature] = useState(0.2);
  const [maxTokens, setMaxTokens] = useState(256);
  const [snippetTab, setSnippetTab] = useState<SnippetMode>("cli");
  const [outputText, setOutputText] = useState(models[0]?.sampleOutput ?? "");
  const [isStreaming, setIsStreaming] = useState(false);
  const [tokenCount, setTokenCount] = useState(32);
  const [copiedTarget, setCopiedTarget] = useState<"pull" | "snippet" | null>(null);
  const [offscreen, setOffscreen] = useState(false);

  const panelRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const currentSlug = selectedSlug ?? internalSlug;
  const activeModel = models.find((m) => m.slug === currentSlug) ?? models[0];

  useEffect(() => {
    const el = panelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setOffscreen(!entry.isIntersecting || document.hidden);
        }
      },
      { threshold: 0.05 },
    );

    const onVisibility = () => {
      if (document.hidden) setOffscreen(true);
    };

    io.observe(el);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  const stopStream = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsStreaming(false);
  };

  const handleModelChange = (nextSlug: string) => {
    stopStream();
    setInternalSlug(nextSlug);
    onSelectSlug?.(nextSlug);
    const nextModel = models.find((m) => m.slug === nextSlug);
    if (nextModel) {
      setOutputText(nextModel.sampleOutput);
      setTokenCount(nextModel.sampleOutput.split(/\s+/).length);
    }
  };

  const handleRunInference = () => {
    if (!activeModel) return;
    stopStream();

    const words = activeModel.sampleOutput.split(" ");
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setOutputText(activeModel.sampleOutput);
      setTokenCount(words.length);
      return;
    }

    setOutputText("");
    setTokenCount(0);
    setIsStreaming(true);

    let index = 0;
    timerRef.current = window.setInterval(() => {
      index += 2;
      if (index >= words.length) {
        setOutputText(activeModel.sampleOutput);
        setTokenCount(words.length);
        stopStream();
        return;
      }
      setOutputText(words.slice(0, index).join(" "));
      setTokenCount(index);
    }, 45);
  };

  if (!activeModel) return null;

  const pullCommand = `modelhub run ${activeModel.slug}:${activeModel.quantization.toLowerCase()}`;

  const snippetContent: Record<SnippetMode, string> = {
    cli: `$ modelhub pull ${activeModel.slug}:${activeModel.quantization.toLowerCase()}\n$ modelhub run ${activeModel.slug} --temp ${temperature.toFixed(1)} --max-tokens ${maxTokens}`,
    curl: `curl -s ${endpointHost}/v1/chat/completions \\\n  -H "Content-Type: application/json" \\\n  -d '{"model":"${activeModel.slug}","temperature":${temperature.toFixed(1)},"max_tokens":${maxTokens}}'`,
    json: `{\n  "model": "${activeModel.slug}",\n  "quantization": "${activeModel.quantization}",\n  "temperature": ${temperature.toFixed(1)},\n  "max_tokens": ${maxTokens}\n}`,
  };

  const handleCopy = async (target: "pull" | "snippet", text: string) => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // Fallback gracefully when clipboard permissions are restricted
    }
    setCopiedTarget(target);
    window.setTimeout(() => {
      setCopiedTarget((prev) => (prev === target ? null : prev));
    }, 1600);
  };

  return (
    <section
      ref={panelRef}
      data-offscreen={offscreen ? "true" : "false"}
      aria-label="Live inference playground"
      className="mh-card overflow-hidden"
    >
      <div className="mh-surface-header flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <Lightning className="h-4 w-4 shrink-0 text-[var(--accent)]" weight="fill" aria-hidden="true" />
          <h2 className="text-sm font-semibold text-[var(--foreground)]">Inference Sandbox</h2>
          <StatusBadge tone="weights" label={activeModel.quantization} />
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="mh-sandbox-model" className="sr-only">
            Select checkpoint
          </label>
          <select
            id="mh-sandbox-model"
            value={activeModel.slug}
            onChange={(e) => handleModelChange(e.target.value)}
            className="max-w-[230px] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 font-mono text-xs text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none"
          >
            {models.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.slug}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-4 p-4">
        {/* Local Runner CLI Pull Pill */}
        <div
          key={pullCommand}
          className="mh-terminal-fade flex items-center justify-between gap-2 rounded-[var(--radius-pill)] border border-[var(--border)] bg-[var(--muted)] px-3.5 py-2"
        >
          <div className="flex min-w-0 items-center gap-2">
            <TerminalWindow className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
            <code className="mh-mono truncate text-xs text-[var(--foreground)]">
              {pullCommand}
            </code>
          </div>
          <button
            type="button"
            onClick={() => handleCopy("pull", pullCommand)}
            aria-label="Copy local runner CLI command"
            className="inline-flex shrink-0 items-center gap-1 rounded-[var(--radius-pill)] border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 font-mono text-[10.5px] font-medium text-[var(--foreground)] hover:border-[var(--mh-border-strong)]"
          >
            {copiedTarget === "pull" ? (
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
        </div>

        {/* Prompt Input & Parameters */}
        <div className="space-y-2.5">
          <label
            htmlFor="mh-sandbox-prompt"
            className="block font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]"
          >
            Prompt
          </label>
          <textarea
            id="mh-sandbox-prompt"
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                e.preventDefault();
                handleRunInference();
              }
            }}
            className="w-full resize-y rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] p-2.5 text-[13px] leading-relaxed text-[var(--foreground)] shadow-[var(--mh-shadow-inset)] focus:border-[var(--accent)] focus:outline-none"
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2">
              <span className="flex items-center justify-between font-mono text-[11px] text-[var(--muted-foreground)]">
                <span>Temperature</span>
                <span className="mh-mono font-semibold text-[var(--foreground)]">
                  {temperature.toFixed(1)}
                </span>
              </span>
              <input
                type="range"
                min="0"
                max="1.2"
                step="0.1"
                value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
                className="accent-[var(--accent)]"
              />
            </label>

            <label className="flex flex-col gap-1 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2">
              <span className="flex items-center justify-between font-mono text-[11px] text-[var(--muted-foreground)]">
                <span>Max Tokens</span>
                <span className="mh-mono font-semibold text-[var(--foreground)]">{maxTokens}</span>
              </span>
              <input
                type="range"
                min="64"
                max="1024"
                step="64"
                value={maxTokens}
                onChange={(e) => setMaxTokens(Number(e.target.value))}
                className="accent-[var(--accent)]"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {isStreaming ? (
                <button
                  type="button"
                  onClick={stopStream}
                  className="mh-btn-secondary h-8 px-3.5 text-xs"
                >
                  <Stop className="h-3.5 w-3.5 text-[var(--destructive)]" weight="fill" aria-hidden="true" />
                  <span>Stop stream</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRunInference}
                  className="mh-btn-primary h-8 px-4 text-xs"
                >
                  <PaperPlaneTilt className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
                  <span>Run inference</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  stopStream();
                  setPrompt(defaultPrompt);
                  setOutputText(activeModel.sampleOutput);
                }}
                aria-label="Reset sandbox prompt"
                className="mh-btn-secondary h-8 px-2.5 text-xs"
              >
                <ArrowsClockwise className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[var(--muted-foreground)]">
              <span className="inline-flex items-center gap-1">
                <Cpu className="h-3.5 w-3.5 text-[var(--mh-violet)]" aria-hidden="true" />
                <span className="mh-mono">{activeModel.vramGb}</span>
              </span>
              <span key={tokenCount} className="mh-mono mh-counter-tick text-[var(--foreground)]">
                {activeModel.medianTokPerSec.toFixed(1)} tok/s
              </span>
              <span className="mh-mono">TTFT {activeModel.ttftMs} ms</span>
            </div>
          </div>
        </div>

        {/* Live Output Stream */}
        <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-3">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
              Output Stream
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[10.5px] text-[var(--muted-foreground)]">
              {isStreaming && (
                <span
                  aria-hidden="true"
                  className="mh-stream-pulse inline-block h-2 w-2 rounded-[var(--radius-pill)] bg-[var(--accent)]"
                />
              )}
              <span className="mh-mono">{tokenCount} tokens</span>
            </span>
          </div>
          <pre className="mh-mono mh-terminal-fade whitespace-pre-wrap break-words text-xs leading-relaxed text-[var(--foreground)]">
            {outputText || "Awaiting prompt execution..."}
          </pre>
        </div>

        {/* Snippet Switcher (CLI / cURL / JSON) */}
        <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--card)]">
          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-3">
            <div role="tablist" aria-label="Integration snippet format" className="flex items-center gap-1">
              {(["cli", "curl", "json"] as const).map((mode) => {
                const active = snippetTab === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-active={active ? "true" : "false"}
                    onClick={() => setSnippetTab(mode)}
                    className={`mh-tab px-2.5 py-2 font-mono text-[11px] uppercase ${
                      active
                        ? "font-semibold text-[var(--foreground)]"
                        : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleCopy("snippet", snippetContent[snippetTab])}
              aria-label={`Copy ${snippetTab.toUpperCase()} snippet`}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            >
              {copiedTarget === "snippet" ? (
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
          </div>
          <pre
            key={snippetTab}
            className="mh-mono mh-terminal-fade overflow-x-auto bg-[var(--mh-night)] p-3 text-xs leading-relaxed text-[var(--mh-night-ink)]"
          >
            {snippetContent[snippetTab]}
          </pre>
        </div>
      </div>
    </section>
  );
}
