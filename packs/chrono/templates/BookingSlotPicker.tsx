"use client";

import { useState } from "react";
import { CalendarCheck, CheckCircle, Clock, Globe, VideoCamera } from "@phosphor-icons/react";

const DAYS = [9, 10, 11, 12, 13, 16, 17, 18, 19, 20];
const SLOTS_12H = ["09:30 AM", "10:30 AM", "01:00 PM", "03:30 PM"];
const SLOTS_24H = ["09:30", "10:30", "13:00", "15:30"];
const TIMEZONES = ["Asia/Ho_Chi_Minh", "America/New_York", "Europe/London", "UTC"];

/**
 * Chrono 3-pane scheduling widget with host metadata, monthly date grid,
 * 12h/24h time format toggle, timezone selector, and instant booking confirmation.
 */
export function BookingSlotPicker() {
  const [selectedDay, setSelectedDay] = useState(11);
  const [format24h, setFormat24h] = useState(false);
  const [slotIndex, setSlotIndex] = useState(1);
  const [timezone, setTimezone] = useState(TIMEZONES[0]);
  const [confirmed, setConfirmed] = useState(false);

  const slots = format24h ? SLOTS_24H : SLOTS_12H;
  const selectedSlot = slots[slotIndex] ?? slots[0];

  return (
    <section
      aria-label="3-Pane Booking Slot Picker"
      className="grid grid-cols-1 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-[var(--cr-shadow-card)] lg:grid-cols-[240px_1fr_220px]"
    >
      {/* Host metadata pane */}
      <div className="space-y-3 border-b border-[var(--border)] bg-[var(--surface)] p-5 lg:border-r lg:border-b-0">
        <div className="text-xs font-medium text-[var(--muted-foreground)]">Northstar Product</div>
        <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--foreground)]">Architecture Sync</h3>
        <div className="space-y-2 text-xs text-[var(--muted-foreground)]">
          <div className="flex items-center gap-2 font-mono tabular-nums">
            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>30 min</span>
          </div>
          <div className="flex items-center gap-2">
            <VideoCamera className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Chrono Video</span>
          </div>
          <label className="flex items-center gap-2">
            <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <select
              aria-label="Booking timezone"
              value={timezone}
              onChange={(e) => {
                setTimezone(e.target.value);
                setConfirmed(false);
              }}
              className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] px-2 py-1 font-mono text-[11px] text-[var(--foreground)] focus:border-[var(--primary)] focus:outline-none cursor-pointer"
            >
              {TIMEZONES.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Calendar day grid */}
      <div className="border-b border-[var(--border)] p-5 lg:border-r lg:border-b-0">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[var(--foreground)]">December 2026</span>
          <div
            role="group"
            aria-label="Time format"
            className="inline-flex rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-0.5 font-mono text-[10px]"
          >
            <button
              type="button"
              aria-pressed={!format24h}
              onClick={() => {
                setFormat24h(false);
                setConfirmed(false);
              }}
              className={`rounded-[var(--radius-sm)] px-2 py-0.5 transition-colors cursor-pointer ${
                !format24h
                  ? "bg-[var(--primary)] font-semibold text-[var(--primary-foreground)]"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              12h
            </button>
            <button
              type="button"
              aria-pressed={format24h}
              onClick={() => {
                setFormat24h(true);
                setConfirmed(false);
              }}
              className={`rounded-[var(--radius-sm)] px-2 py-0.5 transition-colors cursor-pointer ${
                format24h
                  ? "bg-[var(--primary)] font-semibold text-[var(--primary-foreground)]"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              24h
            </button>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {DAYS.map((day) => {
            const isSelected = selectedDay === day;
            return (
              <button
                key={day}
                type="button"
                aria-pressed={isSelected}
                aria-label={`December ${day}, 2026`}
                onClick={() => {
                  setSelectedDay(day);
                  setConfirmed(false);
                }}
                className={`rounded-[var(--radius)] border py-2.5 font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent)] font-semibold text-[var(--accent-foreground)] shadow-[var(--cr-inset-bevel)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--foreground)]"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      {/* Slot picker */}
      <div className="flex flex-col justify-between space-y-3 p-5">
        <div className="space-y-2">
          <div className="font-mono text-[11px] font-medium tabular-nums text-[var(--muted-foreground)]">
            Dec {selectedDay} · Available
          </div>
          {slots.map((slot, idx) => {
            const isSelected = slotIndex === idx;
            return (
              <button
                key={slot}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setSlotIndex(idx);
                  setConfirmed(false);
                }}
                className={`w-full rounded-[var(--radius)] border py-2 font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--surface)] font-semibold text-[var(--foreground)]"
                    : "border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--surface)]"
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          <button
            type="button"
            onClick={() => setConfirmed(true)}
            className="cr-btn-primary inline-flex w-full items-center justify-center gap-1.5 rounded-[var(--radius)] bg-[var(--primary)] py-2 text-xs font-semibold text-[var(--primary-foreground)] shadow-[var(--cr-inset-bevel)] cursor-pointer"
          >
            <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{confirmed ? `Booked Dec ${selectedDay}` : "Confirm Slot"}</span>
          </button>

          {confirmed && (
            <div
              role="status"
              aria-live="polite"
              className="cr-slot-pop flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--highlight-wash)] px-2.5 py-1.5 font-mono text-[10.5px] tabular-nums text-[var(--booked-ink)]"
            >
              <CheckCircle className="h-3.5 w-3.5 shrink-0" weight="fill" aria-hidden="true" />
              <span className="truncate">Confirmed for Dec {selectedDay}, {selectedSlot}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
