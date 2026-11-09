import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Camera, 
  MapPin, 
  Cpu, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  Building2,
  FileCheck2
} from 'lucide-react';

export const HowItWorksView: React.FC = () => {
  const { startNewComplaint, setActiveNav } = useApp();

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-bold text-teal-700 dark:text-teal-400 uppercase tracking-wider">
          Architecture & Verification
        </span>
        <h1 className="text-3xl font-extrabold text-[#0f2942] dark:text-white">
          How CivicPulse AI Powers Civic Grievance Redressal
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          CivicPulse provides a transparent, verifiable multi-step pipeline combining live GIS boundaries, multimodal computer vision, and citizen-governed closure.
        </p>
      </div>

      <div className="space-y-6">
        {/* Step 1 */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row gap-6 items-start">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-extrabold text-lg flex items-center justify-center shrink-0">
            1
          </div>
          <div className="space-y-2 flex-1">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Photographic Capture & Natural Language Reporting
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Citizens capture on-site photographs of road hazards, overflowing waste bins, open manholes, or dark streets. Citizens can report issues in English, Marathi (मराठी), or Hindi. The application handles voice, text, or camera input natively without complex forms.
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row gap-6 items-start">
          <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 font-extrabold text-lg flex items-center justify-center shrink-0">
            2
          </div>
          <div className="space-y-2 flex-1">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Precision Geographic Information System (GIS) Snapping
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Every query is geocoded against OpenStreetMap Nominatim with strict geographic validation. Coordinates are evaluated against 15 administrative ward GeoJSON polygons using Point-in-Polygon (Ray-Casting) algorithms. Roadway hierarchy (expressway, arterial, secondary, residential) is classified instantly.
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row gap-6 items-start">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-extrabold text-lg flex items-center justify-center shrink-0">
            3
          </div>
          <div className="space-y-2 flex-1">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Multimodal AI Defect Inspection & 6-Factor Priority Scoring
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Google Gemini multimodal vision extracts visual damage severity (1-10) and correlates it with road sensitivity. The dynamic priority engine weights visual severity, public safety risk, road classification, nearby schools/hospitals, cluster concentration, and SLA aging to calculate an explainable priority score (0-100) and SLA timeline.
            </p>
          </div>
        </div>

        {/* Step 4 */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row gap-6 items-start">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-extrabold text-lg flex items-center justify-center shrink-0">
            4
          </div>
          <div className="space-y-2 flex-1">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              200-Meter Spatial Clustering & Duplicate Elimination
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              When multiple citizens report the same road defect or overflowing garbage container, CivicPulse clusters reports within a 200m radius using Haversine distance. Instead of generating duplicate municipal work orders, reports are consolidated to elevate the priority score and alert the dispatched squad of community impact.
            </p>
          </div>
        </div>

        {/* Step 5 */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row gap-6 items-start">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-extrabold text-lg flex items-center justify-center shrink-0">
            5
          </div>
          <div className="space-y-2 flex-1">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Field Officer Evidence & Citizen-Governed Ticket Closure
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Upon repair, the field officer must upload high-resolution photographic evidence on site. Automated AI inspection compares the initial photo with the completed repair photo. The ticket moves to CITIZEN_VERIFICATION, giving the citizen the power to rate the work and officially sign off or dispute poor quality work.
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 bg-slate-100 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 text-center space-y-3">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Ready to file a grievance in Pune?
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto">
          Empower your community with safe streets, clean neighborhoods, and reliable civic infrastructure.
        </p>
        <button
          onClick={startNewComplaint}
          className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl inline-flex items-center gap-2 cursor-pointer shadow-xs"
        >
          <Camera className="w-4 h-4" />
          <span>Report an Issue Now</span>
        </button>
      </div>
    </div>
  );
};
