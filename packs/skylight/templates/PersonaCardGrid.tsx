"use client";

import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  Code,
  Compass,
  Copy,
  MagnifyingGlass,
  PenNib,
  Sparkle,
  Star,
} from "@phosphor-icons/react";

export type PersonaCategory = "All" | "Research" | "Writing" | "Engineering" | "Strategy";

export interface PersonaProfile {
  id: string;
  name: string;
  role: string;
  category: Exclude<PersonaCategory, "All">;
  description: string;
  contextWindow: string;
  avgLatency: string;
  starterPrompt: string;
  swatchVar: string;
}

const DEFAULT_PERSONAS: PersonaProfile[] = [
  {
    id: "northstar-analyst",
    name: "Northstar Analyst",
    role: "Grounded Synthesis",
    category: "Research",
    description: "Distills lengthy technical briefings into cited tables with clear assumptions and open questions.",
    contextWindow: "128k ctx",
    avgLatency: "320ms",
    starterPrompt: "Synthesize the key trade-offs between retrieval caching and live indexing.",
    swatchVar: "var(--sk-swatch-1)",
  },
  {
    id: "kestrel-editor",
    name: "Kestrel Editor",
    role: "Clarity & Tone",
    category: "Writing",
    description: "Tightens release notes, product announcements, and executive memos while keeping your natural voice.",
    contextWindow: "64k ctx",
    avgLatency: "210ms",
    starterPrompt: "Tighten this quarterly product update to 180 words without losing metrics.",
    swatchVar: "var(--sk-swatch-2)",
  },
  {
    id: "vesper-architect",
    name: "Vesper Architect",
    role: "Systems & Code",
    category: "Engineering",
    description: "Reviews API contracts, streaming pipelines, and TypeScript schemas with concrete edge-case checks.",
    contextWindow: "200k ctx",
    avgLatency: "410ms",
    starterPrompt: "Audit our SSE token streaming retry loop for backpressure safety.",
    swatchVar: "var(--sk-swatch-3)",
  },
  {
    id: "arbor-strategist",
    name: "Arbor Strategist",
    role: "Decision Modeling",
    category: "Strategy",
    description: "Maps rollout options, pricing scenarios, and quarterly milestones into concise decision matrices.",
    contextWindow: "128k ctx",
    avgLatency: "290ms",
    starterPrompt: "Build a 3-tier team seat pricing comparison with seat utilization ranges.",
    swatchVar: "var(--sk-swatch-4)",
  },
];

const CATEGORIES: PersonaCategory[] = ["All", "Research", "Writing", "Engineering", "Strategy"];

function CategoryIcon({ category }: { category: Exclude<PersonaCategory, "All"> }) {
  if (category === "Research") return <BookOpen className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />;
  if (category === "Writing") return <PenNib className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />;
  if (category === "Engineering") return <Code className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />;
  return <Compass className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />;
}

export interface PersonaCardGridProps {
  personas?: PersonaProfile[];
  onStartPersona?: (persona: PersonaProfile) => void;
}

/**
 * Filterable Skylight AI persona & companion directory featuring category pill filters,
 * star pinning, safe prompt sharing, and decisive near-black launch CTAs.
 */
export function PersonaCardGrid({
  personas = DEFAULT_PERSONAS,
  onStartPersona,
}: PersonaCardGridProps) {
  const [category, setCategory] = useState<PersonaCategory>("All");
  const [query, setQuery] = useState("");
  const [pinned, setPinned] = useState<Record<string, boolean>>({ "northstar-analyst": true });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyError, setCopyError] = useState<string | null>(null);

  const filtered = personas.filter((item) => {
    if (category !== "All" && item.category !== category) return false;
    if (
      query.trim() &&
      !`${item.name} ${item.role} ${item.category} ${item.description}`
        .toLowerCase()
        .includes(query.trim().toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  async function handleCopyStarter(persona: PersonaProfile) {
    setCopyError(null);
    try {
      if (typeof navigator === "undefined" || !navigator.clipboard) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(persona.starterPrompt);
      setCopiedId(persona.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === persona.id ? null : prev)), 1800);
    } catch {
      setCopyError("Clipboard access is unavailable in this browser context.");
    }
  }

  return (
    <section
      aria-label="AI persona directory"
      className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] p-4 sm:p-5 space-y-4 shadow-[var(--sk-shadow-card)]"
    >
      {/* Search & Category Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-[var(--border)] bg-[var(--background)] px-3.5 py-2">
        <div className="flex items-center gap-2 flex-1 min-w-[180px]">
          <MagnifyingGlass className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
          <input
            type="text"
            aria-label="Filter personas by name or domain"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter personas by name or domain..."
            className="w-full bg-transparent text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[var(--highlight)] text-[var(--highlight-foreground)] font-semibold"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {copyError && (
        <p role="status" className="font-mono text-[11px] text-[var(--destructive)]">
          {copyError}
        </p>
      )}

      {/* Persona Cards or Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--background)] p-8 text-center space-y-3">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]">
            <Sparkle className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
          </div>
          <p className="text-sm font-medium text-[var(--foreground)]">No personas match those filters.</p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="sk-btn-dark-pill px-4 py-2 text-xs font-semibold"
          >
            Reset Persona Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((persona) => {
            const isPinned = !!pinned[persona.id];
            const isCopied = copiedId === persona.id;
            return (
              <article
                key={persona.id}
                className="sk-persona-card flex flex-col justify-between overflow-hidden"
              >
                <div
                  className="flex items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-3"
                  style={{ background: persona.swatchVar }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)]">
                      <CategoryIcon category={persona.category} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold tracking-tight text-[var(--foreground)] truncate">
                        {persona.name}
                      </h3>
                      <p className="font-mono text-[10.5px] text-[var(--muted-foreground)] truncate">
                        {persona.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyStarter(persona)}
                      aria-label={`Copy starter prompt for ${persona.name}`}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-[var(--success)]" weight="bold" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      aria-pressed={isPinned}
                      aria-label={isPinned ? `Unpin ${persona.name}` : `Pin ${persona.name}`}
                      onClick={() => setPinned((prev) => ({ ...prev, [persona.id]: !prev[persona.id] }))}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                    >
                      <Star
                        className={`h-3.5 w-3.5 ${isPinned ? "text-[var(--primary)]" : ""}`}
                        weight={isPinned ? "fill" : "regular"}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 space-y-4">
                  <p className="text-xs leading-relaxed text-[var(--sk-body-secondary)]">
                    {persona.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border)]">
                    <div className="flex items-center gap-2 font-mono text-[10.5px] tabular-nums text-[var(--muted-foreground)]">
                      <span>{persona.contextWindow}</span>
                      <span aria-hidden="true">·</span>
                      <span>{persona.avgLatency}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onStartPersona?.(persona)}
                      className="sk-btn-dark-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold"
                    >
                      <span>Start Chat</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
