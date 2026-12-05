"use client";

import { useMemo, useState } from "react";
import { FloppyDisk, GameController, Star } from "@phosphor-icons/react";

export interface CartridgeRecord {
  id: string;
  serial: string;
  title: string;
  genre: "Racing" | "RPG" | "Tactics" | "Arcade";
  blocks: number;
  players: string;
  score: number;
  synopsis: string;
}

export interface BevelCartridgeGridProps {
  cartridges: readonly CartridgeRecord[];
  savedIds: readonly string[];
  onToggleSave: (id: string) => void;
  defaultGenre?: "All" | CartridgeRecord["genre"];
}

const GENRES = ["All", "Racing", "RPG", "Tactics", "Arcade"] as const;

export function BevelCartridgeGrid({
  cartridges,
  savedIds,
  onToggleSave,
  defaultGenre = "All",
}: BevelCartridgeGridProps) {
  const [genre, setGenre] = useState<(typeof GENRES)[number]>(defaultGenre);
  const [selectedId, setSelectedId] = useState<string>(cartridges[0]?.id ?? "");

  const visible = useMemo(
    () => (genre === "All" ? cartridges : cartridges.filter((c) => c.genre === genre)),
    [cartridges, genre],
  );

  const selected = visible.find((c) => c.id === selectedId) ?? visible[0] ?? cartridges[0];

  return (
    <section className="grid gap-4" aria-label="Cartridge library">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Genre filter">
          {GENRES.map((g) => {
            const active = genre === g;
            return (
              <button
                key={g}
                type="button"
                aria-pressed={active}
                onClick={() => setGenre(g)}
                className="c1-btn-bevel px-3 py-1.5 text-xs uppercase"
                style={{
                  backgroundColor: active ? "var(--primary)" : "var(--surface)",
                  color: active ? "var(--primary-foreground)" : "var(--foreground)",
                  border: "1px solid var(--border)",
                }}
              >
                {g}
              </button>
            );
          })}
        </div>
        <span className="c1-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
          {visible.length} ROMS INDEXED
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {visible.map((cart) => {
            const active = selected?.id === cart.id;
            const saved = savedIds.includes(cart.id);
            return (
              <button
                key={cart.id}
                type="button"
                onClick={() => setSelectedId(cart.id)}
                className="c1-bevel-panel p-4 text-left flex flex-col gap-2"
                style={{
                  borderColor: active ? "var(--primary)" : "var(--border)",
                  backgroundColor: active ? "var(--c1-surface-active)" : "var(--surface)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="c1-mono text-[11px] font-bold" style={{ color: "var(--highlight)" }}>
                    {cart.serial}
                  </span>
                  <span
                    className="c1-mono text-[11px] font-bold px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: saved ? "var(--c1-emerald-wash)" : "var(--c1-panel-inset)",
                      color: saved ? "var(--success)" : "var(--muted-foreground)",
                    }}
                  >
                    {saved ? "SAVED" : `${cart.blocks} BLK`}
                  </span>
                </div>
                <div className="c1-display text-xl font-bold">{cart.title}</div>
                <div className="flex items-center justify-between text-xs c1-mono" style={{ color: "var(--muted-foreground)" }}>
                  <span>{cart.genre} · {cart.players}</span>
                  <span className="inline-flex items-center gap-1" style={{ color: "var(--c1-amber-led)" }}>
                    <Star size={12} weight="fill" aria-hidden="true" />
                    {cart.score.toFixed(1)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {selected && (
          <aside className="c1-bevel-panel p-5 flex flex-col gap-4 c1-slot-enter" key={selected.id}>
            <div className="flex items-center justify-between gap-2">
              <span className="c1-mono text-xs font-bold" style={{ color: "var(--c1-amber-led)" }}>
                SLOT BAY · {selected.serial}
              </span>
              <GameController size={18} weight="bold" style={{ color: "var(--highlight)" }} aria-hidden="true" />
            </div>
            <div>
              <h3 className="c1-display text-2xl font-extrabold">{selected.title}</h3>
              <p className="text-xs mt-1.5" style={{ color: "var(--muted-foreground)" }}>
                {selected.synopsis}
              </p>
            </div>
            <div
              className="grid grid-cols-3 gap-2 p-3 rounded border c1-mono text-center"
              style={{ backgroundColor: "var(--c1-panel-inset)", borderColor: "var(--border)" }}
            >
              <div>
                <div className="text-[10px]" style={{ color: "var(--muted-foreground)" }}>BLOCKS</div>
                <div className="text-sm font-bold">{selected.blocks} BLK</div>
              </div>
              <div>
                <div className="text-[10px]" style={{ color: "var(--muted-foreground)" }}>PLAYERS</div>
                <div className="text-sm font-bold">{selected.players}</div>
              </div>
              <div>
                <div className="text-[10px]" style={{ color: "var(--muted-foreground)" }}>SCORE</div>
                <div className="text-sm font-bold" style={{ color: "var(--c1-amber-led)" }}>
                  {selected.score.toFixed(1)}
                </div>
              </div>
            </div>
            <button
              type="button"
              aria-pressed={savedIds.includes(selected.id)}
              onClick={() => onToggleSave(selected.id)}
              className={`c1-btn-bevel px-4 py-2.5 text-xs uppercase ${
                savedIds.includes(selected.id) ? "" : "c1-btn-primary"
              }`.trim()}
              style={
                savedIds.includes(selected.id)
                  ? {
                      backgroundColor: "var(--c1-panel-inset)",
                      color: "var(--foreground)",
                      border: "1px solid var(--c1-amber-border)",
                    }
                  : undefined
              }
            >
              <FloppyDisk size={15} weight="bold" aria-hidden="true" />
              <span>
                {savedIds.includes(selected.id) ? "Eject From Memory Card" : "Save to Memory Card"}
              </span>
            </button>
          </aside>
        )}
      </div>
    </section>
  );
}
