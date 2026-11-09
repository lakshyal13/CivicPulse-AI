import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Complaint, IssueCluster, NotificationItem, UserRole, UserProfile, ThemeMode } from '../types';
import { api } from '../services/api';
import { LanguageCode, TRANSLATIONS } from '../utils/i18n';

export type ActiveNavPage = 
  | 'home' 
  | 'report' 
  | 'track' 
  | 'how-it-works' 
  | 'help' 
  | 'citizen-dashboard' 
  | 'officer-dashboard' 
  | 'manager-dashboard' 
  | 'admin-dashboard';

interface AppContextType {
  // Authentication & RBAC
  currentUser: UserProfile | null;
  userRole: UserRole;
  isAuthenticated: boolean;
  token: string | null;
  login: (credentials: { email: string; password: string }) => Promise<void>;
  register: (data: { name: string; email: string; password: string; phone: string; address?: string }) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
  
  // Auth Modal Controls
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  authModalMode: 'login' | 'register' | 'forgot';
  setAuthModalMode: (mode: 'login' | 'register' | 'forgot') => void;
  openAuthModal: (mode?: 'login' | 'register' | 'forgot') => void;

  // Navigation
  activeNav: ActiveNavPage;
  setActiveNav: (page: ActiveNavPage) => void;
  trackComplaintId: string | null;
  setTrackComplaintId: (id: string | null) => void;

  // Language & Theming
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  resolvedTheme: 'light' | 'dark';
  t: typeof TRANSLATIONS['en'];

  // Core Data
  complaints: Complaint[];
  clusters: IssueCluster[];
  notifications: NotificationItem[];
  unreadNotifsCount: number;
  loading: boolean;
  selectedComplaint: Complaint | null;
  setSelectedComplaint: (c: Complaint | null) => void;
  isDetailModalOpen: boolean;
  setIsDetailModalOpen: (open: boolean) => void;
  openComplaintDetail: (complaint: Complaint) => void;
  refreshData: () => Promise<void>;
  markNotificationRead: (id: string) => Promise<void>;

  // Complaint submission trigger
  startNewComplaint: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Theme state
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('civicpulse_theme');
      if (saved && ['light', 'dark', 'system'].includes(saved)) {
        return saved as ThemeMode;
      }
    } catch {}
    return 'light';
  });

  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
    try {
      localStorage.setItem('civicpulse_theme', mode);
    } catch {}
  };

  useEffect(() => {
    const updateTheme = () => {
      let isDark = false;
      if (theme === 'dark') {
        isDark = true;
      } else if (theme === 'light') {
        isDark = false;
      } else {
        isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      }
      setResolvedTheme(isDark ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', isDark);
    };

    updateTheme();

    if (theme === 'system') {
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      const listener = () => updateTheme();
      media.addEventListener('change', listener);
      return () => media.removeEventListener('change', listener);
    }
  }, [theme]);

  // Language state
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem('civicpulse_language');
      if (saved && ['en', 'mr', 'hi'].includes(saved)) {
        return saved as LanguageCode;
      }
    } catch {}
    return 'en';
  });

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('civicpulse_language', lang);
    } catch {}
  };

  // Auth state
  const [token, setToken] = useState<string | null>(api.getAuthToken());
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | 'forgot'>('login');

  const openAuthModal = (mode: 'login' | 'register' | 'forgot' = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  // Navigation state
  const [activeNav, setActiveNavState] = useState<ActiveNavPage>(() => {
    try {
      const saved = localStorage.getItem('civicpulse_nav');
      if (saved) return saved as ActiveNavPage;
    } catch {}
    return 'home';
  });

  const setActiveNav = (page: ActiveNavPage) => {
    setActiveNavState(page);
    try {
      localStorage.setItem('civicpulse_nav', page);
    } catch {}
  };

  const [trackComplaintId, setTrackComplaintId] = useState<string | null>(null);

  // Complaints & Notifications data
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [clusters, setClusters] = useState<IssueCluster[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState<boolean>(false);

  // Load authenticated user on bootstrap
  useEffect(() => {
    const bootstrapUser = async () => {
      if (token) {
        try {
          const user = await api.getMe();
          if (user) {
            setCurrentUser(user);
          } else {
            setToken(null);
          }
        } catch {
          setToken(null);
          setCurrentUser(null);
        }
      }
    };
    bootstrapUser();
  }, []);

  const refreshData = async () => {
    try {
      setLoading(true);
      // Strictly prevent data leaks: do not fetch complaints or clusters if unauthenticated
      if (!api.getAuthToken() || !currentUser) {
        setComplaints([]);
        setClusters([]);
        setNotifications([]);
        setLoading(false);
        return;
      }

      const userRole = currentUser?.role || 'CITIZEN';
      const [fetchedComplaints, fetchedClusters, fetchedNotifs] = await Promise.all([
        api.getComplaints(),
        api.getClusters(),
        api.getNotifications(userRole)
      ]);
      setComplaints(fetchedComplaints);
      setClusters(fetchedClusters);
      setNotifications(fetchedNotifs);

      if (selectedComplaint) {
        const updated = fetchedComplaints.find(c => c.complaintId === selectedComplaint.complaintId);
        if (updated) setSelectedComplaint(updated);
      }
    } catch (err) {
      console.error('Error refreshing data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser) {
      refreshData();
    } else {
      setComplaints([]);
      setClusters([]);
      setNotifications([]);
      setLoading(false);
    }
  }, [currentUser]);

  const login = async (credentials: { email: string; password: string }) => {
    const res = await api.login(credentials);
    setToken(res.token);
    setCurrentUser(res.user);
    setAuthModalOpen(false);

    // Route to appropriate view based on role
    if (res.user.role === 'OFFICER') {
      setActiveNav('officer-dashboard');
    } else if (res.user.role === 'DEPARTMENT_ADMIN') {
      setActiveNav('manager-dashboard');
    } else if (res.user.role === 'SYSTEM_ADMIN') {
      setActiveNav('admin-dashboard');
    } else {
      setActiveNav('citizen-dashboard');
    }
    await refreshData();
  };

  const register = async (data: { name: string; email: string; password: string; phone: string; address?: string }) => {
    const res = await api.register(data);
    setToken(res.token);
    setCurrentUser(res.user);
    setAuthModalOpen(false);
    setActiveNav('citizen-dashboard');
    await refreshData();
  };

  const logout = async () => {
    await api.logout();
    setToken(null);
    setCurrentUser(null);
    setComplaints([]);
    setClusters([]);
    setNotifications([]);
    setSelectedComplaint(null);
    setActiveNav('home');
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    const updated = await api.updateProfile(updates);
    setCurrentUser(updated);
  };

  const markNotificationRead = async (id: string) => {
    try {
      await api.markNotificationRead(id);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    } catch (err) {
      console.error('Failed to mark notification read:', err);
    }
  };

  const openComplaintDetail = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
    setIsDetailModalOpen(true);
  };

  const startNewComplaint = () => {
    setActiveNav('report');
  };

  const userRole: UserRole = currentUser?.role || 'CITIZEN';
  const isAuthenticated = Boolean(currentUser && token);
  const unreadNotifsCount = notifications.filter(n => !n.read).length;
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  return (
    <AppContext.Provider
      value={{
        currentUser,
        userRole,
        isAuthenticated,
        token,
        login,
        register,
        logout,
        updateProfile,
        authModalOpen,
        setAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        openAuthModal,
        activeNav,
        setActiveNav,
        trackComplaintId,
        setTrackComplaintId,
        language,
        setLanguage,
        theme,
        setTheme,
        resolvedTheme,
        t,
        complaints,
        clusters,
        notifications,
        unreadNotifsCount,
        loading,
        selectedComplaint,
        setSelectedComplaint,
        isDetailModalOpen,
        setIsDetailModalOpen,
        openComplaintDetail,
        refreshData,
        markNotificationRead,
        startNewComplaint
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
