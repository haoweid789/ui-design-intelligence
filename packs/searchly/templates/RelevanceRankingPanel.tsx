"use client";

import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowsClockwise,
  ArrowUp,
  CheckCircle,
  SlidersHorizontal,
  Sparkle,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface RankingCriterion {
  id: "typo" | "exact" | "vector" | "freshness" | "conversion";
  label: string;
  description: string;
  weight: number;
}

export interface RankingPreviewItem {
  id: string;
  title: string;
  sku: string;
  signals: Record<RankingCriterion["id"], number>;
}

export interface RelevanceRankingPanelProps {
  indexName?: string;
  initialCriteria?: RankingCriterion[];
  sampleHits?: RankingPreviewItem[];
  onApply?: (criteria: RankingCriterion[], options: RankingRuleToggles) => void;
}

export interface RankingRuleToggles {
  pinExactSku: boolean;
  neuralRerank: boolean;
  zeroHitFallback: boolean;
}

const DEFAULT_CRITERIA: RankingCriterion[] = [
  {
    id: "exact",
    label: "Exact Phrase Match",
    description: "Boosts documents matching contiguous title or SKU tokens without edits.",
    weight: 88,
  },
  {
    id: "vector",
    label: "Semantic Vector Similarity",
    description: "Cosine similarity across 768-dim neural query embeddings.",
    weight: 76,
  },
  {
    id: "typo",
    label: "Typo Tolerance Distance",
    description: "Prioritizes zero-edit hits over 1-typo and 2-typo fuzzy candidates.",
    weight: 68,
  },
  {
    id: "conversion",
    label: "Click & Conversion Signal",
    description: "Rolling 14-day verified click-through performance per query cluster.",
    weight: 54,
  },
  {
    id: "freshness",
    label: "Index Freshness Boost",
    description: "Exponential recency decay favoring newly published catalog items.",
    weight: 42,
  },
];

const DEFAULT_SAMPLE_HITS: RankingPreviewItem[] = [
  {
    id: "rank-1",
    title: "Northstar Edge Router v4",
    sku: "NS-EDGE-400",
    signals: { exact: 0.98, vector: 0.84, typo: 0.96, conversion: 0.78, freshness: 0.72 },
  },
  {
    id: "rank-2",
    title: "Kestrel Neural Index Accelerator",
    sku: "KS-NEUR-910",
    signals: { exact: 0.79, vector: 0.99, typo: 0.90, conversion: 0.88, freshness: 0.95 },
  },
  {
    id: "rank-3",
    title: "Vesper Multi-Region Search Mesh",
    sku: "VS-MESH-220",
    signals: { exact: 0.85, vector: 0.91, typo: 0.88, conversion: 0.96, freshness: 0.81 },
  },
  {
    id: "rank-4",
    title: "Loomis Instant Facet Connector",
    sku: "LM-FCT-105",
    signals: { exact: 0.91, vector: 0.76, typo: 0.94, conversion: 0.69, freshness: 0.98 },
  },
];

/**
 * Searchly relevance & tie-breaking ranking tuner.
 * Allows keyboard-accessible priority reordering, weight calibration, rule toggles,
 * and live recalculation of composite relevance scores with .sr-score-fill bars.
 */
export function RelevanceRankingPanel({
  indexName = "northstar_catalog_prod",
  initialCriteria = DEFAULT_CRITERIA,
  sampleHits = DEFAULT_SAMPLE_HITS,
  onApply,
}: RelevanceRankingPanelProps) {
  const [criteria, setCriteria] = useState<RankingCriterion[]>(initialCriteria);
  const [toggles, setToggles] = useState<RankingRuleToggles>({
    pinExactSku: true,
    neuralRerank: true,
    zeroHitFallback: true,
  });
  const [savedNotice, setSavedNotice] = useState(false);

  const moveCriterion = (idx: number, direction: -1 | 1) => {
    const target = idx + direction;
    if (target < 0 || target >= criteria.length) return;
    setCriteria((prev) => {
      const next = [...prev];
      const [moved] = next.splice(idx, 1);
      next.splice(target, 0, moved);
      return next;
    });
    setSavedNotice(false);
  };

  const updateWeight = (id: RankingCriterion["id"], weight: number) => {
    setCriteria((prev) => prev.map((c) => (c.id === id ? { ...c, weight } : c)));
    setSavedNotice(false);
  };

  const rankedPreview = useMemo(() => {
    const totalWeight = criteria.reduce((sum, c, idx) => {
      const priorityMultiplier = 1 + (criteria.length - idx) * 0.08;
      const effective =
        c.id === "vector" && !toggles.neuralRerank ? 0 : c.weight * priorityMultiplier;
      return sum + effective;
    }, 0) || 1;

    return sampleHits
      .map((hit) => {
        const weightedSum = criteria.reduce((acc, c, idx) => {
          const priorityMultiplier = 1 + (criteria.length - idx) * 0.08;
          const effectiveWeight =
            c.id === "vector" && !toggles.neuralRerank ? 0 : c.weight * priorityMultiplier;
          return acc + hit.signals[c.id] * effectiveWeight;
        }, 0);
        const skuBoost = toggles.pinExactSku && hit.signals.exact > 0.95 ? 0.03 : 0;
        const score = Math.min(0.999, Number((weightedSum / totalWeight + skuBoost).toFixed(3)));
        return { ...hit, score };
      })
      .sort((a, b) => b.score - a.score);
  }, [criteria, sampleHits, toggles]);

  const handleApply = () => {
    onApply?.(criteria, toggles);
    setSavedNotice(true);
  };

  const handleReset = () => {
    setCriteria(initialCriteria);
    setToggles({ pinExactSku: true, neuralRerank: true, zeroHitFallback: true });
    setSavedNotice(false);
  };

  return (
    <section aria-label="Relevance and ranking formula tuner" className="sr-panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--sr-panel-inset)] px-4 py-3">
        <div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal
              className="h-4 w-4 text-[var(--highlight)]"
              weight="bold"
              aria-hidden="true"
            />
            <h2
              className="text-[16px] font-bold tracking-[-0.02em] text-[var(--foreground)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Relevance & Tie-Breaking Formula
            </h2>
          </div>
          <p className="sr-mono mt-0.5 text-[11px] text-[var(--muted-foreground)]">
            Target index: {indexName} · Live scoring simulation
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {savedNotice && <StatusBadge status="indexed" label="Formula Deployed" compact />}
          <button
            type="button"
            onClick={handleReset}
            className="sr-btn-outline px-3 py-1.5 text-[12px]"
          >
            <ArrowsClockwise className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="sr-btn-primary px-3.5 py-1.5 text-[12px]"
          >
            <CheckCircle className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
            <span>Apply to Index</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Criteria Priority & Weight Controls */}
        <div className="border-b border-[var(--border)] p-4 lg:border-r lg:border-b-0">
          <div className="mb-3 flex items-center justify-between sr-mono text-[10px] uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
            <span>Ranking Priority Stack</span>
            <span>Weight (0–100)</span>
          </div>

          <div className="space-y-2.5">
            {criteria.map((criterion, idx) => {
              const disabled = criterion.id === "vector" && !toggles.neuralRerank;
              return (
                <div
                  key={criterion.id}
                  className={`rounded-[var(--radius)] border border-[var(--border)] bg-[var(--sr-panel-inset)] p-3 transition-opacity ${
                    disabled ? "opacity-[var(--disabled-opacity)]" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <span className="sr-mono mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[var(--radius-xs)] bg-[var(--sr-blue-wash)] text-[11px] font-semibold text-[var(--sr-blue-link)]">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="text-[13px] font-semibold text-[var(--foreground)]">
                          {criterion.label}
                        </div>
                        <p className="mt-0.5 text-[11.5px] leading-[1.45] text-[var(--muted-foreground)]">
                          {criterion.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveCriterion(idx, -1)}
                        aria-label={`Move ${criterion.label} up in ranking priority`}
                        className="rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] p-1 text-[var(--muted-foreground)] hover:border-[var(--accent)] hover:text-[var(--foreground)] disabled:opacity-[var(--disabled-opacity)]"
                      >
                        <ArrowUp className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === criteria.length - 1}
                        onClick={() => moveCriterion(idx, 1)}
                        aria-label={`Move ${criterion.label} down in ranking priority`}
                        className="rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] p-1 text-[var(--muted-foreground)] hover:border-[var(--accent)] hover:text-[var(--foreground)] disabled:opacity-[var(--disabled-opacity)]"
                      >
                        <ArrowDown className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-center gap-3">
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={criterion.weight}
                      disabled={disabled}
                      onChange={(e) => updateWeight(criterion.id, Number(e.target.value))}
                      aria-label={`${criterion.label} weight`}
                      className="h-1.5 flex-1 rounded-full accent-[var(--primary)]"
                    />
                    <span className="sr-mono w-9 text-right text-[12px] font-semibold text-[var(--highlight)]">
                      {disabled ? "OFF" : criterion.weight}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Re-Sorted Preview & Rule Switches */}
        <div className="flex flex-col justify-between p-4">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="sr-mono inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
                <Sparkle className="h-3.5 w-3.5 text-[var(--sr-violet)]" weight="fill" aria-hidden="true" />
                Live Composite Order
              </span>
              <span className="sr-mono text-[10px] text-[var(--highlight)]">score 0.000–1.000</span>
            </div>

            <div className="space-y-2.5" aria-live="polite">
              {rankedPreview.map((item, rankIdx) => (
                <div
                  key={`${item.id}-${item.score}`}
                  className="sr-hit-cascade rounded-[var(--radius)] border border-[var(--border)] bg-[var(--sr-surface-raised)] p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="sr-mono text-[11px] font-semibold text-[var(--highlight)]">
                          #{rankIdx + 1}
                        </span>
                        <span className="truncate text-[13px] font-semibold text-[var(--foreground)]">
                          {item.title}
                        </span>
                      </div>
                      <span className="sr-mono text-[10.5px] text-[var(--muted-foreground)]">
                        {item.sku}
                      </span>
                    </div>
                    <span className="sr-mono shrink-0 text-[13px] font-semibold text-[var(--foreground)]">
                      {item.score.toFixed(3)}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--sr-panel-inset)]">
                    <div
                      className="sr-score-fill h-full rounded-full"
                      style={{
                        width: `${Math.round(item.score * 100)}%`,
                        backgroundColor: rankIdx === 0 ? "var(--highlight)" : "var(--accent)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-2 border-t border-[var(--border)] pt-4">
            <div className="sr-mono text-[10px] uppercase tracking-[0.09em] text-[var(--muted-foreground)]">
              Query Guardrails
            </div>
            {(
              [
                { key: "pinExactSku", label: "Pin exact SKU code matches to #1" },
                { key: "neuralRerank", label: "Enable hybrid neural vector reranking" },
                { key: "zeroHitFallback", label: "Relax optional words on zero hits" },
              ] as const
            ).map(({ key, label }) => (
              <label
                key={key}
                className="flex items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--sr-panel-inset)] px-3 py-2 text-[12px] text-[var(--foreground)]"
              >
                <span>{label}</span>
                <input
                  type="checkbox"
                  checked={toggles[key]}
                  onChange={(e) => {
                    setToggles((prev) => ({ ...prev, [key]: e.target.checked }));
                    setSavedNotice(false);
                  }}
                  className="h-4 w-4 rounded-[var(--radius-xs)] accent-[var(--primary)]"
                />
              </label>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
