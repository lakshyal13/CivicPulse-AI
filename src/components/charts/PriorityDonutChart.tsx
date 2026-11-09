import React, { useState } from 'react';

interface PrioritySlice {
  tier: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  label: string;
  count: number;
  color: string;
  darkColor: string;
}

interface PriorityDonutChartProps {
  counts?: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  size?: number;
}

export const PriorityDonutChart: React.FC<PriorityDonutChartProps> = ({
  counts = { critical: 6, high: 14, medium: 22, low: 18 },
  size = 180,
}) => {
  const [hoveredTier, setHoveredTier] = useState<string | null>(null);

  const slices: PrioritySlice[] = [
    { tier: 'CRITICAL', label: 'Critical (P1)', count: counts.critical, color: '#dc2626', darkColor: '#ef4444' },
    { tier: 'HIGH', label: 'High (P2)', count: counts.high, color: '#ea580c', darkColor: '#f97316' },
    { tier: 'MEDIUM', label: 'Medium (P3)', count: counts.medium, color: '#d97706', darkColor: '#f59e0b' },
    { tier: 'LOW', label: 'Low (P4)', count: counts.low, color: '#64748b', darkColor: '#94a3b8' },
  ];

  const total = slices.reduce((acc, s) => acc + s.count, 0);

  // SVG parameters
  const strokeWidth = 24;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  let accumulatedPercent = 0;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-5 select-none">
      {/* SVG Donut */}
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90 overflow-visible">
          {/* Base background circle */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="transparent"
            stroke="currentColor"
            className="text-slate-100 dark:text-slate-800"
            strokeWidth={strokeWidth}
          />

          {slices.map((slice) => {
            if (total === 0 || slice.count === 0) return null;
            const percent = slice.count / total;
            const strokeDashoffset = circumference - accumulatedPercent * circumference;
            const strokeDasharray = `${percent * circumference} ${circumference}`;
            const isHovered = hoveredTier === slice.tier;

            accumulatedPercent += percent;

            return (
              <circle
                key={slice.tier}
                cx={center}
                cy={center}
                r={radius}
                fill="transparent"
                stroke={slice.color}
                strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-200 cursor-pointer"
                onMouseEnter={() => setHoveredTier(slice.tier)}
                onMouseLeave={() => setHoveredTier(null)}
              />
            );
          })}
        </svg>

        {/* Center Metric */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="text-2xl font-bold font-mono text-slate-900 dark:text-white leading-none">
            {hoveredTier
              ? slices.find(s => s.tier === hoveredTier)?.count
              : total}
          </span>
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider mt-0.5">
            {hoveredTier
              ? slices.find(s => s.tier === hoveredTier)?.label.split(' ')[0]
              : 'Grievances'}
          </span>
        </div>
      </div>

      {/* Legend & Breakdown */}
      <div className="flex-1 w-full space-y-2 text-xs">
        {slices.map((slice) => {
          const pct = total > 0 ? Math.round((slice.count / total) * 100) : 0;
          const isHovered = hoveredTier === slice.tier;

          return (
            <div
              key={slice.tier}
              onMouseEnter={() => setHoveredTier(slice.tier)}
              onMouseLeave={() => setHoveredTier(null)}
              className={`p-1.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                isHovered ? 'bg-slate-100 dark:bg-slate-800' : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: slice.color }}
                />
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {slice.label}
                </span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px]">
                <span className="text-slate-900 dark:text-white font-bold">{slice.count}</span>
                <span className="text-slate-400">({pct}%)</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
