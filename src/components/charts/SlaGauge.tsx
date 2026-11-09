import React from 'react';

interface SlaGaugeProps {
  percentage?: number;
  target?: number;
  avgHours?: number;
}

export const SlaGauge: React.FC<SlaGaugeProps> = ({
  percentage = 94.2,
  target = 90.0,
  avgHours = 24.5
}) => {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const isMeetingTarget = percentage >= target;

  return (
    <div className="flex items-center gap-4 select-none">
      <div className="relative w-24 h-24 shrink-0">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="transparent"
            stroke="currentColor"
            className="text-slate-100 dark:text-slate-800"
            strokeWidth="9"
          />
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="transparent"
            stroke={isMeetingTarget ? '#16a34a' : '#d97706'}
            strokeWidth="9"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-500"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-mono font-bold text-base text-slate-900 dark:text-white leading-none">
            {percentage}%
          </span>
          <span className="text-[9px] text-slate-500 font-medium uppercase mt-0.5">SLA</span>
        </div>
      </div>

      <div className="space-y-1 text-xs">
        <div className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${isMeetingTarget ? 'bg-emerald-600' : 'bg-amber-600'}`} />
          <span className="font-bold text-slate-900 dark:text-white">
            {isMeetingTarget ? 'Exceeding Civic Benchmark' : 'Below Target'}
          </span>
        </div>
        <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
          Municipal charter mandates resolution within 48 hours for standard civic defects.
        </p>
        <div className="pt-1 flex items-center gap-3 text-[11px] font-mono text-slate-600 dark:text-slate-400">
          <span>Target: <strong>{target}%</strong></span>
          <span>•</span>
          <span>Avg Time: <strong className="text-slate-800 dark:text-slate-200">{avgHours}h</strong></span>
        </div>
      </div>
    </div>
  );
};
