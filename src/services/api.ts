import { 
  Complaint, 
  IssueCluster, 
  NotificationItem, 
  AuditLogItem, 
  AnalyticsOverview, 
  PriorityWeights,
  UserProfile 
} from '../types';

let currentAuthToken: string | null = typeof window !== 'undefined' 
  ? localStorage.getItem('civicpulse_auth_token') 
  : null;

function getAuthHeaders(customHeaders: Record<string, string> = {}): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...customHeaders
  };
  if (currentAuthToken) {
    headers['Authorization'] = `Bearer ${currentAuthToken}`;
  }
  return headers;
}

export const api = {
  setAuthToken(token: string | null) {
    currentAuthToken = token;
    if (typeof window !== 'undefined') {
      if (token) {
        localStorage.setItem('civicpulse_auth_token', token);
      } else {
        localStorage.removeItem('civicpulse_auth_token');
      }
    }
  },

  getAuthToken(): string | null {
    return currentAuthToken;
  },

  // ==========================================
  // AUTHENTICATION APIs
  // ==========================================

  async register(payload: {
    name: string;
    email: string;
    password: string;
    phone: string;
    address?: string;
  }): Promise<{ user: UserProfile; token: string }> {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Registration failed');
    this.setAuthToken(data.token);
    return data;
  },

  async login(payload: { email: string; password: string }): Promise<{ user: UserProfile; token: string }> {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Login failed');
    this.setAuthToken(data.token);
    return data;
  },

  async getMe(): Promise<UserProfile | null> {
    if (!currentAuthToken) return null;
    const res = await fetch('/api/auth/me', {
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!data.success) {
      this.setAuthToken(null);
      return null;
    }
    return data.user;
  },

  async logout(): Promise<void> {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: getAuthHeaders()
      });
    } catch (err) {
      // Ignore network errors on logout
    }
    this.setAuthToken(null);
  },

  async forgotPassword(email: string): Promise<string> {
    const res = await fetch('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await res.json();
    return data.message || 'Password reset instructions have been dispatched.';
  },

  async updateProfile(payload: Partial<UserProfile>): Promise<UserProfile> {
    const res = await fetch('/api/auth/profile', {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Failed to update profile');
    return data.user;
  },

  // ==========================================
  // COMPLAINT WORKFLOW APIs
  // ==========================================

  async getComplaints(params?: { 
    role?: string; 
    areaId?: string; 
    status?: string; 
    priority?: string; 
    category?: string;
    citizenId?: string;
    assignedOnly?: string;
  }): Promise<Complaint[]> {
    const query = new URLSearchParams(params as any).toString();
    const res = await fetch(`/api/complaints${query ? `?${query}` : ''}`, {
      headers: getAuthHeaders()
    });
    const data = await res.json();
    return data.complaints || [];
  },

  async getComplaintById(id: string): Promise<Complaint> {
    const res = await fetch(`/api/complaints/${id}`, {
      headers: getAuthHeaders()
    });
    const data = await res.json();
    return data.complaint;
  },

  async submitComplaint(payload: any): Promise<{ complaint: Complaint; cluster?: IssueCluster }> {
    const res = await fetch('/api/complaints', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Failed to submit complaint');
    return data;
  },

  async checkDuplicateComplaints(payload: {
    latitude: number;
    longitude: number;
    category?: string;
    radiusMeters?: number;
  }): Promise<{ hasDuplicates: boolean; count: number; duplicates: any[] }> {
    const res = await fetch('/api/complaints/check-duplicate', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Failed to check duplicates');
    return data;
  },

  async updateComplaintStatus(id: string, payload: { status: string; changedBy?: string; role?: string; notes?: string }): Promise<Complaint> {
    const res = await fetch(`/api/complaints/${id}/status`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Failed to update status');
    return data.complaint;
  },

  async assignComplaint(id: string, payload: { managerId?: string; departmentId?: string; officerId?: string; assignedBy?: string }): Promise<Complaint> {
    const res = await fetch(`/api/complaints/${id}/assign`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Failed to assign complaint');
    return data.complaint;
  },

  async submitResolutionEvidence(id: string, payload: { officerId?: string; officerName?: string; afterImageUrl: string; remarks?: string }): Promise<Complaint> {
    const res = await fetch(`/api/complaints/${id}/resolution-evidence`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Failed to submit resolution evidence');
    return data.complaint;
  },

  async submitCitizenFeedback(id: string, payload: { confirmed: boolean; rating?: number; comments?: string }): Promise<Complaint> {
    const res = await fetch(`/api/complaints/${id}/feedback`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Failed to submit feedback');
    return data.complaint;
  },

  // ==========================================
  // AI & GEOSPATIAL APIs
  // ==========================================

  async analyseComplaintWithAI(payload: { text?: string; imageBase64?: string; lat?: number; lng?: number; accuracy?: number }): Promise<any> {
    const res = await fetch('/api/ai/analyse-complaint', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload)
    });
    return await res.json();
  },

  async sendChatMessage(payload: { messages: Array<{ role: string; content: string }>; language?: string }): Promise<any> {
    const res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload)
    });
    return await res.json();
  },

  async verifyResolutionWithAI(payload: { complaintId: string; beforeImageUrl?: string; afterImageUrl: string; remarks?: string }): Promise<any> {
    const res = await fetch('/api/ai/verify-resolution', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload)
    });
    return await res.json();
  },

  async getClusters(): Promise<IssueCluster[]> {
    const res = await fetch('/api/issues/clusters', { headers: getAuthHeaders() });
    const data = await res.json();
    return data.clusters || [];
  },

  async searchLocations(query: string): Promise<any[]> {
    const res = await fetch(`/api/geo/search?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    return data.results || [];
  },

  async reverseGeocode(latitude: number, longitude: number): Promise<any> {
    const res = await fetch('/api/geo/reverse', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ latitude, longitude })
    });
    const data = await res.json();
    return data.location;
  },

  async getGeoContext(latitude: number, longitude: number, accuracy?: number): Promise<any> {
    const res = await fetch('/api/geo/context', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ latitude, longitude, accuracy })
    });
    const data = await res.json();
    return data.context;
  },

  async resolveLocation(latitude: number, longitude: number): Promise<any> {
    const res = await fetch('/api/locations/resolve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ latitude, longitude })
    });
    const data = await res.json();
    return data.location;
  },

  // ==========================================
  // MANAGEMENT & ADMIN APIs
  // ==========================================

  async getAnalytics(): Promise<AnalyticsOverview> {
    const res = await fetch('/api/analytics/overview', { headers: getAuthHeaders() });
    const data = await res.json();
    return data.analytics;
  },

  async getNotifications(role?: string): Promise<NotificationItem[]> {
    const res = await fetch(`/api/notifications${role ? `?role=${role}` : ''}`, { headers: getAuthHeaders() });
    const data = await res.json();
    return data.notifications || [];
  },

  async markNotificationRead(id: string): Promise<void> {
    await fetch(`/api/notifications/${id}/read`, { 
      method: 'PATCH',
      headers: getAuthHeaders()
    });
  },

  async getAuditLogs(): Promise<AuditLogItem[]> {
    const res = await fetch('/api/audit-logs', { headers: getAuthHeaders() });
    const data = await res.json();
    return data.auditLogs || [];
  },

  async getAdminConfig(): Promise<any> {
    const res = await fetch('/api/admin/config', { headers: getAuthHeaders() });
    return await res.json();
  },

  async updateAdminConfig(newWeights: Partial<PriorityWeights>): Promise<any> {
    const res = await fetch('/api/admin/config', {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ newWeights })
    });
    return await res.json();
  }
};
