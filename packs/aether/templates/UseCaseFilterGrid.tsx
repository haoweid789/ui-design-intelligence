"use client";

import { useMemo, useState } from "react";
import {
  ArrowsLeftRight,
  Code,
  Database,
  MagnifyingGlass,
  ShieldCheck,
  Sparkle,
  Stack,
} from "@phosphor-icons/react";

export interface UseCaseItem {
  id: string;
  title: string;
  role: string;
  topic: string;
  description: string;
  tags: string[];
  icon: typeof Code;
}

const USE_CASES: UseCaseItem[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    role: "Developer & Engineering",
    topic: "Frontend & UI",
    description:
      "Connects directly to live headless browser previews so agents inspect, verify, and ship responsive interfaces.",
    tags: ["Frontend & UI", "Verification"],
    icon: Code,
  },
  {
    id: "fullstack",
    title: "Full-Stack Development",
    role: "Developer & Engineering",
    topic: "Backend & Full-Stack",
    description:
      "Refactor across API routes, schema migrations, and UI surfaces with structured verification plans.",
    tags: ["Backend & Full-Stack", "Architecture"],
    icon: Stack,
  },
  {
    id: "migrations",
    title: "Legacy & Codebase Migrations",
    role: "Developer & Engineering",
    topic: "Testing & Verification",
    description:
      "Plan multi-file refactors while preserving type safety and validating stacked pull requests.",
    tags: ["Migrations", "Testing & Verification"],
    icon: ArrowsLeftRight,
  },
  {
    id: "analytics",
    title: "Data, SQL & Telemetry",
    role: "Science & Research",
    topic: "Data & Analytics",
    description:
      "Author parameterized SQL queries, validate schema drift, and chart tabular experiment metrics.",
    tags: ["Data & Analytics", "SQL"],
    icon: Database,
  },
  {
    id: "security",
    title: "Security & Policy Gates",
    role: "Developer & Engineering",
    topic: "Testing & Verification",
    description:
      "Audit auth boundaries, dependency advisories, and deterministic sandbox rules before deploy.",
    tags: ["Security", "Verification"],
    icon: ShieldCheck,
  },
  {
    id: "design-systems",
    title: "Design Token Synthesis",
    role: "Product & Design",
    topic: "Frontend & UI",
    description:
      "Compile semantic CSS custom properties, dark mode parity, and accessible component kits automatically.",
    tags: ["Frontend & UI", "Design Systems"],
    icon: Sparkle,
  },
];

const TOPICS = [
  "Frontend & UI",
  "Backend & Full-Stack",
  "Testing & Verification",
  "Data & Analytics",
];

export function UseCaseFilterGrid() {
  const [query, setQuery] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return USE_CASES.filter((item) => {
      const topicMatch = selectedTopics.length === 0 || selectedTopics.includes(item.topic);
      const queryMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return topicMatch && queryMatch;
    });
  }, [query, selectedTopics]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
      <aside className="h-fit rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-5">
        <div className="flex items-center justify-between">
          <span className="ae-mono text-[11px] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
            Filter by
          </span>
          {selectedTopics.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedTopics([])}
              className="cursor-pointer text-[12px] font-medium text-[var(--accent)] hover:underline"
            >
              Reset
            </button>
          )}
        </div>

        <div className="mt-4 space-y-2.5">
          <div className="text-[13px] font-medium text-[var(--foreground)]">Topics</div>
          {TOPICS.map((topic) => {
            const count = USE_CASES.filter((u) => u.topic === topic).length;
            const checked = selectedTopics.includes(topic);
            return (
              <label
                key={topic}
                className="flex cursor-pointer items-center justify-between gap-2 rounded-xl px-2 py-1.5 text-[13px] text-[var(--foreground)] hover:bg-[var(--secondary)]"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleTopic(topic)}
                    className="h-4 w-4 rounded accent-[var(--accent)]"
                  />
                  <span>{topic}</span>
                </span>
                <span className="ae-mono text-[12px] text-[var(--muted-foreground)]">{count}</span>
              </label>
            );
          })}
        </div>
      </aside>

      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <MagnifyingGlass
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search use cases..."
              aria-label="Search use cases"
              className="w-full rounded-full border border-[var(--border)] bg-[var(--card)] py-2.5 pl-11 pr-4 text-[14px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <span aria-live="polite" className="ae-mono text-[12.5px] text-[var(--muted-foreground)]">
            Showing {filtered.length} of {USE_CASES.length} workflows
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-[24px] border border-[var(--border)] bg-[var(--card)] p-10 text-center">
            <p className="text-[15px] font-medium text-[var(--foreground)]">
              No matching workflows found
            </p>
            <p className="mt-1 text-[13.5px] text-[var(--muted-foreground)]">
              Clear your topic selection or adjust your search query.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedTopics([]);
              }}
              className="ae-pill mt-4 cursor-pointer bg-[var(--primary)] px-4 py-2 text-[13px] font-medium text-[var(--primary-foreground)]"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.id} className="ae-card flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[12px] text-[var(--muted-foreground)]">
                      <Icon className="h-4 w-4 text-[var(--foreground)]" aria-hidden="true" />
                      <span>{item.role}</span>
                    </div>
                    <h3 className="mt-4 text-[19px] font-medium tracking-[-0.015em] text-[var(--foreground)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[var(--muted-foreground)]">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[var(--secondary)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--muted-foreground)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
