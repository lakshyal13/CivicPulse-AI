import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { INITIAL_OFFICERS, DEPARTMENTS, PUNE_AREAS } from '../data/puneWards';
import { PuneMapPreview } from './PuneMapPreview';
import { 
  X, 
  MapPin, 
  Send, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Layers, 
  Map, 
  ListFilter 
} from 'lucide-react';
import { getCategoryBadge, getPriorityBadge, getStatusBadge } from '../utils/i18n';
import { Complaint } from '../types';

export const ManagerQueueView: React.FC = () => {
  const { complaints, clusters, refreshData, openComplaintDetail, language, currentUser } = useApp();

  const [activeFilter, setActiveFilter] = useState<'ALL' | 'CRITICAL' | 'ASSIGNED' | 'RESOLVED'>('ALL');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [selectedWard, setSelectedWard] = useState<string>('ALL');
  
  // Assignment modal state
  const [assigningComplaint, setAssigningComplaint] = useState<Complaint | null>(null);
  const [selectedDeptId, setSelectedDeptId] = useState<string>('DEPT-ROADS');
  const [selectedOfficerId, setSelectedOfficerId] = useState<string>('OFF-ROADS-01');
  const [isAssigning, setIsAssigning] = useState<boolean>(false);
  const [assignError, setAssignError] = useState<string | null>(null);

  // Filter complaints for manager
  const wardComplaints = complaints.filter(c => {
    if (selectedWard !== 'ALL' && c.location.areaId !== selectedWard) return false;
    if (activeFilter === 'CRITICAL') return c.priorityScore.tier === 'CRITICAL';
    if (activeFilter === 'ASSIGNED') return c.status === 'ASSIGNED' || c.status === 'IN_PROGRESS';
    if (activeFilter === 'RESOLVED') return c.status === 'RESOLVED' || c.status === 'CLOSED';
    return true;
  });

  const handleAssignSubmit = async () => {
    if (!assigningComplaint) return;
    setIsAssigning(true);
    setAssignError(null);
    try {
      await api.assignComplaint(assigningComplaint.complaintId, {
        departmentId: selectedDeptId,
        officerId: selectedOfficerId,
        assignedBy: currentUser?.name ? `${currentUser.name} (Manager)` : 'Ward Manager'
      });
      await refreshData();
      setAssigningComplaint(null);
    } catch (err: any) {
      setAssignError(err.message || 'Error dispatching work order.');
    } finally {
      setIsAssigning(false);
    }
  };

  const countCritical = wardComplaints.filter(c => c.priorityScore.tier === 'CRITICAL').length;
  const countAssigned = wardComplaints.filter(c => c.status === 'ASSIGNED' || c.status === 'IN_PROGRESS').length;
  const countResolved = wardComplaints.filter(c => c.status === 'RESOLVED' || c.status === 'CLOSED').length;

  return (
    <div className="flex-1 bg-slate-50 dark:bg-[#0b1320] text-slate-800 dark:text-slate-100 p-3.5 sm:p-6 space-y-4 pb-16 font-sans transition-colors">
      {/* Header Bar */}
      <div className="gov-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
              Ward Triage & Dispatch Queue
            </h1>
            <span className="text-[11px] font-mono bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-900 font-semibold">
              {currentUser?.name || 'Department Manager'}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage incoming citizen defects, assign field engineering squads, and monitor 48h SLA turnaround.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          {/* Ward Selector */}
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-xs">
            <span className="text-slate-500 font-medium">Ward:</span>
            <select
              value={selectedWard}
              onChange={(e) => setSelectedWard(e.target.value)}
              className="bg-transparent font-semibold text-slate-900 dark:text-white focus:outline-none cursor-pointer"
            >
              <option value="ALL" className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-bold">
                All Pune Municipal Wards ({complaints.length})
              </option>
              {PUNE_AREAS.map((a) => (
                <option key={a.areaId} value={a.areaId} className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200">
                  {a.name}
                </option>
              ))}
            </select>
          </div>

          {/* Table / Map View Toggle */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 rounded-md transition cursor-pointer flex items-center gap-1 ${
                viewMode === 'list' 
                  ? 'bg-[#0f2942] dark:bg-blue-600 text-white shadow-2xs' 
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <ListFilter className="w-3.5 h-3.5" />
              <span>Table</span>
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1 rounded-md transition cursor-pointer flex items-center gap-1 ${
                viewMode === 'map' 
                  ? 'bg-[#0f2942] dark:bg-blue-600 text-white shadow-2xs' 
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              <span>Map</span>
            </button>
          </div>
        </div>
      </div>

      {/* Ward Metrics Summary Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="gov-card p-3.5 text-center hover:-translate-y-0.5 transition-transform duration-200">
          <span className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider block">Total In Ward</span>
          <span className="gov-metric-value mt-0.5 block">{wardComplaints.length}</span>
        </div>
        <div className="gov-card p-3.5 text-center hover:-translate-y-0.5 transition-transform duration-200">
          <span className="text-[10px] text-red-600 dark:text-red-400 uppercase font-semibold tracking-wider block">Critical (P1)</span>
          <span className="gov-metric-value text-red-700 dark:text-red-400 mt-0.5 block">{countCritical}</span>
        </div>
        <div className="gov-card p-3.5 text-center hover:-translate-y-0.5 transition-transform duration-200">
          <span className="text-[10px] text-[#0f2942] dark:text-blue-400 uppercase font-semibold tracking-wider block">Dispatched</span>
          <span className="gov-metric-value text-[#0f2942] dark:text-blue-300 mt-0.5 block">{countAssigned}</span>
        </div>
        <div className="gov-card p-3.5 text-center hover:-translate-y-0.5 transition-transform duration-200">
          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 uppercase font-semibold tracking-wider block">Resolved</span>
          <span className="gov-metric-value text-emerald-700 dark:text-emerald-400 mt-0.5 block">{countResolved}</span>
        </div>
      </div>

      {/* Filter Segmented Controls */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider mr-1">Filter Queue:</span>
        {(['ALL', 'CRITICAL', 'ASSIGNED', 'RESOLVED'] as const).map((filterKey) => (
          <button
            key={filterKey}
            onClick={() => setActiveFilter(filterKey)}
            className={`px-3 py-1 rounded-lg border transition cursor-pointer text-xs font-medium ${
              activeFilter === filterKey
                ? 'bg-[#0f2942] dark:bg-blue-600 text-white border-[#0f2942] dark:border-blue-500 font-semibold shadow-2xs'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-50'
            }`}
          >
            {filterKey === 'ALL' && `All (${wardComplaints.length})`}
            {filterKey === 'CRITICAL' && `Critical P1 (${countCritical})`}
            {filterKey === 'ASSIGNED' && `Dispatched (${countAssigned})`}
            {filterKey === 'RESOLVED' && `Resolved (${countResolved})`}
          </button>
        ))}
      </div>

      {/* Map View */}
      {viewMode === 'map' && (
        <div className="gov-card p-4 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-900 dark:text-white">Spatial Ward Incident Map</span>
            <span className="font-mono">{clusters.length} spatial clusters detected</span>
          </div>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
            <PuneMapPreview
              complaints={wardComplaints}
              clusters={clusters}
              onSelectComplaint={(c) => openComplaintDetail(c)}
              height="h-96"
            />
          </div>
        </div>
      )}

      {/* List / Table View */}
      {viewMode === 'list' && (
        <div className="gov-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-800 dark:text-slate-200 gov-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Grievance Issue</th>
                  <th>Locality & Section</th>
                  <th>Priority Tier</th>
                  <th>Current Status</th>
                  <th>Assigned Officer</th>
                  <th className="text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {wardComplaints.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-400">
                      No complaints match the current filter criteria in this ward.
                    </td>
                  </tr>
                ) : (
                  wardComplaints.map((c) => {
                    const catBadge = getCategoryBadge(c.category, language);
                    const prioBadge = getPriorityBadge(c.priorityScore.tier);
                    const statusBadge = getStatusBadge(c.status);
                    const isUrgent = c.priorityScore.tier === 'CRITICAL';

                    return (
                      <tr
                        key={c.complaintId}
                        className={`hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors ${
                          isUrgent ? 'bg-red-50/40 dark:bg-red-950/20' : ''
                        }`}
                      >
                        <td className="font-mono font-bold text-slate-900 dark:text-white whitespace-nowrap">
                          #{c.complaintId}
                        </td>
                        <td>
                          <span className="font-semibold text-slate-900 dark:text-white block line-clamp-1">{c.title}</span>
                          <span className={`text-[10px] font-semibold px-1 py-0.2 rounded border ${catBadge.color}`}>
                            {catBadge.label}
                          </span>
                        </td>
                        <td>
                          <div className="text-slate-800 dark:text-slate-200 font-medium truncate max-w-[150px]">
                            {c.location.sectionName || c.location.address}
                          </div>
                        </td>
                        <td className="whitespace-nowrap">
                          <span className={`inline-block px-1.5 py-0.5 rounded text-[11px] font-semibold font-mono ${prioBadge.bg}`}>
                            {c.priorityScore.tier} ({c.priorityScore.totalScore})
                          </span>
                        </td>
                        <td className="whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded text-[11px] font-medium border ${statusBadge.style}`}>
                            {statusBadge.label}
                          </span>
                        </td>
                        <td className="whitespace-nowrap text-slate-600 dark:text-slate-400">
                          {c.assignedOfficerName ? (
                            <span>{c.assignedOfficerName.split('(')[0]}</span>
                          ) : (
                            <span className="text-amber-700 dark:text-amber-400 font-medium italic">Unassigned</span>
                          )}
                        </td>
                        <td className="text-right whitespace-nowrap space-x-1">
                          {c.status === 'SUBMITTED' || c.status === 'UNDER_REVIEW' ? (
                            <button
                              onClick={() => {
                                setAssigningComplaint(c);
                                setSelectedDeptId(c.assignedDepartmentId || 'DEPT-ROADS');
                              }}
                              className="gov-btn-primary !px-2.5 !py-1"
                            >
                              Dispatch Squad
                            </button>
                          ) : (
                            <button
                              onClick={() => openComplaintDetail(c)}
                              className="gov-btn-secondary"
                            >
                              Examine
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* DISPATCH SQUAD MODAL */}
      {assigningComplaint && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-4 font-sans backdrop-blur-2xs">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-md rounded-xl shadow-2xl overflow-hidden flex flex-col transition-colors">
            <div className="px-4 py-3 bg-[#0f2942] dark:bg-[#091726] text-white flex items-center justify-between border-b border-[#0a1f33] dark:border-slate-800">
              <div>
                <h3 className="font-semibold text-sm">Dispatch Municipal Work Order</h3>
                <p className="text-[11px] text-slate-300 font-mono">#{assigningComplaint.complaintId}</p>
              </div>
              <button
                onClick={() => setAssigningComplaint(null)}
                className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-4 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                <span className="font-bold text-slate-900 dark:text-white block">{assigningComplaint.title}</span>
                <span className="text-slate-500 block mt-0.5">{assigningComplaint.location.sectionName || assigningComplaint.location.address}</span>
              </div>

              {assignError && (
                <div className="p-2.5 bg-red-50 text-red-800 rounded-lg border border-red-200">
                  {assignError}
                </div>
              )}

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  1. Designated Municipal Department:
                </label>
                <select
                  value={selectedDeptId}
                  onChange={(e) => {
                    setSelectedDeptId(e.target.value);
                    const defaultOff = INITIAL_OFFICERS.find(o => o.departmentId === e.target.value);
                    if (defaultOff) setSelectedOfficerId(defaultOff.id);
                  }}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs text-slate-800 dark:text-slate-200"
                >
                  {DEPARTMENTS.map(d => (
                    <option key={d.departmentId} value={d.departmentId}>
                      {d.name} ({d.slaHours.HIGH}h SLA)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  2. Lead Field Officer:
                </label>
                <select
                  value={selectedOfficerId}
                  onChange={(e) => setSelectedOfficerId(e.target.value)}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs text-slate-800 dark:text-slate-200"
                >
                  {INITIAL_OFFICERS
                    .filter(o => o.departmentId === selectedDeptId)
                    .map(o => (
                      <option key={o.id} value={o.id}>
                        {o.name} ({o.departmentName}) - {o.phone}
                      </option>
                    ))}
                </select>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setAssigningComplaint(null)}
                  className="gov-btn-secondary"
                >
                  Cancel
                </button>
                <button
                  disabled={isAssigning}
                  onClick={handleAssignSubmit}
                  className="gov-btn-primary"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isAssigning ? 'Mobilizing Squad...' : 'Dispatch Squad'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
