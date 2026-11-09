/**
 * CivicPulse Production Type Definitions
 * Municipal Civic Grievance Management System
 */

export type UserRole = 'CITIZEN' | 'OFFICER' | 'DEPARTMENT_ADMIN' | 'SYSTEM_ADMIN';
export type ThemeMode = 'light' | 'dark' | 'system';

export type IssueCategory = 
  | 'ROAD_DAMAGE' 
  | 'GARBAGE_ACCUMULATION' 
  | 'DRAINAGE_WATERLOGGING' 
  | 'STREETLIGHT_FAILURE' 
  | 'WATER_SUPPLY' 
  | 'OTHER_CIVIC';

export type IssueSubcategory =
  | 'POTHOLE'
  | 'ROAD_CAVE_IN'
  | 'PAVEMENT_DAMAGE'
  | 'OVERFLOWING_BIN'
  | 'DUMPING_SITE'
  | 'MANHOLE_OPEN'
  | 'DRAIN_CLOGGED'
  | 'STREETLIGHT_OFF'
  | 'POLE_DAMAGED'
  | 'WATER_LEAK'
  | 'GENERAL_HAZARD';

export type ComplaintStatus = 
  | 'SUBMITTED' 
  | 'UNDER_REVIEW' 
  | 'ASSIGNED' 
  | 'IN_PROGRESS' 
  | 'RESOLVED' 
  | 'CITIZEN_VERIFICATION' 
  | 'CLOSED' 
  | 'REJECTED';

export type PriorityTier = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export type InfrastructureTierType = 
  | 'NATIONAL_HIGHWAY' 
  | 'HIGHWAY_ARTERY' 
  | 'COMMERCIAL_CORRIDOR' 
  | 'SCHOOL_HOSPITAL_ZONE' 
  | 'RESIDENTIAL' 
  | 'PERIPHERAL';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  departmentId?: string;
  departmentName?: string;
  wardId?: string;
  wardName?: string;
  organization?: string;
  address?: string;
  createdAt: string;
}

export interface AuthSession {
  user: UserProfile;
  token: string;
}

export interface LocationData {
  latitude: number;
  longitude: number;
  address: string;
  landmark?: string;
  areaId: string;
  areaName: string;
  sectionId?: string;
  sectionName?: string;
  pincode?: string;
  locality?: string;
  roadName?: string;
  roadClassification?: string;
  infrastructureType?: InfrastructureTierType;
  infrastructureContext?: string;
  isInfrastructureContextAvailable?: boolean;
  accuracy?: number; // GPS accuracy in meters
  source?: 'gps' | 'map_pin' | 'search';
  placeId?: string;
}

export interface PriorityBreakdown {
  visualSeverityScore: number;     // weight 30%
  safetyRiskScore: number;         // weight 20%
  infrastructureScore: number;     // weight 20%
  relatedReportsScore: number;     // weight 15%
  ageScore: number;                // weight 10%
  confidenceScore: number;         // weight 5%
  totalScore: number;              // 0 - 100
  tier: PriorityTier;
  reasons: string[];
  summaryReason?: string;
  whyExplanation?: string;
}

export interface PriorityWeights {
  visualSeverity: number;     // 30
  safetyRisk: number;         // 20
  infrastructure: number;     // 20
  relatedReports: number;     // 15
  complaintAge: number;       // 10
  confidenceQuality: number;  // 5
}

export interface ResolutionEvidence {
  evidenceId: string;
  complaintId: string;
  officerId: string;
  officerName: string;
  afterImageUrl: string;
  remarks: string;
  submittedAt: string;
  aiVerification?: {
    verified: boolean;
    verdict?: 'VERIFIED' | 'NOT_VERIFIED';
    confidenceScore: number; // 0-100
    visualDiffSummary: string;
    residualRiskFlag: boolean;
    recommendation: 'APPROVE_RESOLUTION' | 'REQUIRES_REWORK' | 'INCONCLUSIVE';
    notes: string;
    modelUsed?: string;
  };
}

export interface CitizenFeedback {
  confirmed: boolean;
  rating: number; // 1 to 5
  comments?: string;
  timestamp: string;
}

export interface ComplaintMedia {
  mediaId: string;
  mediaType: 'image' | 'video';
  url: string;
  caption?: string;
  capturedAt: string;
}

export interface StatusHistoryItem {
  id: string;
  fromStatus: ComplaintStatus;
  toStatus: ComplaintStatus;
  changedBy: string;
  role: string;
  timestamp: string;
  notes?: string;
}

export interface AreaSection {
  sectionId: string;
  name: string;
  managerId: string;
  managerName: string;
  criticalityTier: string;
}

export interface AreaZone {
  areaId: string;
  name: string;
  zone: string;
  activeManagerId: string;
  activeManagerName: string;
  sections: AreaSection[];
}

export interface Complaint {
  complaintId: string; // e.g. CP-2026-004821
  citizenId: string;
  citizenName: string;
  citizenEmail?: string;
  citizenPhone: string;
  category: IssueCategory;
  subCategory: IssueSubcategory;
  title: string;
  description: string;
  media: ComplaintMedia[];
  location: LocationData;
  clusterId?: string;
  clusterCount?: number;
  priorityScore: PriorityBreakdown;
  severity?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: ComplaintStatus;
  assignedManagerId?: string;
  assignedManagerName?: string;
  assignedDepartmentId?: string;
  assignedDepartmentName?: string;
  assignedOfficerId?: string;
  assignedOfficerName?: string;
  slaDeadline: string; // ISO String
  isEscalated: boolean;
  resolutionEvidence?: ResolutionEvidence;
  citizenFeedback?: CitizenFeedback;
  history: StatusHistoryItem[];
  languageDetected: 'en' | 'mr' | 'hi';
  aiMetadata: {
    modelConfidence: number;
    severitySignal: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    safetyRisk: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    entitiesDetected: string[];
    needsHumanReview: boolean;
    aiSummary: string;
    departmentRecommendation?: string;
    aiReasoning?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface IssueCluster {
  clusterId: string;
  primaryComplaintId: string;
  category: IssueCategory;
  title: string;
  areaId: string;
  sectionId: string;
  locationSummary: string;
  latitude: number;
  longitude: number;
  radiusMeters: number;
  reportCount: number;
  memberComplaintIds: string[];
  consolidatedPriority: number;
  status: ComplaintStatus;
  createdAt: string;
  updatedAt: string;
}

export interface DepartmentInfo {
  departmentId: string;
  name: string;
  code: string;
  headName: string;
  slaHours: {
    CRITICAL: number;
    HIGH: number;
    MEDIUM: number;
    LOW: number;
  };
}

export interface NotificationItem {
  id: string;
  recipientRole?: UserRole | 'citizen' | 'manager' | 'officer' | 'admin' | string;
  recipientId: string;
  complaintId: string;
  title: string;
  message: string;
  type: 'ASSIGNMENT' | 'STATUS_CHANGE' | 'ESCALATION' | 'RESOLUTION_READY' | 'FEEDBACK_RECEIVED' | 'AI_ALERT';
  read: boolean;
  timestamp: string;
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  targetId: string;
  details: string;
}

export interface AnalyticsOverview {
  totalComplaints: number;
  activeIssues: number;
  resolvedIssues: number;
  clustersConsolidated: number;
  dispatchesSaved: number;
  avgResolutionHours: number;
  slaComplianceRate: number;
  priorityCounts: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  categoryCounts: Record<IssueCategory, number>;
  wardCounts: Record<string, number>;
  ageingBreakdown: {
    under24h: number;
    under48h: number;
    under7d: number;
    over7d: number;
  };
  resolutionQuality: {
    verifiedSuccessRate: number;
    disputedCount: number;
    reopenedCount: number;
  };
}
