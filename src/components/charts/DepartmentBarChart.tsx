import React, { useState } from 'react';

export interface DepartmentMetric {
  id: string;
  name: string;
  shortName: string;
  total: number;
  active: number;
  resolved: number;
  avgHours: number;
}

interface DepartmentBarChartProps {
  departments?: DepartmentMetric[];
}

const DEFAULT_DEPTS: DepartmentMetric[] = [
  { id: 'DEPT-ROADS', name: 'Roads & Infrastructure', shortName: 'Roads', total: 42, active: 11, resolved: 31, avgHours: 32 },
  { id: 'DEPT-WASTE', name: 'Solid Waste Management', shortName: 'Waste', total: 36, active: 8, resolved: 28, avgHours: 18 },
  { id: 'DEPT-WATER', name: 'Water Supply & Drainage', shortName: 'Water', total: 29, active: 7, resolved: 22, avgHours: 26 },
  { id: 'DEPT-ELEC', name: 'Electrical & Lighting', shortName: 'Electrical', total: 24, active: 4, resolved: 20, avgHours: 14 },
  { id: 'DEPT-HEALTH', name: 'Public Health & Sanitation', shortName: 'Health', total: 18, active: 3, resolved: 15, avgHours: 22 },
];

export const DepartmentBarChart: React.FC<DepartmentBarChartProps> = ({
  departments = DEFAULT_DEPTS
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const maxTotal = Math.max(...departments.map(d => d.total), 1);

  return (
    <div className="w-full space-y-3 select-none">
      <div className="flex items-center justify-between text-xs pb-1 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#0f2942] dark:bg-blue-400"></span>
            <span className="text-slate-600 dark:text-slate-400">Active Queue</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600 dark:bg-emerald-500"></span>
            <span className="text-slate-600 dark:text-slate-400">Resolved</span>
          </div>
        </div>
        <span className="text-[11px] text-slate-500 font-mono">Workload & Clearance</span>
      </div>

      <div className="space-y-3">
        {departments.map((dept) => {
          const isHovered = hoveredId === dept.id;
          const activePct = (dept.active / maxTotal) * 100;
          const resolvedPct = (dept.resolved / maxTotal) * 100;
          const clearanceRate = dept.total > 0 ? Math.round((dept.resolved / dept.total) * 100) : 0;

          return (
            <div
              key={dept.id}
              className={`p-2 rounded-lg transition-all duration-150 cursor-pointer ${
                isHovered
                  ? 'bg-slate-100/90 dark:bg-slate-800/80 shadow-2xs'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
              }`}
              onMouseEnter={() => setHoveredId(dept.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-semibold text-slate-900 dark:text-white truncate max-w-[200px]">
                  {dept.name}
                </span>
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span className="text-slate-600 dark:text-slate-400">
                    <strong className="text-[#0f2942] dark:text-blue-300">{dept.active}</strong> active / {dept.total} total
                  </span>
                  <span className="px-1.5 py-0.2 rounded bg-slate-200/80 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-[10px]">
                    {clearanceRate}% clear
                  </span>
                </div>
              </div>

              {/* Stacked Comparative Bar */}
              <div className="w-full h-3.5 bg-slate-200/70 dark:bg-slate-800 rounded-md overflow-hidden flex border border-slate-300/60 dark:border-slate-700/60">
                {/* Active Bar */}
                <div
                  style={{ width: `${activePct}%` }}
                  className="bg-[#0f2942] dark:bg-blue-600 h-full transition-all duration-300 flex items-center justify-center text-[9px] font-mono text-white/90"
                  title={`Active: ${dept.active}`}
                />
                {/* Resolved Bar */}
                <div
                  style={{ width: `${resolvedPct}%` }}
                  className="bg-emerald-600 dark:bg-emerald-500 h-full transition-all duration-300 flex items-center justify-center text-[9px] font-mono text-white/90 border-l border-white/20"
                  title={`Resolved: ${dept.resolved}`}
                />
              </div>

              {/* Subtext info on hover or always minimal */}
              <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                <span>Avg SLA: <strong className="text-slate-700 dark:text-slate-300 font-mono">{dept.avgHours} hrs</strong></span>
                <span>Squad SLA Target: &lt;48 hrs</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
