export type SparklineSeries = 1 | 2 | 3 | 4 | 5;

export interface SparklineProps {
  data: number[];
  label?: string;
  unit?: string;
  height?: number;
  series?: SparklineSeries;
  showBaseline?: boolean;
}

const SERIES_TOKEN: Record<SparklineSeries, string> = {
  1: "var(--chart-1)",
  2: "var(--chart-2)",
  3: "var(--chart-3)",
  4: "var(--chart-4)",
  5: "var(--chart-5)",
};

/**
 * Agentops collision-free 5-series SVG tool-call latency sparkline.
 * Reserves a dedicated top band for opaque rx="4" pill callouts so text
 * never collides with gridlines or strokes, plus ships an sr-only data table.
 */
export function Sparkline({
  data,
  label = "Tool-call latency sparkline",
  unit = "ms",
  height = 84,
  series = 1,
  showBaseline = true,
}: SparklineProps) {
  if (data.length < 2) return null;

  const width = 320;
  const padLeft = 36;
  const padRight = 10;
  const padTop = 28;
  const padBottom = 14;
  const plotW = width - padLeft - padRight;
  const plotH = Math.max(24, height - padTop - padBottom);

  const min = Math.min(...data);
  const max = Math.max(...data);
  const latest = data[data.length - 1];
  const avg = data.reduce((acc, val) => acc + val, 0) / data.length;
  const span = max - min || 1;
  const strokeToken = SERIES_TOKEN[series];

  const coords = data.map((value, idx) => {
    const x = padLeft + (idx / (data.length - 1)) * plotW;
    const y = padTop + plotH - ((value - min) / span) * plotH;
    return { x, y };
  });

  const polylinePoints = coords.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ");
  const areaPoints = `${padLeft},${padTop + plotH} ${polylinePoints} ${padLeft + plotW},${padTop + plotH}`;
  const last = coords[coords.length - 1];

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${label}: min ${min} ${unit}, max ${max} ${unit}, latest ${latest} ${unit}`}
        className="w-full overflow-visible"
        style={{ height }}
      >
        {showBaseline && (
          <>
            <line
              x1={padLeft}
              y1={padTop}
              x2={padLeft + plotW}
              y2={padTop}
              stroke="var(--chart-grid)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <line
              x1={padLeft}
              y1={padTop + plotH / 2}
              x2={padLeft + plotW}
              y2={padTop + plotH / 2}
              stroke="var(--chart-grid)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <line
              x1={padLeft}
              y1={padTop + plotH}
              x2={padLeft + plotW}
              y2={padTop + plotH}
              stroke="var(--chart-grid)"
              strokeWidth="1"
            />
          </>
        )}

        {/* Left Y-axis ticks */}
        <text
          x={padLeft - 6}
          y={padTop + 3}
          textAnchor="end"
          fontSize="9"
          fill="var(--chart-axis)"
          className="ao-mono"
        >
          {max}
        </text>
        <text
          x={padLeft - 6}
          y={padTop + plotH + 3}
          textAnchor="end"
          fontSize="9"
          fill="var(--chart-axis)"
          className="ao-mono"
        >
          {min}
        </text>

        {/* Dedicated top band opaque rx="4" annotation pills (zero line collision) */}
        <g transform="translate(36, 3)">
          <rect
            x="0"
            y="0"
            width="86"
            height="17"
            rx="4"
            fill="var(--surface)"
            stroke="var(--border)"
            strokeWidth="1"
          />
          <text x="8" y="12" fontSize="9.5" fill="var(--highlight)" className="ao-mono" fontWeight="600">
            avg {Math.round(avg)} {unit}
          </text>
        </g>

        <g transform="translate(222, 3)">
          <rect
            x="0"
            y="0"
            width="88"
            height="17"
            rx="4"
            fill="var(--surface)"
            stroke="var(--border)"
            strokeWidth="1"
          />
          <text x="8" y="12" fontSize="9.5" fill="var(--foreground)" className="ao-mono" fontWeight="600">
            last {latest} {unit}
          </text>
        </g>

        <polygon points={areaPoints} fill={strokeToken} fillOpacity="0.16" />
        <polyline
          fill="none"
          stroke={strokeToken}
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={polylinePoints}
        />
        <circle cx={last.x} cy={last.y} r="3.2" fill={strokeToken} />
      </svg>

      <table className="sr-only">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">Minimum</th>
            <th scope="col">Average</th>
            <th scope="col">Maximum</th>
            <th scope="col">Latest</th>
            <th scope="col">Samples</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{`${min} ${unit}`}</td>
            <td>{`${avg.toFixed(1)} ${unit}`}</td>
            <td>{`${max} ${unit}`}</td>
            <td>{`${latest} ${unit}`}</td>
            <td>{data.length}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
