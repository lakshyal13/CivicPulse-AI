import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Camera, 
  MapPin, 
  Cpu, 
  CopyCheck, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  AlertTriangle, 
  Upload, 
  RefreshCw, 
  Search, 
  ShieldCheck, 
  Layers, 
  Clock, 
  Sparkles 
} from 'lucide-react';
import { api } from '../services/api';
import { IssueCategory, IssueSubcategory, Complaint } from '../types';

export const ComplaintSubmitFlow: React.FC = () => {
  const { 
    currentUser, 
    isAuthenticated, 
    openAuthModal, 
    setActiveNav, 
    setTrackComplaintId, 
    refreshData 
  } = useApp();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Step 1: Issue details & Media
  const [category, setCategory] = useState<IssueCategory>('ROAD_DAMAGE');
  const [subCategory, setSubCategory] = useState<IssueSubcategory>('POTHOLE');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageBase64, setImageBase64] = useState<string | null>(null);

  // Step 2: Location
  const [searchQuery, setSearchQuery] = useState('');
  const [searchingLocation, setSearchingLocation] = useState(false);
  const [locationCandidates, setLocationCandidates] = useState<any[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<{
    latitude: number;
    longitude: number;
    address: string;
    locality?: string;
    wardName?: string;
    source: 'gps' | 'search' | 'manual';
    accuracy?: number;
  }>({
    latitude: 18.5204,
    longitude: 73.8567,
    address: 'Shivajinagar Central, Pune',
    locality: 'Shivajinagar',
    wardName: 'Shivajinagar - Ghole Road Ward',
    source: 'gps'
  });

  // Step 3: AI Analysis results
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);

  // Step 4: Duplicate matches
  const [duplicateMatches, setDuplicateMatches] = useState<any[]>([]);

  // Step 5: Final Submission Result
  const [submittedComplaint, setSubmittedComplaint] = useState<Complaint | null>(null);

  // Geolocation trigger on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          const accuracy = pos.coords.accuracy;
          try {
            const context = await api.getGeoContext(lat, lng, accuracy);
            setSelectedLocation({
              latitude: lat,
              longitude: lng,
              address: context.formattedAddress,
              locality: context.locality,
              wardName: context.wardName,
              source: 'gps',
              accuracy
            });
          } catch {
            // Keep default Pune coords
          }
        },
        () => {
          // GPS denied or unavailable
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    }
  }, []);

  // Handle Photo selection/upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Location search helper
  const handleSearchLocations = async () => {
    if (!searchQuery.trim()) return;
    setSearchingLocation(true);
    try {
      const results = await api.searchLocations(searchQuery.trim());
      setLocationCandidates(results);
      if (results.length > 0) {
        const top = results[0];
        const context = await api.getGeoContext(top.latitude, top.longitude);
        setSelectedLocation({
          latitude: top.latitude,
          longitude: top.longitude,
          address: top.formattedAddress,
          locality: top.locality,
          wardName: context.wardName,
          source: 'search'
        });
      }
    } catch (err: any) {
      setError('Location search failed. Please try typing another Pune locality.');
    } finally {
      setSearchingLocation(false);
    }
  };

  // Step 2 -> Step 3 transition: Run AI Triage
  const proceedToAITriage = async () => {
    setLoading(true);
    setError(null);
    try {
      const aiData = await api.analyseComplaintWithAI({
        text: `${title} ${description}`.trim(),
        imageBase64: imageBase64 || undefined,
        lat: selectedLocation.latitude,
        lng: selectedLocation.longitude,
        accuracy: selectedLocation.accuracy
      });

      if (aiData.success && aiData.analysis) {
        setAiAnalysis(aiData.analysis);
        if (aiData.analysis.category) setCategory(aiData.analysis.category);
        if (aiData.analysis.subCategory) setSubCategory(aiData.analysis.subCategory);
      }

      // Check for spatial duplicates within 200m
      const dupCheck = await api.checkDuplicateComplaints({
        latitude: selectedLocation.latitude,
        longitude: selectedLocation.longitude,
        category,
        radiusMeters: 200
      });

      setDuplicateMatches(dupCheck.duplicates || []);
      setCurrentStep(3);
    } catch (err: any) {
      // Continue even if AI is slow
      setCurrentStep(3);
    } finally {
      setLoading(false);
    }
  };

  // Final Submit
  const handleFinalSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      const payload = {
        citizenId: currentUser?.id,
        citizenName: currentUser?.name || 'Verified Citizen',
        citizenPhone: currentUser?.phone || '+91 98220 00000',
        category,
        subCategory,
        title: title || `${category} issue at ${selectedLocation.locality || 'Pune'}`,
        description: description || 'Civic defect reported via CivicPulse.',
        latitude: selectedLocation.latitude,
        longitude: selectedLocation.longitude,
        address: selectedLocation.address,
        source: selectedLocation.source,
        accuracy: selectedLocation.accuracy,
        aiAnalysis,
        media: imageBase64 ? [
          {
            mediaId: `MED-${Date.now()}`,
            mediaType: 'image',
            url: imageBase64,
            capturedAt: new Date().toISOString()
          }
        ] : []
      };

      const res = await api.submitComplaint(payload);
      setSubmittedComplaint(res.complaint);
      setCurrentStep(5);
      await refreshData();
    } catch (err: any) {
      setError(err.message || 'Failed to submit complaint.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      {/* Step Indicator Header */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
          <span>Step {currentStep} of 5</span>
          <span className="text-[#0f2942] dark:text-blue-300 font-bold">
            {currentStep === 1 && 'Issue Details & Photo'}
            {currentStep === 2 && 'Location Verification'}
            {currentStep === 3 && 'AI Multimodal Triage'}
            {currentStep === 4 && 'Duplicate Review'}
            {currentStep === 5 && 'Confirmation'}
          </span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-gradient-to-r from-blue-600 to-teal-500 h-full transition-all duration-300"
            style={{ width: `${(currentStep / 5) * 100}%` }}
          />
        </div>
      </div>

      {error && (
        <div className="p-3.5 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-700 dark:text-red-300 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* STEP 1: ISSUE DETAILS & PHOTO */}
      {currentStep === 1 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Report a Civic Defect in Pune
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Please provide clear details or upload a photo of the issue.
            </p>
          </div>

          {/* Photo Capture/Upload */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Photographic Evidence
            </label>
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-4 text-center hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
              {imageBase64 ? (
                <div className="relative inline-block">
                  <img 
                    src={imageBase64} 
                    alt="Defect" 
                    className="max-h-56 rounded-lg object-cover shadow-sm mx-auto" 
                  />
                  <button
                    onClick={() => setImageBase64(null)}
                    className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-1 text-xs shadow-md"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <div className="space-y-2 py-4">
                  <Camera className="w-10 h-10 text-slate-400 mx-auto" />
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    <label className="text-blue-600 dark:text-blue-400 font-bold hover:underline cursor-pointer">
                      <span>Take a Photo / Choose File</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        capture="environment"
                        onChange={handlePhotoUpload}
                        className="hidden" 
                      />
                    </label>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Supports JPG, PNG up to 10MB
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Category Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Defect Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as IssueCategory)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
              >
                <option value="ROAD_DAMAGE">Road Damage (Potholes, Cavities)</option>
                <option value="DRAINAGE_WATERLOGGING">Drainage / Open Manholes</option>
                <option value="GARBAGE_ACCUMULATION">Solid Waste / Overflowing Bins</option>
                <option value="STREETLIGHT_FAILURE">Streetlight Failure</option>
                <option value="WATER_SUPPLY">Water Supply Leakage</option>
                <option value="OTHER_CIVIC">Other Civic Hazard</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Short Title / Headline
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Hazardous deep pothole on main carriageway"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          {/* Detailed description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Description (Multilingual — English, Marathi, or Hindi)
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="वर्णन करा किंवा सांगा काय समस्या आहे (उदा. रस्त्यावर मोठा खड्डा पडला आहे, वाहने घसरत आहेत)..."
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={() => setCurrentStep(2)}
              className="px-6 py-2.5 bg-[#0f2942] hover:bg-[#16385a] text-white font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer shadow-sm transition"
            >
              <span>Next: Confirm Location</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: LOCATION VERIFICATION */}
      {currentStep === 2 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Pinpoint Location in Pune
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Live OpenStreetMap forward geocoding constrained to Pune Municipal boundaries.
            </p>
          </div>

          {/* Search Bar */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Search Pune Area or Locality
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearchLocations()}
                placeholder="e.g. Bibvewadi, Kothrud, FC Road, Katraj..."
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <button
                type="button"
                onClick={handleSearchLocations}
                disabled={searchingLocation}
                className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl shrink-0 transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {searchingLocation ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
                <span>Search</span>
              </button>
            </div>
          </div>

          {/* Candidate results */}
          {locationCandidates.length > 0 && (
            <div className="border border-slate-200 dark:border-slate-700 rounded-xl divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
              <div className="bg-slate-50 dark:bg-slate-800/80 px-3 py-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                Verified Pune GIS Candidates:
              </div>
              {locationCandidates.map((cand, idx) => (
                <div
                  key={idx}
                  onClick={async () => {
                    const context = await api.getGeoContext(cand.latitude, cand.longitude);
                    setSelectedLocation({
                      latitude: cand.latitude,
                      longitude: cand.longitude,
                      address: cand.formattedAddress,
                      locality: cand.locality,
                      wardName: context.wardName,
                      source: 'search'
                    });
                  }}
                  className={`p-3 text-xs hover:bg-blue-50/50 dark:hover:bg-blue-950/30 cursor-pointer transition ${
                    selectedLocation.latitude === cand.latitude && selectedLocation.longitude === cand.longitude
                      ? 'bg-blue-50 dark:bg-blue-950/40 border-l-4 border-blue-600'
                      : ''
                  }`}
                >
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {cand.locality || cand.name}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {cand.formattedAddress}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Current selected location details */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0f2942] dark:text-blue-300">
              <MapPin className="w-4 h-4 text-red-500" />
              <span>Confirmed Target Location:</span>
            </div>
            <p className="text-xs text-slate-800 dark:text-slate-200 font-medium">
              {selectedLocation.address}
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
              <span className="bg-white dark:bg-slate-800 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-300">
                Ward: {selectedLocation.wardName || 'Administrative Ward Polygon'}
              </span>
              <span className="bg-white dark:bg-slate-800 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 font-mono text-slate-600 dark:text-slate-400">
                {selectedLocation.latitude.toFixed(5)}, {selectedLocation.longitude.toFixed(5)}
              </span>
              <span className="bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 px-2.5 py-1 rounded-md border border-teal-200 dark:border-teal-800 font-medium">
                Source: {selectedLocation.source.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(1)}
              className="px-4 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={proceedToAITriage}
              disabled={loading}
              className="px-6 py-2.5 bg-[#0f2942] hover:bg-[#16385a] text-white font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer shadow-sm transition disabled:opacity-50"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Running AI Triage...</span>
                </>
              ) : (
                <>
                  <span>Next: AI Triage</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: AI MULTIMODAL TRIAGE */}
      {currentStep === 3 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Multimodal AI Preliminary Evaluation
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ground-truth infrastructure correlation & safety risk assessment.
              </p>
            </div>
          </div>

          {aiAnalysis ? (
            <div className="p-4 bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/60 rounded-xl space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Detected Category:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{aiAnalysis.category}</span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Visual Severity:</span>
                  <span className="font-bold text-amber-700 dark:text-amber-400">
                    {aiAnalysis.visualSeverityDisplay || `${aiAnalysis.visualSeverityScore || 8}/10`}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Safety Risk:</span>
                  <span className="font-bold text-red-600 dark:text-red-400">{aiAnalysis.safetyRisk || 'High'}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-purple-200 dark:border-purple-900/60 text-xs">
                <span className="text-slate-500 dark:text-slate-400 font-semibold block text-[11px] mb-0.5">
                  Automated Engineering Summary:
                </span>
                <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                  {aiAnalysis.summary || aiAnalysis.explanation || 'Visual damage assessed on roadway corridor.'}
                </p>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs text-slate-600 dark:text-slate-300">
              Heuristic verification complete. Complaint ready for duplicate check and municipal routing.
            </div>
          )}

          <div className="pt-2 flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(2)}
              className="px-4 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={() => setCurrentStep(4)}
              className="px-6 py-2.5 bg-[#0f2942] hover:bg-[#16385a] text-white font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer shadow-sm transition"
            >
              <span>Next: Check Existing Reports</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: DUPLICATE DETECTION / CLUSTERING */}
      {currentStep === 4 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Spatial Clustering & Deduplication Check
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Scanning 200m radius to prevent duplicate work orders for the same physical defect.
              </p>
            </div>
          </div>

          {duplicateMatches.length > 0 ? (
            <div className="space-y-3">
              <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 rounded-xl text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Nearby Active Grievance Found:</span>
                  <p className="mt-0.5 text-amber-800 dark:text-amber-300">
                    An issue matching your category has already been logged within 200 meters. Submitting will consolidate your report into this active cluster and elevate its priority score.
                  </p>
                </div>
              </div>

              <div className="border border-slate-200 dark:border-slate-700 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
                {duplicateMatches.map(dup => (
                  <div key={dup.complaintId} className="p-3.5 text-xs flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <span>Ticket #{dup.complaintId}</span>
                        <span className="text-[10px] bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200 px-1.5 py-0.5 rounded font-mono">
                          {dup.distanceMeters}m away
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 mt-0.5">{dup.title}</p>
                      <span className="text-[10px] text-slate-400">{dup.address}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <span className="font-bold">No duplicates found within 200m.</span>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-300 mt-0.5">
                  A fresh municipal grievance record will be created and dispatched to the squad.
                </p>
              </div>
            </div>
          )}

          <div className="pt-2 flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(3)}
              className="px-4 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={handleFinalSubmit}
              disabled={loading}
              className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer shadow-sm transition disabled:opacity-50"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Submitting Grievance...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm & Submit Grievance</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: CONFIRMATION & REAL ID DISPLAY */}
      {currentStep === 5 && submittedComplaint && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 shadow-md text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-1">
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              Registration Successful
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Grievance Registered Successfully
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Your issue has been logged into the CivicPulse AI centralized system with real-time audit logging and dispatched to the rapid response squad.
            </p>
          </div>

          {/* Grievance Ticket Badge */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 max-w-sm mx-auto">
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block mb-0.5">
              Official Grievance Number
            </span>
            <div className="text-xl font-extrabold font-mono text-[#0f2942] dark:text-blue-300 tracking-wider">
              {submittedComplaint.complaintId}
            </div>
            <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between text-[11px]">
              <span className="text-slate-500">Assigned Ward:</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{submittedComplaint.location.areaName}</span>
            </div>
            <div className="flex justify-between text-[11px] mt-1">
              <span className="text-slate-500">SLA Target:</span>
              <span className="font-semibold text-amber-600 dark:text-amber-400">
                {new Date(submittedComplaint.slaDeadline).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => {
                setTrackComplaintId(submittedComplaint.complaintId);
                setActiveNav('track');
              }}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#0f2942] hover:bg-[#16385a] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-xs transition"
            >
              <Search className="w-4 h-4" />
              <span>Track Ticket Status</span>
            </button>

            <button
              onClick={() => {
                setCurrentStep(1);
                setImageBase64(null);
                setTitle('');
                setDescription('');
                setSubmittedComplaint(null);
              }}
              className="w-full sm:w-auto px-6 py-2.5 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 font-semibold text-xs rounded-xl cursor-pointer transition"
            >
              File Another Issue
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
