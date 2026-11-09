import React, { useState } from 'react';

interface DataPoint {
  date: string;
  inflow: number;
  resolved: number;
}

interface TrendLineChartProps {
  data?: DataPoint[];
  height?: number;
}

const DEFAULT_DATA: DataPoint[] = [
  { date: 'Mon', inflow: 14, resolved: 11 },
  { date: 'Tue', inflow: 18, resolved: 15 },
  { date: 'Wed', inflow: 22, resolved: 19 },
  { date: 'Thu', inflow: 19, resolved: 21 },
  { date: 'Fri', inflow: 27, resolved: 24 },
  { date: 'Sat', inflow: 16, resolved: 18 },
  { date: 'Sun', inflow: 12, resolved: 14 },
];

export const TrendLineChart: React.FC<TrendLineChartProps> = ({
  data = DEFAULT_DATA,
  height = 200,
}) => {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const paddingLeft = 36;
  const paddingRight = 16;
  const paddingTop = 20;
  const paddingBottom = 30;
  const width = 500; // viewBox units

  const maxVal = Math.max(...data.map(d => Math.max(d.inflow, d.resolved)), 10) * 1.15;
  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const getX = (index: number) => paddingLeft + (index / (data.length - 1)) * chartWidth;
  const getY = (val: number) => paddingTop + chartHeight - (val / maxVal) * chartHeight;

  // Build smooth bezier path
  const createSmoothPath = (points: { x: number; y: number }[]) => {
    if (points.length === 0) return '';
    let path = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = i > 0 ? points[i - 1] : points[i];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = i < points.length - 2 ? points[i + 2] : p2;

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
    }
    return path;
  };

  const inflowPoints = data.map((d, i) => ({ x: getX(i), y: getY(d.inflow) }));
  const resolvedPoints = data.map((d, i) => ({ x: getX(i), y: getY(d.resolved) }));

  const inflowPath = createSmoothPath(inflowPoints);
  const resolvedPath = createSmoothPath(resolvedPoints);

  const inflowArea = `${inflowPath} L ${inflowPoints[inflowPoints.length - 1].x} ${getY(0)} L ${inflowPoints[0].x} ${getY(0)} Z`;
  const resolvedArea = `${resolvedPath} L ${resolvedPoints[resolvedPoints.length - 1].x} ${getY(0)} L ${resolvedPoints[0].x} ${getY(0)} Z`;

  // Grid tick intervals
  const yTicks = [0, Math.round(maxVal / 2), Math.round(maxVal)];

  return (
    <div className="w-full select-none">
      <div className="flex items-center justify-between mb-2 text-xs">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#0f2942] dark:bg-blue-400"></span>
            <span className="text-slate-700 dark:text-slate-300 font-medium">New Grievances</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#16a34a] dark:bg-emerald-400"></span>
            <span className="text-slate-700 dark:text-slate-300 font-medium">Resolved by Squads</span>
          </div>
        </div>
        {hoverIndex !== null && (
          <div className="text-[11px] font-mono text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
            <span className="font-semibold">{data[hoverIndex].date}:</span>{' '}
            <span className="text-[#0f2942] dark:text-blue-300 font-bold">+{data[hoverIndex].inflow}</span> received,{' '}
            <span className="text-emerald-700 dark:text-emerald-300 font-bold">✓{data[hoverIndex].resolved}</span> resolved
          </div>
        )}
      </div>

      <div className="relative">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible"
          onMouseLeave={() => setHoverIndex(null)}
        >
          <defs>
            <linearGradient id="inflowGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f2942" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#0f2942" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="resolvedGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#16a34a" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#16a34a" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {yTicks.map((tick, i) => (
            <g key={i}>
              <line
                x1={paddingLeft}
                y1={getY(tick)}
                x2={width - paddingRight}
                y2={getY(tick)}
                stroke="currentColor"
                strokeDasharray="3 3"
                className="text-slate-200 dark:text-slate-800"
                strokeWidth="1"
              />
              <text
                x={paddingLeft - 8}
                y={getY(tick) + 3}
                textAnchor="end"
                className="fill-slate-400 dark:fill-slate-500 text-[10px] font-mono"
              >
                {tick}
              </text>
            </g>
          ))}

          {/* Area Fills */}
          <path d={inflowArea} fill="url(#inflowGrad)" />
          <path d={resolvedArea} fill="url(#resolvedGrad)" />

          {/* Lines */}
          <path
            d={inflowPath}
            fill="none"
            stroke="#0f2942"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="dark:stroke-blue-400 transition-all duration-300"
          />
          <path
            d={resolvedPath}
            fill="none"
            stroke="#16a34a"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="dark:stroke-emerald-400 transition-all duration-300"
          />

          {/* X Axis Labels */}
          {data.map((d, i) => (
            <text
              key={i}
              x={getX(i)}
              y={height - 8}
              textAnchor="middle"
              className={`text-[10px] font-mono transition-colors ${
                hoverIndex === i
                  ? 'fill-slate-900 dark:fill-white font-bold'
                  : 'fill-slate-500 dark:fill-slate-400'
              }`}
            >
              {d.date}
            </text>
          ))}

          {/* Hover interaction targets */}
          {data.map((d, i) => {
            const x = getX(i);
            const isHovered = hoverIndex === i;

            return (
              <g key={i}>
                {/* Vertical guide line on hover */}
                {isHovered && (
                  <line
                    x1={x}
                    y1={paddingTop}
                    x2={x}
                    y2={height - paddingBottom}
                    stroke="currentColor"
                    className="text-slate-400 dark:text-slate-600"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                )}

                {/* Data point dots */}
                <circle
                  cx={x}
                  cy={getY(d.inflow)}
                  r={isHovered ? 4.5 : 3}
                  className="fill-white dark:fill-slate-900 stroke-[#0f2942] dark:stroke-blue-400 transition-all duration-150"
                  strokeWidth="2"
                />
                <circle
                  cx={x}
                  cy={getY(d.resolved)}
                  r={isHovered ? 4.5 : 3}
                  className="fill-white dark:fill-slate-900 stroke-[#16a34a] dark:stroke-emerald-400 transition-all duration-150"
                  strokeWidth="2"
                />

                {/* Invisible hover trigger */}
                <rect
                  x={x - (chartWidth / (data.length - 1)) / 2}
                  y={paddingTop}
                  width={chartWidth / (data.length - 1)}
                  height={chartHeight}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoverIndex(i)}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
