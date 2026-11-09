import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Building2, 
  Camera, 
  Search, 
  MapPin, 
  Cpu, 
  CheckCircle2, 
  Layers, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  AlertTriangle,
  PhoneCall,
  Sparkles,
  ChevronRight,
  TrendingUp,
  FileCheck2
} from 'lucide-react';
import { PUNE_AREAS } from '../data/puneWards';

export const LandingPage: React.FC = () => {
  const { 
    startNewComplaint, 
    setActiveNav, 
    setTrackComplaintId, 
    complaints, 
    openAuthModal, 
    isAuthenticated 
  } = useApp();

  const [quickTrackInput, setQuickTrackInput] = useState('');

  const handleQuickTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickTrackInput.trim()) {
      setTrackComplaintId(quickTrackInput.trim().toUpperCase());
      setActiveNav('track');
    }
  };

  // Strictly real stats calculated directly from actual database records
  const totalReports = complaints.length;
  const activeReports = complaints.filter(c => c.status !== 'CLOSED' && c.status !== 'REJECTED').length;
  const resolvedReports = complaints.filter(c => c.status === 'RESOLVED' || c.status === 'CLOSED').length;
  const emergencyReports = complaints.filter(c => c.priorityScore?.tier === 'CRITICAL').length;

  return (
    <div className="flex-1 flex flex-col bg-slate-50 dark:bg-[#0b1320] text-slate-850 dark:text-slate-100 transition-colors">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0f2942] to-[#153454] text-white py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold backdrop-blur-xs">
            <ShieldCheck className="w-4 h-4 text-teal-400" />
            <span>AI-Powered Smart Civic Grievance Management System</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto">
            Smart Civic Redressal for <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-blue-200">Modern Communities</span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Report potholes, drainage overflows, hazardous streetlights, and waste accumulation. Real-time OpenStreetMap precision, AI-verified severity analysis, and transparent tracking to civic resolution.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <button
              onClick={startNewComplaint}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all cursor-pointer"
            >
              <Camera className="w-5 h-5 text-slate-950" />
              <span>Report an Issue Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActiveNav('track')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 active:bg-white/5 border border-white/20 text-white font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer backdrop-blur-xs"
            >
              <Search className="w-5 h-5 text-teal-300" />
              <span>Track Existing Ticket</span>
            </button>
          </div>

          {/* Quick Track Input Bar */}
          <div className="max-w-md mx-auto pt-4">
            <form onSubmit={handleQuickTrack} className="flex items-center bg-white dark:bg-slate-900 rounded-xl p-1.5 shadow-xl border border-white/20">
              <Search className="w-4 h-4 text-slate-400 ml-2.5" />
              <input
                type="text"
                value={quickTrackInput}
                onChange={(e) => setQuickTrackInput(e.target.value)}
                placeholder="Enter Complaint ID (e.g. CP-2026-004821)"
                className="w-full px-2.5 py-1.5 text-xs text-slate-850 dark:text-slate-100 placeholder-slate-400 focus:outline-none bg-transparent"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#0f2942] hover:bg-[#16385a] text-white rounded-lg text-xs font-bold shrink-0 transition cursor-pointer"
              >
                Track
              </button>
            </form>
          </div>
        </div>

        {/* Decorative Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
      </section>

      {/* Real Statistics Banner (Derived strictly from live records) */}
      <section className="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-6 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#0f2942] dark:text-blue-400 font-mono">
              {totalReports}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
              Total Grievances Filed
            </div>
          </div>
          <div className="p-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400 font-mono">
              {activeReports}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
              Active Under Work
            </div>
          </div>
          <div className="p-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
              {resolvedReports}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
              Inspected & Resolved
            </div>
          </div>
          <div className="p-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-teal-600 dark:text-teal-400 font-mono">
              15
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
              Administrative Wards Covered
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Civic Complaint Lifecycle */}
      <section className="py-16 px-4 sm:px-6 max-w-6xl mx-auto space-y-10">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-bold text-teal-700 dark:text-teal-400 uppercase tracking-wider">
            Transparent Redressal Workflow
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0f2942] dark:text-white">
            How CivicPulse Resolves Grievances
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            From smart defect reporting to physical site repair and final citizen sign-off in 5 disciplined steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Step 1 */}
          <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold flex items-center justify-center mb-3">
                1
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1.5">
                Capture & Report
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Take a site photograph or type your issue in English, Marathi, or Hindi.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-semibold text-blue-700 dark:text-blue-300">
              Multilingual Input
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 font-bold flex items-center justify-center mb-3">
                2
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1.5">
                Precision GIS Pinpointing
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Live OpenStreetMap geocoding snaps to ward boundaries and identifies road hierarchy.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-semibold text-teal-700 dark:text-teal-300">
              15 Administrative Wards
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-bold flex items-center justify-center mb-3">
                3
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1.5">
                AI Multimodal Triage
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Gemini analyzes photographic damage, scores safety risk, and assigns priority.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-semibold text-purple-700 dark:text-purple-300">
              6-Factor Dynamic SLA
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-bold flex items-center justify-center mb-3">
                4
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1.5">
                Deduplication & Dispatch
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                200-meter spatial clustering prevents duplicate work orders; auto-dispatches squad.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
              Rapid Response Squad
            </div>
          </div>

          {/* Step 5 */}
          <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold flex items-center justify-center mb-3">
                5
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1.5">
                Citizen Verified Closure
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Officer uploads before/after repair photo. Ticket closes only when citizen confirms satisfaction.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
              Accountable Governance
            </div>
          </div>
        </div>
      </section>

      {/* Ward Coverage Section */}
      <section className="bg-slate-100 dark:bg-slate-900/60 py-12 px-4 sm:px-6 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-[#0f2942] dark:text-white">
                Civic Ward & Zone Geographic Coverage
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                CivicPulse AI is mapped across all 15 administrative zones and localities.
              </p>
            </div>
            <span className="text-xs text-teal-700 dark:text-teal-400 font-semibold bg-teal-50 dark:bg-teal-950/60 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800 self-start">
              100% Citywide GIS Polygon Resolution
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {PUNE_AREAS.slice(0, 15).map(area => (
              <div 
                key={area.areaId}
                className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-xs shadow-xs"
              >
                <div className="font-bold text-slate-900 dark:text-white truncate">
                  {area.name}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {area.zone}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Citizen Hazard Callout */}
      <section className="bg-[#0f2942] text-white py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-900 to-[#102d4a] rounded-2xl p-6 sm:p-8 border border-blue-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
              Rapid Response Coordination
            </span>
            <h3 className="text-xl sm:text-2xl font-bold">
              Encountered a Major Civic Hazard?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              For open manholes, cave-ins, or downed electric wires, report immediately with photos for prioritized squad dispatch.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <button
              onClick={startNewComplaint}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs transition cursor-pointer shadow-md"
            >
              Report High Priority Defect
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
