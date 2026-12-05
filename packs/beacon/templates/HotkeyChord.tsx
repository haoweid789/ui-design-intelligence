export interface HotkeyChordProps {
  keys: string[];
  pressed?: boolean;
  className?: string;
}

/**
 * Tactile physical keycap chord built with semantic CSS tokens for full Dark & Light parity.
 */
export function HotkeyChord({ keys, pressed = false, className = "" }: HotkeyChordProps) {
  return (
    <span className={`inline-flex items-center gap-1 ${className}`}>
      {keys.map((keyLabel, idx) => (
        <kbd
          key={`${keyLabel}-${idx}`}
          className={`inline-flex min-w-[22px] h-[22px] items-center justify-center rounded-[5px] border border-[var(--input)] bg-[var(--bc-kbd-bg)] px-1.5 font-mono text-[10.5px] text-[var(--bc-kbd-ink)] shadow-[var(--bc-kbd-shadow)] transition-transform duration-150 active:translate-y-px active:scale-95 ${
            pressed ? "bc-keycap-snap" : ""
          }`}
        >
          {keyLabel}
        </kbd>
      ))}
    </span>
  );
}
