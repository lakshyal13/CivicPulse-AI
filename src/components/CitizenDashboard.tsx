import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Camera, 
  Search, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  User, 
  Phone, 
  Mail, 
  PlusCircle,
  FileText,
  Star,
  ExternalLink
} from 'lucide-react';
import { Complaint } from '../types';

export const CitizenDashboard: React.FC = () => {
  const { 
    currentUser, 
    complaints, 
    startNewComplaint, 
    setActiveNav, 
    setTrackComplaintId, 
    openComplaintDetail 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'resolved'>('all');

  // Filter complaints for current authenticated citizen
  const citizenComplaints = complaints.filter(c => {
    if (!currentUser) return true;
    return c.citizenId === currentUser.id || c.citizenName === currentUser.name;
  });

  const activeComplaints = citizenComplaints.filter(c => c.status !== 'CLOSED' && c.status !== 'REJECTED');
  const resolvedComplaints = citizenComplaints.filter(c => c.status === 'RESOLVED' || c.status === 'CLOSED');
  const pendingVerification = citizenComplaints.filter(c => (c.status === 'RESOLVED' || c.status === 'CITIZEN_VERIFICATION') && !c.citizenFeedback);

  const displayedList = activeTab === 'active' 
    ? activeComplaints 
    : activeTab === 'resolved' 
    ? resolvedComplaints 
    : citizenComplaints;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#0f2942] to-[#173b5c] text-white rounded-2xl p-6 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-teal-500/20 text-teal-300 font-bold px-2 py-0.5 rounded border border-teal-500/40">
              CITIZEN ACCOUNT
            </span>
            <span className="text-slate-300 text-xs">•</span>
            <span className="text-xs text-slate-300">CivicPulse AI Portal</span>
          </div>
          <h1 className="text-2xl font-extrabold mt-1">
            Welcome back, {currentUser?.name || 'Citizen'}
          </h1>
          <p className="text-xs text-slate-300 mt-0.5">
            Track and manage your civic grievance filings across Pune.
          </p>
        </div>

        <button
          onClick={startNewComplaint}
          className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer shadow-sm transition"
        >
          <PlusCircle className="w-4 h-4 text-slate-950" />
          <span>Report New Grievance</span>
        </button>
      </div>

      {/* Action Required: Confirm Resolution Banner */}
      {pendingVerification.length > 0 && (
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 rounded-2xl p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-emerald-950 dark:text-emerald-100">
                Action Required: Confirm Repair for Ticket #{pendingVerification[0].complaintId}
              </div>
              <div className="text-xs text-emerald-800 dark:text-emerald-300 mt-0.5">
                The squad has submitted after-repair evidence for "{pendingVerification[0].title}". Please review and confirm your satisfaction.
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              setTrackComplaintId(pendingVerification[0].complaintId);
              setActiveNav('track');
            }}
            className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 self-start sm:self-auto cursor-pointer shadow-xs shrink-0"
          >
            <span>Review & Verify</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Grid: Complaints List + Citizen Profile Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Complaints list (2 columns) */}
        <div className="lg:col-span-2 space-y-4">
          {/* Tabs */}
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  activeTab === 'all'
                    ? 'bg-[#0f2942] text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                All Grievances ({citizenComplaints.length})
              </button>
              <button
                onClick={() => setActiveTab('active')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  activeTab === 'active'
                    ? 'bg-[#0f2942] text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Active ({activeComplaints.length})
              </button>
              <button
                onClick={() => setActiveTab('resolved')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  activeTab === 'resolved'
                    ? 'bg-[#0f2942] text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Resolved ({resolvedComplaints.length})
              </button>
            </div>

            <span className="text-[11px] text-slate-500 font-mono">
              Live Database
            </span>
          </div>

          {/* Grievance Cards */}
          {displayedList.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 text-center space-y-3">
              <FileText className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
              <div className="font-bold text-sm text-slate-800 dark:text-slate-200">
                No grievances in this category.
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Encounter a civic defect in Pune? Report it now for prompt resolution by the municipal squad.
              </p>
              <button
                onClick={startNewComplaint}
                className="px-4 py-2 bg-[#0f2942] hover:bg-[#16385a] text-white font-bold text-xs rounded-xl inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <PlusCircle className="w-4 h-4" />
                <span>File Grievance</span>
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {displayedList.map(item => (
                <div
                  key={item.complaintId}
                  onClick={() => {
                    setTrackComplaintId(item.complaintId);
                    setActiveNav('track');
                  }}
                  className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-blue-400 dark:hover:border-blue-700 transition cursor-pointer space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                          #{item.complaintId}
                        </span>
                        <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded font-medium">
                          {item.category.replace(/_/g, ' ')}
                        </span>
                      </div>
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white mt-1">
                        {item.title}
                      </h3>
                    </div>

                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase shrink-0 ${
                      item.status === 'CLOSED'
                        ? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        : item.status === 'RESOLVED'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : item.status === 'IN_PROGRESS'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    }`}>
                      {item.status.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-red-500" />
                      <span className="truncate max-w-[240px]">{item.location.address}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span>SLA: {new Date(item.slaDeadline).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
                      <span className="text-blue-600 dark:text-blue-400 font-bold flex items-center gap-0.5">
                        Track <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Profile Sidebar */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              Citizen Profile
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">Full Name</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {currentUser?.name || 'Citizen'}
                </span>
              </div>

              <div>
                <span className="text-slate-400 block text-[11px]">Email Address</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {currentUser?.email || 'Registered User'}
                </span>
              </div>

              <div>
                <span className="text-slate-400 block text-[11px]">Phone Number</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {currentUser?.phone || '+91 98220 XXXXX'}
                </span>
              </div>

              {currentUser?.address && (
                <div>
                  <span className="text-slate-400 block text-[11px]">Residential Area</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {currentUser.address}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Operations & Support Contacts */}
          <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 space-y-3">
            <h4 className="font-bold text-xs text-slate-800 dark:text-slate-200">
              CivicPulse Operations Desk
            </h4>
            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex justify-between">
                <span>Support Email:</span>
                <strong className="text-slate-900 dark:text-white font-mono">support@civicpulse.org</strong>
              </div>
              <div className="flex justify-between">
                <span>Triage Mode:</span>
                <strong className="text-slate-900 dark:text-white">Multimodal AI</strong>
              </div>
              <div className="flex justify-between">
                <span>Tracking:</span>
                <strong className="text-teal-700 dark:text-teal-400">24/7 Live Redressal</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
