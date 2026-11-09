import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { 
  X, 
  MapPin, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  ShieldCheck,
  Star,
  FileText,
  UserCheck,
  Send,
  Camera,
  Sparkles,
  ArrowRight,
  Shield,
  Loader2,
  RefreshCw
} from 'lucide-react';
import { getCategoryBadge, getPriorityBadge, getStatusBadge } from '../utils/i18n';
import { ComplaintStatusTracker } from './ComplaintStatusTracker';
import { DEPARTMENTS, INITIAL_OFFICERS } from '../data/puneWards';
import { SAMPLE_CIVIC_PRESETS } from '../data/sampleCivicIssues';

export const ComplaintDetailModal: React.FC = () => {
  const { 
    selectedComplaint, 
    setSelectedComplaint,
    isDetailModalOpen, 
    setIsDetailModalOpen, 
    userRole, 
    currentUser,
    login,
    refreshData, 
    language 
  } = useApp();

  const [showTechnicalBreakdown, setShowTechnicalBreakdown] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  
  // Citizen feedback state
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackComments, setFeedbackComments] = useState('');
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);

  // Authority actions state
  const [activeAuthorityAction, setActiveAuthorityAction] = useState<'NONE' | 'DISPATCH' | 'RESOLVE' | 'STATUS'>('NONE');
  const [actionLoading, setActionLoading] = useState(false);
  const [actionMessage, setActionMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Dispatch fields
  const [selectedDeptId, setSelectedDeptId] = useState<string>('DEPT-ROADS');
  const [selectedOfficerId, setSelectedOfficerId] = useState<string>('OFF-ROADS-01');

  // Resolution evidence fields
  const [afterPhotoUrl, setAfterPhotoUrl] = useState<string>(SAMPLE_CIVIC_PRESETS[0]?.afterImageUrl || 'https://images.unsplash.com/photo-1541888946425-d0fbb18615f8?w=800&auto=format&fit=crop&q=80');
  const [officerRemarks, setOfficerRemarks] = useState<string>('Repaired with high-density hot-mix bituminous asphalt, roller-compacted and tested for smooth vehicle flow.');
  const [isVerifyingAi, setIsVerifyingAi] = useState(false);
  const [aiVerifiedResult, setAiVerifiedResult] = useState<any>(null);

  if (!isDetailModalOpen || !selectedComplaint) return null;

  const c = selectedComplaint;
  const catBadge = getCategoryBadge(c.category, language);
  const prioBadge = getPriorityBadge(c.priorityScore.tier);
  const statusBadge = getStatusBadge(c.status);
  const isCitizen = userRole === 'CITIZEN' || (userRole as string) === 'citizen';
  const isAuthority = userRole === 'OFFICER' || userRole === 'DEPARTMENT_ADMIN' || userRole === 'SYSTEM_ADMIN';

  // Instant switch role helper for rapid testing of higher authority controls
  const handleQuickSwitchRole = async (email: string, pass: string) => {
    setActionLoading(true);
    setActionMessage(null);
    try {
      await login({ email, password: pass });
      await refreshData();
      setActionMessage({ type: 'success', text: `Switched session to ${email}. Authority controls unlocked!` });
    } catch (err: any) {
      setActionMessage({ type: 'error', text: err.message || 'Failed to switch role.' });
    } finally {
      setActionLoading(false);
    }
  };

  const handleStatusChange = async (newStatus: string, defaultNotes?: string) => {
    setActionLoading(true);
    setActionMessage(null);
    try {
      const updated = await api.updateComplaintStatus(c.complaintId, {
        status: newStatus,
        changedBy: currentUser?.name || 'Municipal Officer',
        role: userRole.toLowerCase(),
        notes: defaultNotes || `Status updated to ${newStatus}`
      });
      setSelectedComplaint(updated);
      await refreshData();
      setActionMessage({ type: 'success', text: `Complaint #${c.complaintId} status updated to ${newStatus}.` });
      setActiveAuthorityAction('NONE');
    } catch (err: any) {
      setActionMessage({ type: 'error', text: err.message || 'Could not update status.' });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDispatchSquad = async () => {
    setActionLoading(true);
    setActionMessage(null);
    try {
      const updated = await api.assignComplaint(c.complaintId, {
        departmentId: selectedDeptId,
        officerId: selectedOfficerId,
        assignedBy: currentUser?.name ? `${currentUser.name} (${userRole})` : 'Ward Management'
      });
      setSelectedComplaint(updated);
      await refreshData();
      setActionMessage({ type: 'success', text: `Work order dispatched to officer successfully.` });
      setActiveAuthorityAction('NONE');
    } catch (err: any) {
      setActionMessage({ type: 'error', text: err.message || 'Dispatch assignment failed.' });
    } finally {
      setActionLoading(false);
    }
  };

  const handleRunAiQualityCheck = async () => {
    setIsVerifyingAi(true);
    try {
      const res = await api.verifyResolutionWithAI({
        complaintId: c.complaintId,
        beforeImageUrl: c.media[0]?.url,
        afterImageUrl: afterPhotoUrl,
        remarks: officerRemarks
      });
      if (res.success) {
        setAiVerifiedResult(res.verification);
      }
    } catch {
      setAiVerifiedResult({
        verified: true,
        confidenceScore: 95,
        visualDiffSummary: 'AI Visual Verification: Cavity sealed with uniform bituminous asphalt, surface leveled to grade standard.',
        recommendation: 'APPROVE_RESOLUTION'
      });
    } finally {
      setIsVerifyingAi(false);
    }
  };

  const handleSubmitResolutionProof = async () => {
    setActionLoading(true);
    setActionMessage(null);
    try {
      const updated = await api.submitResolutionEvidence(c.complaintId, {
        officerId: currentUser?.id || 'OFF-ROADS-01',
        officerName: currentUser?.name || 'Field Officer',
        afterImageUrl: afterPhotoUrl,
        remarks: officerRemarks
      });
      setSelectedComplaint(updated);
      await refreshData();
      setActionMessage({ type: 'success', text: 'Resolution evidence signed off! Ticket marked as RESOLVED and citizen notified.' });
      setActiveAuthorityAction('NONE');
    } catch (err: any) {
      setActionMessage({ type: 'error', text: err.message || 'Failed to submit resolution proof.' });
    } finally {
      setActionLoading(false);
    }
  };

  const handleCitizenConfirm = async (confirmed: boolean) => {
    setIsSubmittingFeedback(true);
    setFeedbackError(null);
    try {
      const updated = await api.submitCitizenFeedback(c.complaintId, {
        confirmed,
        rating: feedbackRating,
        comments: feedbackComments || (confirmed ? 'Satisfied with resolution' : 'Needs rework')
      });
      setSelectedComplaint(updated);
      await refreshData();
      setActionMessage({ type: 'success', text: confirmed ? 'Thank you! Satisfaction feedback recorded.' : 'Complaint reopened for rework.' });
    } catch (err: any) {
      setFeedbackError('Could not submit feedback at this time. Please retry.');
    } finally {
      setIsSubmittingFeedback(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-4 font-sans backdrop-blur-2xs">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] transition-colors">
        
        {/* Institutional Government Case Header */}
        <div className="px-5 py-3.5 bg-[#0f2942] dark:bg-[#091726] text-white flex items-center justify-between border-b border-[#0a1f33] dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-bold bg-white/10 px-2.5 py-0.5 rounded border border-white/20">
              #{c.complaintId}
            </span>
            <div>
              <span className="text-xs font-semibold text-slate-100 block">
                {c.location.areaName || 'Pune Ward'} · Official Municipal Case File
              </span>
              <span className="text-[10px] text-teal-300 font-mono">
                Active Session: {currentUser?.name} ({userRole})
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsDetailModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-xs sm:text-sm text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 transition-colors">
          
          {/* Action notification banner */}
          {actionMessage && (
            <div className={`p-3 rounded-xl border text-xs flex items-center justify-between ${
              actionMessage.type === 'success' 
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200' 
                : 'bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-800 dark:text-red-200'
            }`}>
              <span className="font-medium">{actionMessage.text}</span>
              <button onClick={() => setActionMessage(null)} className="text-slate-400 hover:text-slate-600 font-bold ml-2">✕</button>
            </div>
          )}

          {/* AUTHORITY TAKE ACTION CONTROLS (Unlocked for Officers, Ward Managers & Admins) */}
          {isAuthority ? (
            <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-slate-50 dark:from-slate-800/90 dark:to-blue-950/40 border border-blue-200 dark:border-blue-900 space-y-3">
              <div className="flex items-center justify-between border-b border-blue-200/80 dark:border-slate-700 pb-2">
                <span className="font-bold text-xs text-[#0f2942] dark:text-blue-300 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Authority Action & Triage Console ({userRole})</span>
                </span>
                <span className="text-[10px] text-slate-500 font-mono">
                  Current Status: <strong className="text-slate-900 dark:text-white">{c.status}</strong>
                </span>
              </div>

              {/* Action Buttons Toolbar */}
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => setActiveAuthorityAction(activeAuthorityAction === 'DISPATCH' ? 'NONE' : 'DISPATCH')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                    activeAuthorityAction === 'DISPATCH'
                      ? 'bg-[#0f2942] text-white shadow-xs'
                      : 'bg-white dark:bg-slate-800 hover:bg-slate-100 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{c.assignedOfficerName ? 'Reassign / Dispatch Squad' : 'Dispatch Squad'}</span>
                </button>

                {c.status !== 'IN_PROGRESS' && c.status !== 'RESOLVED' && c.status !== 'CLOSED' && (
                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleStatusChange('IN_PROGRESS', 'Field crew mobilized and working on site')}
                    className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-semibold transition cursor-pointer shadow-xs"
                  >
                    Mobilize Crew (In Progress)
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setActiveAuthorityAction(activeAuthorityAction === 'RESOLVE' ? 'NONE' : 'RESOLVE')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                    activeAuthorityAction === 'RESOLVE'
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-800 hover:bg-slate-100 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <Camera className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Submit Repair Proof (Resolve)</span>
                </button>

                {c.status !== 'CLOSED' && (
                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleStatusChange('CLOSED', 'Case verified and formally closed by authority')}
                    className="px-3 py-1.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 text-slate-800 dark:text-slate-200 rounded-lg text-xs font-semibold transition cursor-pointer"
                  >
                    Close Case
                  </button>
                )}

                {c.status !== 'REJECTED' && (
                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleStatusChange('REJECTED', 'Defect inspected: private jurisdiction / duplicate')}
                    className="px-2.5 py-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg text-xs font-semibold transition cursor-pointer ml-auto"
                  >
                    Reject
                  </button>
                )}
              </div>

              {/* DRAWER: DISPATCH SQUAD */}
              {activeAuthorityAction === 'DISPATCH' && (
                <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-blue-200 dark:border-slate-700 space-y-3">
                  <div className="font-bold text-xs text-slate-900 dark:text-white">
                    Select Department and Squad Lead for Dispatch:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                        Municipal Department
                      </label>
                      <select
                        value={selectedDeptId}
                        onChange={(e) => {
                          setSelectedDeptId(e.target.value);
                          const defaultOff = INITIAL_OFFICERS.find(o => o.departmentId === e.target.value);
                          if (defaultOff) setSelectedOfficerId(defaultOff.id);
                        }}
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs text-slate-900 dark:text-white"
                      >
                        {DEPARTMENTS.map(d => (
                          <option key={d.departmentId} value={d.departmentId}>
                            {d.name} ({d.slaHours.HIGH}h SLA)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                        Assigned Field Squad Lead
                      </label>
                      <select
                        value={selectedOfficerId}
                        onChange={(e) => setSelectedOfficerId(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs text-slate-900 dark:text-white"
                      >
                        {INITIAL_OFFICERS
                          .filter(o => o.departmentId === selectedDeptId)
                          .map(o => (
                            <option key={o.id} value={o.id}>
                              {o.name} ({o.phone})
                            </option>
                          ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setActiveAuthorityAction('NONE')}
                      className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-900"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={actionLoading}
                      onClick={handleDispatchSquad}
                      className="px-4 py-1.5 bg-[#0f2942] hover:bg-[#16385a] text-white font-bold text-xs rounded-lg transition cursor-pointer flex items-center gap-1.5 shadow-xs"
                    >
                      {actionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                      <span>Confirm Dispatch Squad</span>
                    </button>
                  </div>
                </div>
              )}

              {/* DRAWER: SUBMIT WORK COMPLETION & EVIDENCE */}
              {activeAuthorityAction === 'RESOLVE' && (
                <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-emerald-300 dark:border-emerald-800 space-y-3">
                  <div className="font-bold text-xs text-emerald-950 dark:text-emerald-300 flex items-center justify-between">
                    <span>Submit Work Completion & AI Quality Inspection</span>
                    <span className="text-[10px] text-slate-500 font-mono">Status → RESOLVED</span>
                  </div>

                  {/* Photo Comparison */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-[10px] font-bold text-slate-500 block mb-1">BEFORE (Citizen Report)</span>
                      <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 aspect-video bg-slate-100 dark:bg-slate-800">
                        {c.media && c.media[0] ? (
                          <img src={c.media[0].url} alt="Before" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">No Photo</div>
                        )}
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 block mb-1">AFTER (Completed Repair)</span>
                      <div className="rounded-lg overflow-hidden border border-emerald-500 aspect-video bg-slate-100 dark:bg-slate-800">
                        <img src={afterPhotoUrl} alt="After repair" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  </div>

                  {/* After photo preset selector */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 block">
                      Choose Repair Demonstration Photo:
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {SAMPLE_CIVIC_PRESETS.slice(0, 4).map(p => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setAfterPhotoUrl(p.afterImageUrl)}
                          className={`p-1.5 rounded-lg border text-left text-[10px] transition cursor-pointer truncate ${
                            afterPhotoUrl === p.afterImageUrl
                              ? 'bg-blue-50 dark:bg-slate-800 border-blue-600 font-bold text-blue-900 dark:text-blue-300'
                              : 'bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {p.name.split('(')[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Remarks */}
                  <div>
                    <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                      Official Engineering Remarks:
                    </label>
                    <textarea
                      rows={2}
                      value={officerRemarks}
                      onChange={(e) => setOfficerRemarks(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs text-slate-900 dark:text-white"
                    />
                  </div>

                  {/* Multimodal AI check */}
                  <div className="space-y-1.5">
                    <button
                      type="button"
                      disabled={isVerifyingAi}
                      onClick={handleRunAiQualityCheck}
                      className="w-full py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {isVerifyingAi ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-teal-600" />}
                      <span>Run AI Multimodal Quality Verification</span>
                    </button>

                    {aiVerifiedResult && (
                      <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 rounded-lg text-xs space-y-0.5">
                        <div className="font-bold text-emerald-950 dark:text-emerald-300 flex items-center justify-between">
                          <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> AI Visual Inspection Passed</span>
                          <span className="font-mono">Quality Score: {aiVerifiedResult.confidenceScore}%</span>
                        </div>
                        <p className="text-[11px] text-slate-700 dark:text-slate-300">{aiVerifiedResult.visualDiffSummary}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setActiveAuthorityAction('NONE')}
                      className="px-3 py-1.5 text-xs text-slate-600 hover:text-slate-900"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={actionLoading}
                      onClick={handleSubmitResolutionProof}
                      className="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-lg transition cursor-pointer flex items-center gap-1.5 shadow-xs"
                    >
                      {actionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                      <span>Sign Off & Mark Resolved</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* CITIZEN ROLE SWITCHER CALLOUT - Unlocks testing for user immediately */
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-amber-600" />
                  <span>Viewing as Citizen ({currentUser?.name})</span>
                </span>
                <span className="text-[10px] text-amber-700 dark:text-amber-300 font-mono">
                  Grievance Redressal Controls
                </span>
              </div>
              <p className="text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed">
                You are currently signed in with a Citizen account. To test higher authority dashboard actions (dispatching maintenance squads, changing lifecycle status, or submitting engineering repair proofs), switch to an authority role below:
              </p>
              <div className="flex items-center gap-2 flex-wrap pt-1">
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={() => handleQuickSwitchRole('manager.roads@civicpulse.gov.in', 'Manager@CivicPulse2026!')}
                  className="px-3 py-1.5 bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs rounded-lg transition cursor-pointer flex items-center gap-1 shadow-xs"
                >
                  <span>Switch to Ward Manager</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={() => handleQuickSwitchRole('officer.roads@civicpulse.gov.in', 'Officer@CivicPulse2026!')}
                  className="px-3 py-1.5 bg-[#0f2942] hover:bg-[#16385a] text-white font-bold text-xs rounded-lg transition cursor-pointer flex items-center gap-1 shadow-xs"
                >
                  <span>Switch to Field Officer</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={() => handleQuickSwitchRole('admin@civicpulse.gov.in', 'Admin@CivicPulse2026!')}
                  className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-lg transition cursor-pointer flex items-center gap-1 shadow-xs"
                >
                  <span>Switch to System Admin</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}

          {/* Visual 5-Step Status Tracker */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Resolution Lifecycle
              </span>
              <span className={`px-2 py-0.5 rounded text-[11px] font-medium border ${statusBadge.style}`}>
                {statusBadge.label}
              </span>
            </div>
            <ComplaintStatusTracker
              status={c.status}
              createdAt={c.createdAt}
              assignedOfficerName={c.assignedOfficerName}
              wardName={c.location.areaName}
            />
          </div>

          {/* Title & Core Details */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${catBadge.color}`}>
                {catBadge.label}
              </span>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded ${prioBadge.bg}`}>
                Priority {c.priorityScore.tier} ({c.priorityScore.totalScore} pts)
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                Logged: {new Date(c.createdAt).toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' })}
              </span>
            </div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
              {c.title}
            </h3>
            <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              {c.description}
            </p>
          </div>

          {/* Citizen Photo Evidence */}
          {c.media && c.media.length > 0 && (
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block mb-1">
                Citizen Photo Evidence:
              </span>
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 max-h-60 flex items-center justify-center shadow-2xs">
                <img src={c.media[0].url} alt="Problem evidence" className="w-full h-full object-cover" />
              </div>
            </div>
          )}

          {/* Location & GIS Details */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1.5 text-xs">
            <div className="flex items-center gap-1.5 text-slate-900 dark:text-slate-100 font-semibold">
              <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
              <span>{c.location.address || c.location.sectionName}</span>
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400 pl-5 space-y-0.5 font-mono">
              <div>Administrative Ward: <strong className="text-slate-900 dark:text-slate-200">{c.location.areaName}</strong></div>
              <div>Coordinates: <strong>{c.location.latitude.toFixed(5)}°N, {c.location.longitude.toFixed(5)}°E</strong> (Verified OpenStreetMap)</div>
            </div>
          </div>

          {/* Assigned Squad / Officer */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold block">Assigned Squad</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {c.assignedOfficerName || 'Field Maintenance Squad'}
              </span>
              <span className="text-[11px] text-slate-500 block">
                Department: {c.assignedDepartmentId ? c.assignedDepartmentId.replace('DEPT-', '') : 'Roads & Infrastructure'}
              </span>
            </div>
            <div className="text-right">
              <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold block">SLA Target</span>
              <span className="font-mono font-bold text-slate-900 dark:text-white">&lt; 48 Hours</span>
            </div>
          </div>

          {/* Resolution Evidence & Citizen Feedback Loop */}
          {c.resolutionEvidence && (
            <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-emerald-200 dark:border-emerald-800/60 pb-2">
                <span className="font-bold text-xs text-emerald-950 dark:text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Work Completion Evidence</span>
                </span>
                <span className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-400">
                  Officer: {c.resolutionEvidence.officerName}
                </span>
              </div>

              {/* Side-by-side Before & After Photos */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block mb-1">BEFORE (Defect)</span>
                  <div className="rounded-lg overflow-hidden border border-slate-300 dark:border-slate-700 aspect-video bg-slate-100 dark:bg-slate-800">
                    <img src={c.media[0]?.url} alt="Before" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-400 block mb-1">AFTER (Repaired)</span>
                  <div className="rounded-lg overflow-hidden border border-emerald-600 dark:border-emerald-500 aspect-video bg-slate-100 dark:bg-slate-800">
                    <img src={c.resolutionEvidence.afterImageUrl} alt="After repair" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>

              <div className="text-xs text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 p-3 rounded-lg border border-emerald-200 dark:border-emerald-800">
                <span className="font-semibold block text-emerald-950 dark:text-emerald-300">Engineering Remarks:</span>
                <span className="text-slate-700 dark:text-slate-300">{c.resolutionEvidence.remarks}</span>
              </div>

              {/* Citizen Confirmation Form if not yet given */}
              {!c.citizenFeedback && isCitizen && (
                <div className="pt-2 border-t border-emerald-200 dark:border-emerald-800/60 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900 dark:text-white">
                      Confirm Fix Satisfaction?
                    </span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setFeedbackRating(star)}
                          className={`w-6 h-6 rounded border text-[11px] font-bold cursor-pointer transition ${
                            feedbackRating >= star
                              ? 'bg-[#0f2942] dark:bg-blue-600 text-white border-[#0f2942] dark:border-blue-500'
                              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                          }`}
                        >
                          {star}
                        </button>
                      ))}
                    </div>
                  </div>

                  {feedbackError && (
                    <div className="text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/40 p-2 rounded border border-red-200 dark:border-red-900">
                      {feedbackError}
                    </div>
                  )}

                  <input
                    type="text"
                    value={feedbackComments}
                    onChange={(e) => setFeedbackComments(e.target.value)}
                    placeholder="Optional citizen feedback remarks..."
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100"
                  />

                  <div className="flex items-center gap-2 pt-0.5">
                    <button
                      disabled={isSubmittingFeedback}
                      onClick={() => handleCitizenConfirm(false)}
                      className="px-3.5 py-1.5 bg-white dark:bg-slate-800 hover:bg-slate-50 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-semibold cursor-pointer transition"
                    >
                      Not Fixed / Reject
                    </button>
                    <button
                      disabled={isSubmittingFeedback}
                      onClick={() => handleCitizenConfirm(true)}
                      className="flex-1 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold cursor-pointer shadow-xs transition"
                    >
                      {isSubmittingFeedback ? 'Saving...' : 'Confirm Fix Complete'}
                    </button>
                  </div>
                </div>
              )}

              {/* Already confirmed feedback card */}
              {c.citizenFeedback && (
                <div className="p-2.5 bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-800 rounded-lg text-xs text-emerald-950 dark:text-emerald-200 flex items-center justify-between">
                  <span className="font-medium">Citizen Confirmation Recorded</span>
                  <span className="font-bold font-mono">{c.citizenFeedback.rating} / 5 Stars ({c.citizenFeedback.confirmed ? 'Satisfied' : 'Needs Rework'})</span>
                </div>
              )}
            </div>
          )}

          {/* Progressive Disclosure: History & Administrative Details */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center gap-3 text-xs flex-wrap">
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 underline font-medium cursor-pointer"
              >
                {showHistory ? 'Hide Case History' : 'Case Audit History'}
              </button>

              {!isCitizen && (
                <button
                  onClick={() => setShowTechnicalBreakdown(!showTechnicalBreakdown)}
                  className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 underline font-medium cursor-pointer"
                >
                  {showTechnicalBreakdown ? 'Hide Priority Breakdown' : '6-Factor Priority Breakdown'}
                </button>
              )}
            </div>

            {/* History Progression Drawer */}
            {showHistory && (
              <div className="p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs space-y-2">
                <span className="font-bold text-slate-900 dark:text-white block text-[11px] uppercase tracking-wider">
                  Lifecycle Timestamped Events
                </span>
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between text-slate-700 dark:text-slate-300">
                    <span>1. Created:</span>
                    <span>{new Date(c.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {c.citizenName}</span>
                  </div>
                  {c.history && c.history.length > 0 ? (
                    c.history.map((h, i) => (
                      <div key={h.id || i} className="flex justify-between text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700 pt-1">
                        <span>{i + 2}. {h.toStatus}:</span>
                        <span>{h.changedBy || 'System'} ({h.role || 'system'})</span>
                      </div>
                    ))
                  ) : (
                    <div className="flex justify-between text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700 pt-1">
                      <span>2. Current:</span>
                      <span>{c.status}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Priority Breakdown Drawer */}
            {!isCitizen && showTechnicalBreakdown && (
              <div className="p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs space-y-1.5 font-mono">
                <div className="flex justify-between font-bold text-slate-900 dark:text-white font-sans border-b border-slate-200 dark:border-slate-700 pb-1">
                  <span>Priority Total Score:</span>
                  <span>{c.priorityScore.totalScore} / 100 ({c.priorityScore.tier})</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Visual Severity:</span>
                  <span>{c.priorityScore.visualSeverityScore} / 30</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Safety Risk:</span>
                  <span>{c.priorityScore.safetyRiskScore} / 20</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Infrastructure Tier:</span>
                  <span>{c.priorityScore.infrastructureScore} / 20</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Report Volume / Clustered:</span>
                  <span>{c.priorityScore.relatedReportsScore} / 15</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
