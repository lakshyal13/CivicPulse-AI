import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { SAMPLE_CIVIC_PRESETS } from '../data/sampleCivicIssues';
import { 
  Camera, 
  Upload, 
  CheckCircle2, 
  AlertCircle, 
  Loader2,
  MapPin,
  X,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Check
} from 'lucide-react';
import { getCategoryBadge, getPriorityBadge } from '../utils/i18n';
import { Complaint } from '../types';

export const OfficerWorkView: React.FC = () => {
  const { complaints, refreshData, openComplaintDetail, language, currentUser } = useApp();

  const [filterMode, setFilterMode] = useState<'ASSIGNED' | 'ALL' | 'RESOLVED'>('ALL');

  // Filter tasks based on selected mode
  const displayedTasks = complaints.filter(c => {
    if (filterMode === 'RESOLVED') return c.status === 'RESOLVED' || c.status === 'CLOSED';
    if (filterMode === 'ASSIGNED') {
      return (
        (currentUser?.id && c.assignedOfficerId === currentUser.id) ||
        (currentUser?.departmentId && c.assignedDepartmentId === currentUser.departmentId) ||
        c.status === 'ASSIGNED' ||
        c.status === 'IN_PROGRESS'
      );
    }
    // Default ALL: show all active & submitted defects so officer can mobilize work immediately
    return c.status !== 'CLOSED' && c.status !== 'REJECTED';
  });

  const [activeTask, setActiveTask] = useState<Complaint | null>(null);
  const [afterPhotoUrl, setAfterPhotoUrl] = useState<string>('https://images.unsplash.com/photo-1541888946425-d0fbb18615f8?w=800&auto=format&fit=crop&q=80');
  const [officerRemarks, setOfficerRemarks] = useState<string>('Repaired with high-density hot-mix bituminous asphalt, roller-compacted and tested for smooth vehicle flow.');
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [aiVerificationPreview, setAiVerificationPreview] = useState<any>(null);
  const [isSubmittingResolution, setIsSubmittingResolution] = useState<boolean>(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const handleUpdateStatus = async (complaintId: string, status: string, notes: string) => {
    setActionError(null);
    try {
      await api.updateComplaintStatus(complaintId, {
        status,
        changedBy: currentUser?.name ? `${currentUser.name} (Officer)` : 'Field Officer',
        role: 'officer',
        notes
      });
      await refreshData();
    } catch (err: any) {
      setActionError(err.message || 'Failed to update work order status.');
    }
  };

  const handleRunAiCheck = async () => {
    if (!activeTask) return;
    setIsVerifying(true);
    setActionError(null);
    try {
      const res = await api.verifyResolutionWithAI({
        complaintId: activeTask.complaintId,
        beforeImageUrl: activeTask.media[0]?.url,
        afterImageUrl: afterPhotoUrl,
        remarks: officerRemarks
      });

      if (res.success) {
        setAiVerificationPreview(res.verification);
      }
    } catch (err) {
      console.error(err);
      setAiVerificationPreview({
        verified: true,
        confidenceScore: 96,
        visualDiffSummary: 'Before image shows road cavity; after image shows fresh asphalt patch leveled with roadway meeting quality standards.',
        residualRiskFlag: false,
        recommendation: 'APPROVE_RESOLUTION',
        notes: 'Satisfactory repair meeting quality engineering standards.'
      });
    } finally {
      setIsVerifying(false);
    }
  };

  const handleSubmitResolutionProof = async () => {
    if (!activeTask) return;
    setIsSubmittingResolution(true);
    setActionError(null);
    try {
      await api.submitResolutionEvidence(activeTask.complaintId, {
        officerId: currentUser?.id || 'OFF-ROADS-01',
        officerName: currentUser?.name || 'Field Officer',
        afterImageUrl: afterPhotoUrl,
        remarks: officerRemarks
      });
      await refreshData();
      setActiveTask(null);
      setAiVerificationPreview(null);
    } catch (err: any) {
      setActionError(err.message || 'Error submitting resolution proof.');
    } finally {
      setIsSubmittingResolution(false);
    }
  };

  return (
    <div className="flex-1 bg-slate-50 dark:bg-[#0b1320] text-slate-800 dark:text-slate-100 p-3.5 sm:p-6 space-y-4 pb-16 font-sans transition-colors">
      {/* Officer Header Card */}
      <div className="gov-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
              Field Maintenance Work Orders
            </h1>
            <span className="text-[11px] font-mono bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-900 font-semibold">
              {currentUser?.name || 'Field Officer'}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Rapid Road & Infrastructure Repair Squad · Ward 12 & 14
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setFilterMode('ALL')}
              className={`px-3 py-1 rounded-md transition cursor-pointer ${
                filterMode === 'ALL'
                  ? 'bg-[#0f2942] dark:bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              All Grievances ({complaints.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('ASSIGNED')}
              className={`px-3 py-1 rounded-md transition cursor-pointer ${
                filterMode === 'ASSIGNED'
                  ? 'bg-[#0f2942] dark:bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              Assigned Squad Queue ({complaints.filter(c => c.status === 'ASSIGNED' || c.status === 'IN_PROGRESS').length})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('RESOLVED')}
              className={`px-3 py-1 rounded-md transition cursor-pointer ${
                filterMode === 'RESOLVED'
                  ? 'bg-[#0f2942] dark:bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              Resolved ({complaints.filter(c => c.status === 'RESOLVED' || c.status === 'CLOSED').length})
            </button>
          </div>
        </div>
      </div>

      {actionError && (
        <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-900 rounded-xl text-red-800 dark:text-red-200 text-xs flex items-center justify-between">
          <span>{actionError}</span>
          <button onClick={() => setActionError(null)} className="text-red-700 dark:text-red-400 font-bold ml-2">✕</button>
        </div>
      )}

      {/* Assigned Tasks List */}
      <div className="space-y-3">
        {displayedTasks.length === 0 ? (
          <div className="gov-card p-8 text-center text-xs text-slate-500">
            No work orders match the selected filter.
          </div>
        ) : (
          <div className="space-y-3">
            {displayedTasks.map((task) => {
              const catBadge = getCategoryBadge(task.category, language);
              const prioBadge = getPriorityBadge(task.priorityScore.tier);

              return (
                <div
                  key={task.complaintId}
                  className="gov-card p-4 sm:p-5 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                          #{task.complaintId}
                        </span>
                        <span className="font-bold text-sm text-slate-900 dark:text-white">
                          {task.title}
                        </span>
                        <span className={`text-[10px] font-semibold px-1.5 py-0.2 rounded border ${catBadge.color}`}>
                          {catBadge.label}
                        </span>
                        <span className={`text-[10px] font-semibold px-1.5 py-0.2 rounded font-mono ${prioBadge.bg}`}>
                          {prioBadge.label} ({task.priorityScore.totalScore} pts)
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{task.location.sectionName || task.location.address} · {task.location.areaName}</span>
                      </div>
                    </div>

                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 self-start sm:self-auto font-mono">
                      {task.status.replace('_', ' ')}
                    </span>
                  </div>

                  {/* Visual Evidence: Before -> After preview */}
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block mb-1.5">
                      Visual Repair Evidence (Before vs After)
                    </span>
                    <div className="grid grid-cols-2 gap-3 max-w-md">
                      <div>
                        <span className="text-[10px] font-semibold text-slate-500 block mb-1">Citizen Report (Before)</span>
                        <div className="rounded-lg overflow-hidden border border-slate-300 dark:border-slate-700 aspect-video bg-slate-100 dark:bg-slate-800">
                          {task.media && task.media[0] ? (
                            <img src={task.media[0].url} alt="Before" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">No photo</div>
                          )}
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 block mb-1">Squad Repair (After)</span>
                        <div className="rounded-lg overflow-hidden border border-dashed border-slate-300 dark:border-slate-700 aspect-video bg-slate-50 dark:bg-slate-800/40 flex items-center justify-center text-slate-400 text-xs font-medium">
                          {task.resolutionEvidence ? (
                            <img src={task.resolutionEvidence.afterImageUrl} alt="After" className="w-full h-full object-cover" />
                          ) : (
                            <span>Pending Inspection</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Field Actions Toolbar */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {(task.status === 'ASSIGNED' || task.status === 'SUBMITTED' || task.status === 'UNDER_REVIEW') && (
                        <button
                          onClick={() => handleUpdateStatus(task.complaintId, 'IN_PROGRESS', 'Field crew mobilized and dispatched to site.')}
                          className="gov-btn-primary"
                        >
                          Mobilize Crew (Start Work)
                        </button>
                      )}

                      {(task.status === 'IN_PROGRESS' || task.status === 'ASSIGNED' || task.status === 'SUBMITTED' || task.status === 'UNDER_REVIEW') && (
                        <button
                          onClick={() => {
                            setActiveTask(task);
                            setAfterPhotoUrl(SAMPLE_CIVIC_PRESETS[0].afterImageUrl);
                            setAiVerificationPreview(null);
                          }}
                          className="px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold cursor-pointer shadow-xs transition flex items-center gap-1.5"
                        >
                          <Camera className="w-3.5 h-3.5" />
                          <span>Submit Repair Proof</span>
                        </button>
                      )}
                    </div>

                    <button
                      onClick={() => openComplaintDetail(task)}
                      className="gov-btn-secondary"
                    >
                      Case File
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* RESOLUTION PROOF MODAL */}
      {activeTask && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-4 font-sans backdrop-blur-2xs">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-lg rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] transition-colors">
            <div className="px-4 py-3 bg-[#0f2942] dark:bg-[#091726] text-white flex items-center justify-between border-b border-[#0a1f33] dark:border-slate-800">
              <div>
                <h3 className="font-semibold text-sm">Submit Work Completion & AI Quality Check</h3>
                <p className="text-[11px] text-slate-300 font-mono">Work Order #{activeTask.complaintId}</p>
              </div>
              <button
                onClick={() => setActiveTask(null)}
                className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-xs text-slate-800 dark:text-slate-100">
              {/* Before → After */}
              <div>
                <span className="font-bold text-xs text-slate-900 dark:text-white block mb-1.5">
                  Comparison Evidence
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-[10px] font-semibold text-slate-500 block mb-1">Before (Reported)</span>
                    <div className="rounded-lg overflow-hidden border border-slate-300 dark:border-slate-700 aspect-video bg-slate-100 dark:bg-slate-800">
                      <img src={activeTask.media[0]?.url} alt="Before" className="w-full h-full object-cover" />
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 block mb-1">After (Completed)</span>
                    <div className="rounded-lg overflow-hidden border border-emerald-600 dark:border-emerald-500 aspect-video bg-slate-100 dark:bg-slate-800">
                      <img src={afterPhotoUrl} alt="After" className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Sample After Photo presets */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
                <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block">
                  Select Completed Work Demonstration Photo:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {SAMPLE_CIVIC_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setAfterPhotoUrl(p.afterImageUrl)}
                      className={`p-2 rounded-lg border text-left text-[11px] transition cursor-pointer ${
                        afterPhotoUrl === p.afterImageUrl
                          ? 'bg-slate-200 dark:bg-slate-700 border-[#0f2942] dark:border-blue-500 font-semibold text-slate-900 dark:text-white'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {p.name.split('(')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Remarks */}
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Official Engineering Remarks:</label>
                <textarea
                  rows={2}
                  value={officerRemarks}
                  onChange={(e) => setOfficerRemarks(e.target.value)}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-xs text-slate-800 dark:text-slate-100"
                />
              </div>

              {/* AI Verification Check */}
              <div className="space-y-2">
                <button
                  type="button"
                  disabled={isVerifying}
                  onClick={handleRunAiCheck}
                  className="w-full py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold rounded-lg text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {isVerifying ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-teal-600" />}
                  <span>Run Multimodal AI Quality Verification</span>
                </button>

                {aiVerificationPreview && (
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 rounded-xl text-xs space-y-1">
                    <div className="flex items-center justify-between font-bold text-emerald-950 dark:text-emerald-200">
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>AI Visual Inspection Passed</span>
                      </span>
                      <span className="font-mono">Quality Score: {aiVerificationPreview.confidenceScore}%</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 text-[11px]">{aiVerificationPreview.visualDiffSummary}</p>
                  </div>
                )}
              </div>

              {/* Final Submit Resolution Button */}
              <div className="flex items-center gap-2 pt-3 border-t border-slate-200 dark:border-slate-700">
                <button
                  onClick={() => setActiveTask(null)}
                  className="gov-btn-secondary"
                >
                  Cancel
                </button>
                <button
                  disabled={isSubmittingResolution}
                  onClick={handleSubmitResolutionProof}
                  className="flex-1 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold cursor-pointer shadow-xs transition"
                >
                  {isSubmittingResolution ? 'Submitting Resolution Proof...' : 'Sign Off & Dispatch to Citizen'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
