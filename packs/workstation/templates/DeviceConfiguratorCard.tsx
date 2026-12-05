"use client";

import { useMemo, useState } from "react";
import {
  CaretRight,
  Check,
  Cpu,
  HardDrive,
  Lightning,
  Monitor,
  SpeakerHigh,
} from "@phosphor-icons/react";

export interface ConfigOption {
  id: string;
  label: string;
  detail: string;
  deltaUsd: number;
  deltaWatts: number;
  deltaDba: number;
  leadDays: number;
}

export interface DeviceConfiguratorCardProps {
  modelName?: string;
  basePriceUsd?: number;
  baseWatts?: number;
  baseDba?: number;
  currency?: "USD" | "EUR";
  showAcoustics?: boolean;
  onAddOrder?: (summary: {
    sku: string;
    totalPrice: number;
    watts: number;
    dba: number;
    specLine: string;
  }) => void;
}

const CPU_TIERS: readonly ConfigOption[] = [
  { id: "cpu-16", label: "16-Core Northstar Pro", detail: "4.8 GHz boost · 64 MB L3", deltaUsd: 0, deltaWatts: 0, deltaDba: 0, leadDays: 2 },
  { id: "cpu-32", label: "32-Core Northstar Ultra", detail: "5.2 GHz boost · 128 MB L3", deltaUsd: 950, deltaWatts: 85, deltaDba: 2.1, leadDays: 4 },
  { id: "cpu-64", label: "64-Core Helios Thread", detail: "5.4 GHz boost · 256 MB L3", deltaUsd: 2150, deltaWatts: 170, deltaDba: 3.8, leadDays: 7 },
];

const RAM_TIERS: readonly ConfigOption[] = [
  { id: "ram-64", label: "64 GB ECC DDR5", detail: "8-channel · 5600 MT/s", deltaUsd: 0, deltaWatts: 0, deltaDba: 0, leadDays: 0 },
  { id: "ram-128", label: "128 GB ECC DDR5", detail: "8-channel · 5600 MT/s", deltaUsd: 480, deltaWatts: 18, deltaDba: 0.2, leadDays: 0 },
  { id: "ram-256", label: "256 GB ECC DDR5", detail: "12-channel · 6000 MT/s", deltaUsd: 1240, deltaWatts: 36, deltaDba: 0.4, leadDays: 2 },
];

const STORAGE_TIERS: readonly ConfigOption[] = [
  { id: "nvme-2", label: "2 TB Gen5 NVMe", detail: "12.4 GB/s sequential read", deltaUsd: 0, deltaWatts: 0, deltaDba: 0, leadDays: 0 },
  { id: "nvme-4", label: "4 TB Gen5 NVMe RAID", detail: "14.1 GB/s dual-slot", deltaUsd: 360, deltaWatts: 10, deltaDba: 0, leadDays: 0 },
  { id: "nvme-8", label: "8 TB Studio Array", detail: "Dual 4 TB enterprise TLC", deltaUsd: 890, deltaWatts: 22, deltaDba: 0.2, leadDays: 1 },
];

const DISPLAY_TIERS: readonly ConfigOption[] = [
  { id: "disp-matte", label: "32-in 6K Reference Matte", detail: "Anti-glare etched · 99% DCI-P3", deltaUsd: 0, deltaWatts: 0, deltaDba: 0, leadDays: 0 },
  { id: "disp-oled", label: "32-in 6K Tandem OLED", detail: "1,600 nits HDR · 120 Hz", deltaUsd: 620, deltaWatts: 28, deltaDba: 0, leadDays: 2 },
];

export function DeviceConfiguratorCard({
  modelName = "Workstation Tower M4",
  basePriceUsd = 3490,
  baseWatts = 340,
  baseDba = 22.4,
  currency = "USD",
  showAcoustics = true,
  onAddOrder,
}: DeviceConfiguratorCardProps) {
  const [cpuId, setCpuId] = useState<string>(CPU_TIERS[1].id);
  const [ramId, setRamId] = useState<string>(RAM_TIERS[1].id);
  const [storageId, setStorageId] = useState<string>(STORAGE_TIERS[1].id);
  const [displayId, setDisplayId] = useState<string>(DISPLAY_TIERS[0].id);

  const selected = useMemo(() => {
    const cpu = CPU_TIERS.find((item) => item.id === cpuId) ?? CPU_TIERS[0];
    const ram = RAM_TIERS.find((item) => item.id === ramId) ?? RAM_TIERS[0];
    const storage = STORAGE_TIERS.find((item) => item.id === storageId) ?? STORAGE_TIERS[0];
    const display = DISPLAY_TIERS.find((item) => item.id === displayId) ?? DISPLAY_TIERS[0];
    const rawUsd = basePriceUsd + cpu.deltaUsd + ram.deltaUsd + storage.deltaUsd + display.deltaUsd;
    const fxRate = currency === "EUR" ? 0.92 : 1;
    const totalPrice = Math.round(rawUsd * fxRate);
    const watts = baseWatts + cpu.deltaWatts + ram.deltaWatts + storage.deltaWatts + display.deltaWatts;
    const dba = Number((baseDba + cpu.deltaDba + ram.deltaDba + storage.deltaDba + display.deltaDba).toFixed(1));
    const leadDays = 2 + Math.max(cpu.leadDays, ram.leadDays, storage.leadDays, display.leadDays);
    return { cpu, ram, storage, display, totalPrice, watts, dba, leadDays };
  }, [baseDba, basePriceUsd, baseWatts, cpuId, currency, displayId, ramId, storageId]);

  const symbol = currency === "EUR" ? "€" : "$";
  const sku = `WS-${selected.cpu.id.slice(-2)}C-${selected.ram.id.slice(-3)}G-${selected.storage.id.slice(-1)}T`;

  return (
    <section
      aria-label={`${modelName} hardware configurator`}
      className="ws-device-card p-6 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius)]"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--primary)]">
            Build-to-Order Spec
          </p>
          <h3 className="ws-display mt-1 text-2xl font-semibold text-[var(--foreground)]">
            {modelName}
          </h3>
          <p className="mt-1 font-mono text-xs text-[var(--muted-foreground)]">
            SKU {sku} · Ships in {selected.leadDays} business days
          </p>
        </div>

        <div className="text-right">
          <div
            key={selected.totalPrice}
            className="ws-tabular ws-price-settle ws-display text-3xl font-semibold text-[var(--foreground)]"
          >
            {symbol}
            {selected.totalPrice.toLocaleString("en-US")}
          </div>
          <div className="mt-1 flex flex-wrap items-center justify-end gap-3 font-mono text-xs text-[var(--muted-foreground)]">
            <span className="ws-tabular inline-flex items-center gap-1">
              <Lightning size={13} weight="bold" aria-hidden="true" />
              {selected.watts.toLocaleString("en-US")} W peak
            </span>
            {showAcoustics ? (
              <span className="ws-tabular inline-flex items-center gap-1">
                <SpeakerHigh size={13} weight="bold" aria-hidden="true" />
                {selected.dba} dBA
              </span>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <TierSelector
          title="Compute Silicon"
          icon={<Cpu size={15} weight="bold" aria-hidden="true" />}
          options={CPU_TIERS}
          value={cpuId}
          onChange={setCpuId}
          symbol={symbol}
          fxRate={currency === "EUR" ? 0.92 : 1}
        />
        <TierSelector
          title="Unified ECC Memory"
          icon={<HardDrive size={15} weight="bold" aria-hidden="true" />}
          options={RAM_TIERS}
          value={ramId}
          onChange={setRamId}
          symbol={symbol}
          fxRate={currency === "EUR" ? 0.92 : 1}
        />
        <TierSelector
          title="NVMe Studio Storage"
          icon={<HardDrive size={15} weight="bold" aria-hidden="true" />}
          options={STORAGE_TIERS}
          value={storageId}
          onChange={setStorageId}
          symbol={symbol}
          fxRate={currency === "EUR" ? 0.92 : 1}
        />
        <TierSelector
          title="Reference Display"
          icon={<Monitor size={15} weight="bold" aria-hidden="true" />}
          options={DISPLAY_TIERS}
          value={displayId}
          onChange={setDisplayId}
          symbol={symbol}
          fxRate={currency === "EUR" ? 0.92 : 1}
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
        <p className="text-xs text-[var(--muted-foreground)]">
          Includes 3-year on-site thermal warranty and zero-dead-pixel calibration certificate.
        </p>
        <button
          type="button"
          onClick={() =>
            onAddOrder?.({
              sku,
              totalPrice: selected.totalPrice,
              watts: selected.watts,
              dba: selected.dba,
              specLine: `${selected.cpu.label} · ${selected.ram.label} · ${selected.storage.label} · ${selected.display.label}`,
            })
          }
          className="ws-chevron-cta inline-flex h-11 items-center gap-2 rounded-full bg-[var(--primary)] px-6 text-sm font-semibold text-[var(--primary-foreground)] shadow-[var(--ws-shadow-pill)] transition-opacity hover:opacity-95 cursor-pointer"
        >
          <span>Reserve Configuration</span>
          <CaretRight size={15} weight="bold" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

interface TierSelectorProps {
  title: string;
  icon: React.ReactNode;
  options: readonly ConfigOption[];
  value: string;
  onChange: (id: string) => void;
  symbol: string;
  fxRate: number;
}

function TierSelector({
  title,
  icon,
  options,
  value,
  onChange,
  symbol,
  fxRate,
}: TierSelectorProps) {
  return (
    <fieldset className="space-y-2">
      <legend className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
        {icon}
        {title}
      </legend>
      <div className="space-y-2">
        {options.map((opt) => {
          const active = opt.id === value;
          const converted = Math.round(opt.deltaUsd * fxRate);
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(opt.id)}
              className={`flex w-full items-center justify-between gap-3 rounded-[var(--radius)] border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                active
                  ? "border-[var(--primary)] bg-[var(--ws-signal-wash)]"
                  : "border-[var(--border)] bg-[var(--background)] hover:border-[var(--ws-border-strong)]"
              }`}
            >
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 text-sm font-semibold text-[var(--foreground)]">
                  {active ? (
                    <Check size={14} weight="bold" className="text-[var(--primary)]" aria-hidden="true" />
                  ) : null}
                  {opt.label}
                </span>
                <span className="block text-xs text-[var(--muted-foreground)]">{opt.detail}</span>
              </span>
              <span className="ws-tabular shrink-0 font-mono text-xs font-semibold text-[var(--foreground)]">
                {converted === 0 ? "Included" : `+${symbol}${converted.toLocaleString("en-US")}`}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
