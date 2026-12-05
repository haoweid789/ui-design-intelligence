"use client";

import { useMemo, useState } from "react";
import {
  Coffee,
  Drop,
  Flame,
  Leaf,
  Minus,
  Plus,
  ShoppingBag,
  Star,
} from "@phosphor-icons/react";

export type CupSize = "Tall" | "Grande" | "Venti";
export type MilkChoice = "Oat" | "Almond" | "Whole" | "Coconut";
export type ServeTemp = "Hot" | "Iced";

export interface CustomDrinkOrder {
  drinkName: string;
  size: CupSize;
  milk: MilkChoice;
  temp: ServeTemp;
  shots: number;
  price: number;
  calories: number;
  starsEarned: number;
}

export interface RoastMenuCustomizerProps {
  drinkName?: string;
  roastNotes?: string;
  basePrice?: number;
  baseCalories?: number;
  defaultMilk?: MilkChoice;
  showCalories?: boolean;
  onAddOrder?: (order: CustomDrinkOrder) => void;
}

const SIZE_OPTIONS: ReadonlyArray<{ size: CupSize; oz: string; priceDelta: number; calDelta: number }> = [
  { size: "Tall", oz: "12 oz", priceDelta: -0.5, calDelta: -50 },
  { size: "Grande", oz: "16 oz", priceDelta: 0, calDelta: 0 },
  { size: "Venti", oz: "20 oz", priceDelta: 0.75, calDelta: 70 },
];

const MILK_OPTIONS: ReadonlyArray<{ milk: MilkChoice; priceDelta: number; calDelta: number }> = [
  { milk: "Oat", priceDelta: 0.65, calDelta: 20 },
  { milk: "Almond", priceDelta: 0.65, calDelta: -30 },
  { milk: "Whole", priceDelta: 0, calDelta: 45 },
  { milk: "Coconut", priceDelta: 0.65, calDelta: -10 },
];

export function RoastMenuCustomizer({
  drinkName = "Arbor Oat Honey Latte",
  roastNotes = "Medium-roast espresso, toasted oat microfoam, wildflower honey drizzle",
  basePrice = 5.45,
  baseCalories = 190,
  defaultMilk = "Oat",
  showCalories = true,
  onAddOrder,
}: RoastMenuCustomizerProps) {
  const [size, setSize] = useState<CupSize>("Grande");
  const [milk, setMilk] = useState<MilkChoice>(defaultMilk);
  const [temp, setTemp] = useState<ServeTemp>("Hot");
  const [shots, setShots] = useState<number>(2);

  const computed = useMemo(() => {
    const sizeInfo = SIZE_OPTIONS.find((item) => item.size === size) ?? SIZE_OPTIONS[1];
    const milkInfo = MILK_OPTIONS.find((item) => item.milk === milk) ?? MILK_OPTIONS[0];
    const extraShots = Math.max(0, shots - 2);
    const price = Math.max(3.25, basePrice + sizeInfo.priceDelta + milkInfo.priceDelta + extraShots * 0.95);
    const calories = Math.max(15, baseCalories + sizeInfo.calDelta + milkInfo.calDelta + extraShots * 5);
    const starsEarned = Math.round(price * 2);
    return { price, calories, starsEarned };
  }, [baseCalories, basePrice, milk, shots, size]);

  function handleSubmit() {
    onAddOrder?.({
      drinkName,
      size,
      milk,
      temp,
      shots,
      price: computed.price,
      calories: computed.calories,
      starsEarned: computed.starsEarned,
    });
  }

  return (
    <section
      className="cf-card p-6 flex flex-col gap-5"
      aria-label={`Customize ${drinkName}`}
      style={{
        backgroundColor: "var(--card)",
        borderColor: "var(--border)",
        borderRadius: "var(--radius)",
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full mb-2"
            style={{
              backgroundColor: "var(--secondary)",
              color: "var(--secondary-foreground)",
            }}
          >
            <Leaf size={13} weight="bold" aria-hidden="true" />
            <span>Handcrafted Espresso</span>
          </span>
          <h2 className="text-xl font-bold tracking-tight" style={{ color: "var(--foreground)" }}>
            {drinkName}
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)" }}>
            {roastNotes}
          </p>
        </div>

        <div className="text-right">
          <div
            className="cf-mono text-2xl font-bold"
            aria-live="polite"
            style={{ color: "var(--accent)" }}
          >
            ${computed.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          {showCalories && (
            <div className="cf-mono text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
              {computed.calories} kcal · +{computed.starsEarned} ★
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-4">
        <div>
          <span className="block text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "var(--muted-foreground)" }}>
            Cup Size
          </span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Cup size">
            {SIZE_OPTIONS.map((opt) => {
              const active = opt.size === size;
              return (
                <button
                  key={opt.size}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSize(opt.size)}
                  className={`cf-btn-pill px-4 py-2 text-sm ${active ? "cf-pill-spring" : ""}`}
                  style={{
                    backgroundColor: active ? "var(--primary)" : "var(--muted)",
                    color: active ? "var(--primary-foreground)" : "var(--foreground)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <span>{opt.size}</span>
                  <span className="cf-mono text-xs opacity-80">{opt.oz}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "var(--muted-foreground)" }}>
            Milk & Plant Base
          </span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Milk choice">
            {MILK_OPTIONS.map((opt) => {
              const active = opt.milk === milk;
              return (
                <button
                  key={opt.milk}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMilk(opt.milk)}
                  className={`cf-btn-pill px-3.5 py-1.5 text-sm ${active ? "cf-pill-spring" : ""}`}
                  style={{
                    backgroundColor: active ? "var(--cf-surface-active)" : "var(--surface)",
                    color: active ? "var(--accent)" : "var(--foreground)",
                    border: active ? "1.5px solid var(--primary)" : "1px solid var(--border)",
                  }}
                >
                  {opt.milk}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-2" role="group" aria-label="Serving temperature">
            {(["Hot", "Iced"] as const).map((mode) => {
              const active = temp === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTemp(mode)}
                  className="cf-btn-pill px-3.5 py-1.5 text-xs"
                  style={{
                    backgroundColor: active ? "var(--cf-house-green)" : "var(--muted)",
                    color: active ? "var(--cf-ink-on-dark)" : "var(--foreground)",
                  }}
                >
                  {mode === "Hot" ? (
                    <Flame size={14} weight="bold" aria-hidden="true" />
                  ) : (
                    <Drop size={14} weight="bold" aria-hidden="true" />
                  )}
                  <span>{mode}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>
              Espresso Shots
            </span>
            <button
              type="button"
              aria-label="Decrease espresso shots"
              disabled={shots <= 1}
              onClick={() => setShots((prev) => Math.max(1, prev - 1))}
              className="cf-btn-pill cf-btn-outline w-8 h-8 disabled:opacity-40"
            >
              <Minus size={14} weight="bold" />
            </button>
            <span className="cf-mono font-bold text-sm w-5 text-center" aria-live="polite">
              {shots}
            </span>
            <button
              type="button"
              aria-label="Increase espresso shots"
              disabled={shots >= 4}
              onClick={() => setShots((prev) => Math.min(4, prev + 1))}
              className="cf-btn-pill cf-btn-outline w-8 h-8 disabled:opacity-40"
            >
              <Plus size={14} weight="bold" />
            </button>
          </div>
        </div>
      </div>

      <div
        className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="inline-flex items-center gap-1.5 text-xs font-medium" style={{ color: "var(--muted-foreground)" }}>
          <Coffee size={15} aria-hidden="true" />
          <span>
            {size} · {temp} · {milk} · {shots} {shots === 1 ? "shot" : "shots"}
          </span>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className="cf-btn-pill cf-btn-primary px-5 py-2.5 text-sm"
        >
          <ShoppingBag size={16} weight="bold" aria-hidden="true" />
          <span>Add to Pickup Bag</span>
          <span className="cf-mono text-xs inline-flex items-center gap-0.5 opacity-95">
            <Star size={12} weight="fill" aria-hidden="true" />+{computed.starsEarned}
          </span>
        </button>
      </div>
    </section>
  );
}
