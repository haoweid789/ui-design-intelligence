"use client";

export interface SparklineProps {
  data: readonly number[];
  label: string;
  series?: 1 | 2 | 3 | 4 | 5;
  width?: number;
  height?: number;
  unit?: string;
}

export function Sparkline({
  data,
  label,
  series = 1,
  width = 160,
  height = 44,
  unit = "",
}: SparklineProps) {
  const safe = data.length >= 2 ? data : [0, 0];
  const min = Math.min(...safe);
  const max = Math.max(...safe);
  const span = max - min || 1;
  const padX = 6;
  const padY = 6;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const points = safe
    .map((val, idx) => {
      const x = padX + (idx / (safe.length - 1)) * innerW;
      const y = padY + innerH - ((val - min) / span) * innerH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const latest = safe[safe.length - 1];
  const lastX = padX + innerW;
  const lastY = padY + innerH - ((latest - min) / span) * innerH;
  const strokeVar = `var(--chart-${series})`;

  return (
    <figure className="inline-flex flex-col gap-1 m-0">
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${label}: latest ${latest.toLocaleString("en-US")}${unit}, range ${min.toLocaleString("en-US")} to ${max.toLocaleString("en-US")}${unit}`}
        className="overflow-visible"
      >
        <line
          x1={padX}
          y1={height - padY}
          x2={width - padX}
          y2={height - padY}
          stroke="var(--chart-grid)"
          strokeWidth="1"
        />
        <polyline
          fill="none"
          stroke={strokeVar}
          strokeWidth="2.25"
          strokeLinecap="butt"
          strokeLinejoin="miter"
          points={points}
        />
        <rect x={lastX - 3} y={lastY - 3} width="6" height="6" rx="1" fill={strokeVar} />
      </svg>
      <figcaption className="sr-only">
        {label}: minimum {min.toLocaleString("en-US")}
        {unit}, maximum {max.toLocaleString("en-US")}
        {unit}, latest {latest.toLocaleString("en-US")}
        {unit}.
      </figcaption>
    </figure>
  );
}
