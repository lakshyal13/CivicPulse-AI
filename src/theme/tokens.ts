/**
 * CivicPulse AI Institutional Design System Tokens
 * Intelligent Civic Grievance & Ward Operations System
 * 
 * Strict palette:
 * - Primary: Deep Government Navy (#0f2942)
 * - Secondary / Tech Accent: Government Teal (#0d9488)
 * - Success: Institutional Emerald (#16a34a)
 * - Warning: Institutional Amber (#d97706)
 * - Critical / Error: Institutional Crimson (#dc2626)
 * - Neutrals: Slate and Pure White
 */

export const THEME_COLORS = {
  // Institutional Navy
  primary: {
    DEFAULT: '#0f2942',
    hover: '#16385a',
    active: '#0a1c2e',
    light: '#f0f4f8',
    border: '#cbd5e1',
    text: '#ffffff',
  },
  // Government Tech Teal
  accent: {
    DEFAULT: '#0d9488',
    hover: '#0f766e',
    light: '#f0fdfa',
    border: '#99f6e4',
    text: '#ffffff',
  },
  // Status Colors
  success: {
    DEFAULT: '#16a34a',
    hover: '#15803d',
    light: '#f0fdf4',
    border: '#bbf7d0',
    text: '#14532d',
  },
  warning: {
    DEFAULT: '#d97706',
    hover: '#b45309',
    light: '#fffbeb',
    border: '#fde68a',
    text: '#78350f',
  },
  critical: {
    DEFAULT: '#dc2626',
    hover: '#b91c1c',
    light: '#fef2f2',
    border: '#fecaca',
    text: '#7f1d1d',
  },
  info: {
    DEFAULT: '#0284c7',
    hover: '#0369a1',
    light: '#f0f9ff',
    border: '#bae6fd',
    text: '#0c4a6e',
  },
  // Neutral Slate
  slate: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    950: '#020617',
  }
} as const;

export const PRIORITY_CONFIG = {
  CRITICAL: {
    label: 'Critical',
    code: 'P1',
    badgeClass: 'bg-red-50 text-red-800 border-red-200 dark:bg-red-950/40 dark:text-red-300 dark:border-red-900',
    dotColor: '#dc2626',
    barColor: '#dc2626',
    description: 'Immediate public hazard / severe arterial block',
  },
  HIGH: {
    label: 'High',
    code: 'P2',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900',
    dotColor: '#ea580c',
    barColor: '#ea580c',
    description: 'Major defect causing civic disruption',
  },
  MEDIUM: {
    label: 'Medium',
    code: 'P3',
    badgeClass: 'bg-yellow-50 text-yellow-900 border-yellow-200 dark:bg-yellow-950/40 dark:text-yellow-300 dark:border-yellow-900',
    dotColor: '#d97706',
    barColor: '#d97706',
    description: 'Routine maintenance required within SLA',
  },
  LOW: {
    label: 'Low',
    code: 'P4',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    dotColor: '#64748b',
    barColor: '#64748b',
    description: 'Minor non-hazardous aesthetic issue',
  },
} as const;

export const STATUS_CONFIG = {
  SUBMITTED: {
    label: 'Received',
    step: 1,
    badgeClass: 'bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    color: '#64748b',
  },
  VERIFIED: {
    label: 'AI Verified',
    step: 2,
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/40 dark:text-teal-300 dark:border-teal-900',
    color: '#0d9488',
  },
  ASSIGNED: {
    label: 'Assigned',
    step: 3,
    badgeClass: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-900',
    color: '#0284c7',
  },
  IN_PROGRESS: {
    label: 'In Progress',
    step: 4,
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900',
    color: '#d97706',
  },
  RESOLVED: {
    label: 'Resolved',
    step: 5,
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900',
    color: '#16a34a',
  },
  CLOSED: {
    label: 'Closed',
    step: 5,
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700',
    color: '#475569',
  },
} as const;

export const CHART_THEME = {
  linePrimary: '#0f2942',
  lineSecondary: '#0d9488',
  lineResolved: '#16a34a',
  areaPrimary: 'rgba(15, 41, 66, 0.08)',
  areaSecondary: 'rgba(13, 148, 136, 0.12)',
  areaResolved: 'rgba(22, 163, 74, 0.10)',
  gridLine: '#e2e8f0',
  gridLineDark: '#334155',
  axisText: '#64748b',
  axisTextDark: '#94a3b8',
  tooltipBg: '#0f172a',
  tooltipBorder: '#334155',
};
