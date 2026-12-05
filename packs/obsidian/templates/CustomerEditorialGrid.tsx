"use client";

import { useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";

const CATEGORIES = ["Featured", "SaaS", "AI", "Fintech", "Enterprise"] as const;

const STORIES = [
  {
    id: "northstar",
    brand: "Northstar",
    category: "Fintech",
    title: "The triage workflow behind 75% of Northstar merged PRs",
    action: "Watch video",
    stageClass:
      "bg-[linear-gradient(135deg,var(--muted),var(--card))] text-[var(--foreground)]",
  },
  {
    id: "meridian",
    brand: "Meridian",
    category: "AI",
    title: "Why Meridian scaled engineering planning to 3,000 seats",
    action: "Read story",
    stageClass:
      "bg-[linear-gradient(135deg,var(--primary),var(--ob-silver))] text-[var(--primary-foreground)]",
  },
  {
    id: "vertex",
    brand: "Vertex",
    category: "Enterprise",
    title: "Vertex's shift to agent-assisted cycle planning",
    action: "Watch video",
    stageClass:
      "bg-[linear-gradient(135deg,var(--secondary),var(--background))] text-[var(--foreground)]",
  },
  {
    id: "canopy",
    brand: "Canopy",
    category: "SaaS",
    title: "How Canopy cut weekly triage overhead by 60%",
    action: "Read story",
    stageClass:
      "bg-[linear-gradient(135deg,var(--accent),var(--ob-highlight))] text-[var(--accent-foreground)]",
  },
] as const;

/**
 * Filterable editorial customer grid with 16:9 token-driven stages
 * and .ob-arrow-cta chevron slide.
 */
export function CustomerEditorialGrid() {
  const [selected, setSelected] = useState<(typeof CATEGORIES)[number]>("Featured");

  const visible =
    selected === "Featured" ? STORIES : STORIES.filter((s) => s.category === selected);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-4 text-xs" role="tablist" aria-label="Case study categories">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={selected === cat}
            onClick={() => setSelected(cat)}
            className={`transition-colors cursor-pointer ${
              selected === cat
                ? "font-medium text-[var(--foreground)]"
                : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((story) => (
          <article key={story.id} className="group space-y-3">
            <div
              className={`ob-stage-glow flex aspect-[16/9] items-center justify-center overflow-hidden rounded-[8px] border border-[var(--border)] transition-transform duration-300 group-hover:scale-[1.015] ${story.stageClass}`}
              style={{ transitionTimingFunction: "var(--ease-snap)" }}
            >
              <span className="text-xl font-medium tracking-[-0.02em]">{story.brand}</span>
            </div>
            <h4 className="text-sm font-medium leading-snug text-[var(--foreground)]">
              {story.title}
            </h4>
            <span className="ob-arrow-cta inline-flex items-center gap-1 text-xs text-[var(--muted-foreground)] group-hover:text-[var(--foreground)]">
              <span>{story.action}</span>
              <ArrowRight className="ob-chevron h-3 w-3" weight="regular" />
            </span>
          </article>
        ))}
      </div>
    </div>
  );
}
