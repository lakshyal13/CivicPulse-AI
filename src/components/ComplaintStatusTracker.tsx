import React from 'react';
import { Check, Clock, ShieldCheck, MapPin, Wrench, CheckCircle2 } from 'lucide-react';
import { ComplaintStatus } from '../types';

interface ComplaintStatusTrackerProps {
  status: ComplaintStatus;
  createdAt: string;
  assignedOfficerName?: string;
  wardName?: string;
}

interface StepItem {
  key: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
}

export const ComplaintStatusTracker: React.FC<ComplaintStatusTrackerProps> = ({
  status,
  createdAt,
  assignedOfficerName,
  wardName
}) => {
  const getStepNumber = (s: ComplaintStatus) => {
    switch (s) {
      case 'SUBMITTED':
        return 1;
      case 'UNDER_REVIEW':
        return 2;
      case 'ASSIGNED':
        return 3;
      case 'IN_PROGRESS':
        return 4;
      case 'RESOLVED':
      case 'CLOSED':
        return 5;
      default:
        return 1;
    }
  };

  const currentStep = getStepNumber(status);

  const steps: StepItem[] = [
    {
      key: '1',
      label: 'Reported',
      sublabel: new Date(createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' }),
      icon: <Check className="w-3.5 h-3.5" />,
    },
    {
      key: '2',
      label: 'AI & GIS Verified',
      sublabel: wardName ? `${wardName}` : 'Pune Ward GIS',
      icon: <ShieldCheck className="w-3.5 h-3.5" />,
    },
    {
      key: '3',
      label: 'Dispatched',
      sublabel: assignedOfficerName ? assignedOfficerName.split(' ')[0] : 'Squad Assigned',
      icon: <Wrench className="w-3.5 h-3.5" />,
    },
    {
      key: '4',
      label: 'On-Site Fix',
      sublabel: status === 'IN_PROGRESS' ? 'Work underway' : 'Pending crew',
      icon: <Clock className="w-3.5 h-3.5" />,
    },
    {
      key: '5',
      label: 'Resolved',
      sublabel: status === 'RESOLVED' || status === 'CLOSED' ? 'Inspection verified' : 'Final sign-off',
      icon: <CheckCircle2 className="w-3.5 h-3.5" />,
    },
  ];

  return (
    <div className="w-full py-2 select-none">
      <div className="relative flex items-center justify-between">
        {/* Connecting Progress Track Line */}
        <div className="absolute top-4 left-4 right-4 h-0.5 bg-slate-200 dark:bg-slate-700 -z-0">
          <div
            className="h-full bg-[#0f2942] dark:bg-blue-500 transition-all duration-300"
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
          />
        </div>

        {/* Step Nodes */}
        {steps.map((step, idx) => {
          const stepNum = idx + 1;
          const isCompleted = stepNum < currentStep;
          const isCurrent = stepNum === currentStep;

          return (
            <div key={step.key} className="flex flex-col items-center relative z-10">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200 shadow-2xs ${
                  isCompleted
                    ? 'bg-[#0f2942] dark:bg-blue-600 text-white'
                    : isCurrent
                    ? 'bg-[#0f2942] text-white ring-4 ring-[#0f2942]/20 dark:bg-blue-500 dark:ring-blue-400/20'
                    : 'bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 text-slate-400 dark:text-slate-500'
                }`}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : stepNum}
              </div>

              <div className="text-center mt-1.5 max-w-[70px]">
                <span
                  className={`text-[11px] block font-semibold leading-tight ${
                    isCurrent
                      ? 'text-[#0f2942] dark:text-blue-400'
                      : isCompleted
                      ? 'text-slate-800 dark:text-slate-200'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {step.label}
                </span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 block truncate mt-0.5">
                  {step.sublabel}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
