import React, { useState } from 'react';

export interface WardGridItem {
  id: string;
  name: string;
  zone: 'West' | 'South' | 'Central' | 'East' | 'North';
  activeCount: number;
  criticalCount: number;
  slaPercent: number;
}

interface WardHeatmapGridProps {
  wards?: WardGridItem[];
  onSelectWard?: (wardId: string) => void;
  selectedWardId?: string;
}

const DEFAULT_WARDS: WardGridItem[] = [
  { id: 'AREA-KOTHRUD', name: 'Kothrud', zone: 'West', activeCount: 14, criticalCount: 3, slaPercent: 92 },
  { id: 'AREA-BIBVEWADI', name: 'Bibvewadi', zone: 'South', activeCount: 9, criticalCount: 2, slaPercent: 96 },
  { id: 'AREA-KATRAJ', name: 'Katraj', zone: 'South', activeCount: 12, criticalCount: 4, slaPercent: 88 },
  { id: 'AREA-HADAPSAR', name: 'Hadapsar', zone: 'East', activeCount: 15, criticalCount: 3, slaPercent: 90 },
  { id: 'AREA-SHIVAJINAGAR', name: 'Shivajinagar', zone: 'Central', activeCount: 8, criticalCount: 1, slaPercent: 98 },
  { id: 'AREA-AUNDH', name: 'Aundh - Baner', zone: 'West', activeCount: 7, criticalCount: 1, slaPercent: 94 },
  { id: 'AREA-KASBA', name: 'Kasba - Vishrambaug', zone: 'Central', activeCount: 11, criticalCount: 2, slaPercent: 91 },
  { id: 'AREA-DHANKAWADI', name: 'Dhankawadi - Sahakar', zone: 'South', activeCount: 10, criticalCount: 2, slaPercent: 93 },
];

export const WardHeatmapGrid: React.FC<WardHeatmapGridProps> = ({
  wards = DEFAULT_WARDS,
  onSelectWard,
  selectedWardId
}) => {
  const [hoveredWard, setHoveredWard] = useState<WardGridItem | null>(null);

  // Intensity color based on active count and critical load
  const getIntensityStyle = (w: WardGridItem) => {
    if (w.criticalCount >= 3) {
      return 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900 text-red-900 dark:text-red-200';
    }
    if (w.activeCount >= 12) {
      return 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200';
    }
    if (w.activeCount >= 8) {
      return 'bg-blue-50/70 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900 text-blue-900 dark:text-blue-200';
    }
    return 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200';
  };

  return (
    <div className="w-full space-y-3 select-none">
      <div className="flex items-center justify-between text-xs pb-1 border-b border-slate-100 dark:border-slate-800">
        <span className="font-semibold text-slate-700 dark:text-slate-300">
          Pune Ward Grievance Intensity
        </span>
        <div className="flex items-center gap-3 text-[11px] text-slate-500 font-mono">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-xs bg-slate-200 dark:bg-slate-700" /> Low
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-xs bg-blue-400" /> Moderate
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-xs bg-amber-500" /> High
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-xs bg-red-500" /> Critical P1
          </span>
        </div>
      </div>

      {/* Grid of Wards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {wards.map((ward) => {
          const isSelected = selectedWardId === ward.id;
          const style = getIntensityStyle(ward);

          return (
            <div
              key={ward.id}
              onClick={() => onSelectWard?.(ward.id)}
              onMouseEnter={() => setHoveredWard(ward)}
              onMouseLeave={() => setHoveredWard(null)}
              className={`p-3 rounded-xl border transition-all duration-150 cursor-pointer ${style} ${
                isSelected ? 'ring-2 ring-[#0f2942] dark:ring-blue-400 shadow-sm' : 'hover:shadow-xs'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-xs leading-tight truncate">{ward.name}</h4>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                    {ward.zone} Zone
                  </span>
                </div>
                {ward.criticalCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded bg-red-600 text-white font-mono font-bold text-[10px] shrink-0" title="Critical P1 grievances">
                    {ward.criticalCount} P1
                  </span>
                )}
              </div>

              <div className="mt-2.5 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-xs">
                <div>
                  <span className="font-mono font-bold text-sm">{ward.activeCount}</span>
                  <span className="text-[10px] text-slate-500 ml-1">active</span>
                </div>
                <div className="text-right">
                  <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 text-xs">
                    {ward.slaPercent}%
                  </span>
                  <span className="text-[10px] text-slate-500 block leading-none">SLA</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {hoveredWard && (
        <div className="p-2.5 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900 dark:text-white">{hoveredWard.name} Ward Detail:</span>
            <span className="text-slate-600 dark:text-slate-300 font-mono">
              {hoveredWard.activeCount} active ({hoveredWard.criticalCount} critical), {hoveredWard.slaPercent}% 48h SLA compliance
            </span>
          </div>
          <span className="text-[11px] text-blue-700 dark:text-blue-400 font-medium">Click to filter queue →</span>
        </div>
      )}
    </div>
  );
};
