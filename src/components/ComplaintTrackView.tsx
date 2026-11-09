import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  RotateCcw, 
  Star,
  FileText,
  UserCheck,
  Building2,
  Calendar
} from 'lucide-react';
import { api } from '../services/api';
import { Complaint, ComplaintStatus } from '../types';

export const ComplaintTrackView: React.FC = () => {
  const { trackComplaintId, setTrackComplaintId, complaints, refreshData } = useApp();
  const [searchInput, setSearchInput] = useState(trackComplaintId || '');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Citizen verification form state
  const [rating, setRating] = useState(5);
  const [feedbackComments, setFeedbackComments] = useState('');
  const [submittingFeedback, setSubmittingFeedback] = useState(false);
  const [feedbackSuccess, setFeedbackSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (trackComplaintId) {
      setSearchInput(trackComplaintId);
      lookupComplaint(trackComplaintId);
    } else if (complaints.length > 0 && !selectedComplaint) {
      setSelectedComplaint(complaints[0]);
      setSearchInput(complaints[0].complaintId);
    }
  }, [trackComplaintId, complaints]);

  const lookupComplaint = async (id: string) => {
    if (!id.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const match = complaints.find(c => c.complaintId.toLowerCase() === id.trim().toLowerCase());
      if (match) {
        setSelectedComplaint(match);
      } else {
        const remote = await api.getComplaintById(id.trim());
        if (remote) {
          setSelectedComplaint(remote);
        } else {
          setError(`No grievance found with ID "${id}". Please check the number.`);
          setSelectedComplaint(null);
        }
      }
    } catch {
      setError(`Grievance "${id}" not found.`);
      setSelectedComplaint(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setTrackComplaintId(searchInput.trim().toUpperCase());
      lookupComplaint(searchInput.trim().toUpperCase());
    }
  };

  const handleCitizenConfirmation = async (confirmed: boolean) => {
    if (!selectedComplaint) return;
    setSubmittingFeedback(true);
    try {
      const updated = await api.submitCitizenFeedback(selectedComplaint.complaintId, {
        confirmed,
        rating,
        comments: feedbackComments
      });
      setSelectedComplaint(updated);
      setFeedbackSuccess(confirmed ? 'Thank you! The grievance has been verified and officially closed.' : 'Dispute logged. The ticket has been reopened for officer rework.');
      await refreshData();
    } catch (err: any) {
      setError(err.message || 'Failed to submit verification.');
    } finally {
      setSubmittingFeedback(false);
    }
  };

  // Lifecycle progression definition
  const lifecycleSteps: { key: ComplaintStatus; label: string; desc: string }[] = [
    { key: 'SUBMITTED', label: 'Registered', desc: 'Logged with CivicPulse' },
    { key: 'UNDER_REVIEW', label: 'Triage & Review', desc: 'AI GIS assessment' },
    { key: 'ASSIGNED', label: 'Squad Dispatched', desc: 'Assigned to field officer' },
    { key: 'IN_PROGRESS', label: 'Site Execution', desc: 'Repair crew active' },
    { key: 'RESOLVED', label: 'Work Completed', desc: 'After-photo uploaded' },
    { key: 'CLOSED', label: 'Citizen Verified', desc: 'Signed off and closed' }
  ];

  const getStatusStepIndex = (status: ComplaintStatus) => {
    switch (status) {
      case 'SUBMITTED': return 0;
      case 'UNDER_REVIEW': return 1;
      case 'ASSIGNED': return 2;
      case 'IN_PROGRESS': return 3;
      case 'RESOLVED':
      case 'CITIZEN_VERIFICATION': return 4;
      case 'CLOSED': return 5;
      default: return 0;
    }
  };

  const currentIndex = selectedComplaint ? getStatusStepIndex(selectedComplaint.status) : -1;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Header & Search */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Track Grievance Redressal Status
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Check real-time progress, assigned squad, and verify work completion with photographic evidence.
          </p>
        </div>

        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Enter Grievance Number (e.g. CP-2026-004821)"
              className="w-full pl-10 pr-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 font-mono"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2 bg-[#0f2942] hover:bg-[#16385a] text-white font-bold text-xs rounded-xl transition cursor-pointer shadow-xs disabled:opacity-50 shrink-0"
          >
            {loading ? 'Searching...' : 'Search Ticket'}
          </button>
        </form>

        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-700 dark:text-red-300 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {selectedComplaint && (
        <div className="space-y-6">
          {/* Action Required Banner for Citizen Verification */}
          {(selectedComplaint.status === 'RESOLVED' || selectedComplaint.status === 'CITIZEN_VERIFICATION') && !selectedComplaint.citizenFeedback && (
            <div className="bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-400 dark:border-emerald-700 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-emerald-950 dark:text-emerald-100">
                    Action Required: Verify Site Repair & Close Ticket
                  </h3>
                  <p className="text-xs text-emerald-800 dark:text-emerald-300 mt-0.5 leading-relaxed">
                    The municipal rapid response squad has reported the repair completed. Please review the after-photo below and confirm your satisfaction to officially close this ticket.
                  </p>
                </div>
              </div>

              {feedbackSuccess ? (
                <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-emerald-300 text-xs text-emerald-800 dark:text-emerald-200 font-medium">
                  {feedbackSuccess}
                </div>
              ) : (
                <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800/80 space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Rate Resolution Quality:
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className={`p-1.5 rounded-md cursor-pointer transition ${
                            rating >= star ? 'text-amber-500' : 'text-slate-300'
                          }`}
                        >
                          <Star className="w-5 h-5 fill-current" />
                        </button>
                      ))}
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 ml-2">
                        {rating} / 5 Stars
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Citizen Feedback / Notes:
                    </label>
                    <input
                      type="text"
                      value={feedbackComments}
                      onChange={(e) => setFeedbackComments(e.target.value)}
                      placeholder="e.g. Cleanly repaired, no loose asphalt left."
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    <button
                      onClick={() => handleCitizenConfirmation(true)}
                      disabled={submittingFeedback}
                      className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer shadow-xs transition"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Accept & Close Ticket</span>
                    </button>
                    <button
                      onClick={() => handleCitizenConfirmation(false)}
                      disabled={submittingFeedback}
                      className="px-4 py-2 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 font-semibold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer transition"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Dispute / Request Rework</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Ticket Overview Card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-teal-700 dark:text-teal-400 uppercase tracking-wide">
                    {selectedComplaint.category.replace(/_/g, ' ')}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-xs text-slate-500 font-mono">
                    ID: {selectedComplaint.complaintId}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                  {selectedComplaint.title}
                </h2>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  selectedComplaint.status === 'CLOSED'
                    ? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    : selectedComplaint.status === 'RESOLVED'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                }`}>
                  {selectedComplaint.status.replace(/_/g, ' ')}
                </span>
              </div>
            </div>

            {/* Visual 5-Step Progression Bar */}
            <div>
              <div className="font-bold text-xs text-slate-700 dark:text-slate-300 mb-3">
                Lifecycle Progression:
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
                {lifecycleSteps.map((step, idx) => {
                  const isDone = idx <= currentIndex;
                  const isCurrent = idx === currentIndex;
                  return (
                    <div 
                      key={step.key}
                      className={`p-2.5 rounded-xl border text-center transition ${
                        isCurrent
                          ? 'border-blue-600 bg-blue-50/80 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 ring-2 ring-blue-500/20'
                          : isDone
                          ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-200'
                          : 'border-slate-200 dark:border-slate-800 text-slate-400 bg-slate-50 dark:bg-slate-800/40'
                      }`}
                    >
                      <div className="text-[11px] font-bold">
                        {step.label}
                      </div>
                      <div className="text-[10px] mt-0.5 opacity-80 truncate">
                        {step.desc}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Defect Location & Squad Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
                  <MapPin className="w-3.5 h-3.5 text-red-500" />
                  <span>Physical Location:</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 pl-5 leading-relaxed">
                  {selectedComplaint.location.address}
                </p>
                <div className="pl-5 flex flex-wrap gap-1.5 text-[11px]">
                  <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded font-medium text-slate-700 dark:text-slate-300">
                    Ward: {selectedComplaint.location.areaName}
                  </span>
                  <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded font-mono text-slate-600 dark:text-slate-400">
                    {selectedComplaint.location.roadClassification || 'Urban Roadway'}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
                  <Building2 className="w-3.5 h-3.5 text-blue-500" />
                  <span>Department & Assigned Squad:</span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 pl-5">
                  {selectedComplaint.assignedDepartmentName}
                </p>
                <div className="pl-5 space-y-1 text-[11px]">
                  <div className="text-slate-700 dark:text-slate-300">
                    Officer: <strong>{selectedComplaint.assignedOfficerName || 'Rapid Response Squad Auto-Queued'}</strong>
                  </div>
                  <div className="text-amber-600 dark:text-amber-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>SLA Target: {new Date(selectedComplaint.slaDeadline).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Photographic Evidence Before / After */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <div className="font-bold text-xs text-slate-800 dark:text-slate-200">
                Photographic Verification:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Before Photo */}
                <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 dark:text-slate-300">
                    <span>Initial Citizen Report</span>
                    <span className="text-slate-400 font-normal">Before Repair</span>
                  </div>
                  {selectedComplaint.media.length > 0 ? (
                    <img 
                      src={selectedComplaint.media[0].url} 
                      alt="Before" 
                      className="w-full h-44 object-cover rounded-lg shadow-xs" 
                    />
                  ) : (
                    <div className="w-full h-44 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center text-xs text-slate-400">
                      No initial photo provided
                    </div>
                  )}
                </div>

                {/* After Photo */}
                <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 dark:text-slate-300">
                    <span>Officer Resolution Evidence</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">After Repair</span>
                  </div>
                  {selectedComplaint.resolutionEvidence ? (
                    <div>
                      <img 
                        src={selectedComplaint.resolutionEvidence.afterImageUrl} 
                        alt="After" 
                        className="w-full h-44 object-cover rounded-lg shadow-xs" 
                      />
                      <div className="mt-2 text-[11px] text-slate-600 dark:text-slate-400 leading-tight">
                        <strong>Remarks:</strong> {selectedComplaint.resolutionEvidence.remarks}
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-44 bg-slate-200/50 dark:bg-slate-800 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center text-center p-3 text-xs text-slate-400">
                      <Clock className="w-6 h-6 text-slate-400 mb-1" />
                      <span>Repair in progress.</span>
                      <span className="text-[10px] text-slate-500 mt-0.5">After-photo will appear once officer completes restoration.</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Audit Trail / History */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <div className="font-bold text-xs text-slate-800 dark:text-slate-200">
                Official Redressal History:
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {selectedComplaint.history.map((h, i) => (
                  <div key={h.id || i} className="py-2 text-xs flex items-start gap-3">
                    <span className="text-[10px] text-slate-400 font-mono shrink-0 mt-0.5">
                      {new Date(h.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <div>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        {h.notes}
                      </div>
                      <span className="text-[10px] text-slate-400">
                        Logged by: {h.changedBy} ({h.role})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
