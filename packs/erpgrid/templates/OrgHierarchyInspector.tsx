"use client";

import { useState } from "react";
import { Buildings, CaretDown, CaretRight, TreeStructure } from "@phosphor-icons/react";

export interface CostCenterUnit {
  code: string;
  name: string;
  controller: string;
  spentUsd: number;
  budgetUsd: number;
}

export interface EntityBranch {
  id: string;
  name: string;
  region: string;
  closeReadinessPct: number;
  units: CostCenterUnit[];
}

export interface OrgHierarchyInspectorProps {
  entities: EntityBranch[];
  initialExpandedId?: string;
}

/**
 * Erpgrid multi-entity organizational hierarchy & cost-center budget utilization tree.
 */
export function OrgHierarchyInspector({
  entities,
  initialExpandedId,
}: OrgHierarchyInspectorProps) {
  const [expanded, setExpanded] = useState<string[]>(
    initialExpandedId ? [initialExpandedId] : entities[0] ? [entities[0].id] : [],
  );

  function toggleBranch(id: string) {
    setExpanded((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  return (
    <div className="ep-frame overflow-hidden">
      <div
        className="flex items-center justify-between border-b px-4 py-3"
        style={{
          backgroundColor: "var(--ep-panel-inset)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
          <TreeStructure size={15} style={{ color: "var(--primary)" }} aria-hidden="true" />
          <span>Legal Entity &amp; Cost-Center Hierarchy</span>
        </div>
        <span className="ep-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
          {entities.length} Entities
        </span>
      </div>

      <div className="divide-y" style={{ borderColor: "var(--border)" }}>
        {entities.map((entity) => {
          const isOpen = expanded.includes(entity.id);
          return (
            <div key={entity.id} style={{ borderColor: "var(--border)" }}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleBranch(entity.id)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors"
                style={{
                  backgroundColor: isOpen ? "var(--ep-surface-hover)" : "transparent",
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {isOpen ? (
                    <CaretDown size={13} weight="bold" style={{ color: "var(--primary)" }} aria-hidden="true" />
                  ) : (
                    <CaretRight size={13} weight="bold" style={{ color: "var(--muted-foreground)" }} aria-hidden="true" />
                  )}
                  <Buildings size={15} style={{ color: "var(--primary)" }} aria-hidden="true" />
                  <span className="truncate text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                    {entity.name}
                  </span>
                  <span className="ep-mono text-[11px]" style={{ color: "var(--muted-foreground)" }}>
                    {entity.region}
                  </span>
                </div>

                <span
                  className="ep-mono rounded-[var(--radius-xs)] border px-2 py-0.5 text-[11px] font-medium"
                  style={{
                    borderColor: "var(--ep-cobalt-border)",
                    backgroundColor: "var(--ep-cobalt-wash)",
                    color: "var(--primary)",
                  }}
                >
                  Close {entity.closeReadinessPct}%
                </span>
              </button>

              {isOpen && (
                <div className="space-y-3 px-4 py-3.5" style={{ backgroundColor: "var(--surface)" }}>
                  {entity.units.map((unit) => {
                    const pct = Math.min(100, Math.round((unit.spentUsd / unit.budgetUsd) * 100));
                    const high = pct >= 95;
                    return (
                      <div key={unit.code} className="space-y-1.5 pl-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="ep-mono font-medium" style={{ color: "var(--primary)" }}>
                              {unit.code}
                            </span>
                            <span className="font-medium" style={{ color: "var(--foreground)" }}>
                              {unit.name}
                            </span>
                            <span style={{ color: "var(--muted-foreground)" }}>
                              · {unit.controller}
                            </span>
                          </div>
                          <span className="ep-mono font-medium" style={{ color: high ? "var(--destructive)" : "var(--foreground)" }}>
                            ${unit.spentUsd.toLocaleString("en-US")} / ${unit.budgetUsd.toLocaleString("en-US")} ({pct}%)
                          </span>
                        </div>
                        <div
                          className="h-2 w-full overflow-hidden rounded-[var(--radius-xs)]"
                          style={{ backgroundColor: "var(--ep-panel-inset)" }}
                          aria-hidden="true"
                        >
                          <div
                            className="h-full transition-all duration-200"
                            style={{
                              width: `${pct}%`,
                              backgroundColor: high ? "var(--destructive)" : "var(--chart-1)",
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
