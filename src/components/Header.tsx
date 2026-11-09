import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Building2, 
  Search, 
  PlusCircle, 
  Bell, 
  User, 
  LogOut, 
  Sun, 
  Moon, 
  Globe, 
  Menu, 
  X, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  FileText, 
  HelpCircle,
  LayoutDashboard
} from 'lucide-react';
import { LanguageCode } from '../utils/i18n';

export const Header: React.FC = () => {
  const { 
    currentUser, 
    userRole, 
    isAuthenticated, 
    login,
    logout, 
    openAuthModal, 
    activeNav, 
    setActiveNav,
    theme, 
    setTheme, 
    language, 
    setLanguage, 
    notifications, 
    unreadNotifsCount, 
    markNotificationRead,
    openComplaintDetail,
    complaints
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifDropdownOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNav = (nav: typeof activeNav) => {
    setActiveNav(nav);
    setMobileMenuOpen(false);
  };

  const getRoleLabel = () => {
    switch (userRole) {
      case 'OFFICER': return 'Field Officer';
      case 'DEPARTMENT_ADMIN': return 'Ward Manager';
      case 'SYSTEM_ADMIN': return 'System Admin';
      default: return 'Citizen';
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0f2942] text-white border-b border-[#1b3d60] shadow-sm">
      {/* Main navigation bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand identity with provided logo */}
        <div 
          onClick={() => handleNav('home')} 
          className="flex items-center cursor-pointer select-none py-1"
        >
          <div className="flex items-center justify-center py-0.5">
            <img 
              src="/assets/aistudio/Gemini_Generated_Image_gaqiltgaqiltgaqi__2__f1847d32.png" 
              alt="CivicPulse AI Logo" 
              className="h-[100px] w-auto object-contain brightness-0 invert hover:opacity-90 transition"
            />
          </div>
        </div>

        {/* Desktop links - Only available for authenticated sessions */}
        {isAuthenticated ? (
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <button
              onClick={() => handleNav('home')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                activeNav === 'home' 
                  ? 'bg-white/15 text-white shadow-xs' 
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => handleNav('report')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                activeNav === 'report' 
                  ? 'bg-amber-500 text-slate-950 shadow-xs' 
                  : 'text-amber-300 hover:text-amber-200 hover:bg-amber-500/10'
              }`}
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Report Grievance</span>
            </button>

            <button
              onClick={() => handleNav('track')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                activeNav === 'track' 
                  ? 'bg-white/15 text-white shadow-xs' 
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>Track Status</span>
            </button>

            <button
              onClick={() => handleNav('how-it-works')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                activeNav === 'how-it-works' 
                  ? 'bg-white/15 text-white shadow-xs' 
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              How It Works
            </button>

            {/* Role-specific dashboard direct links */}
            {userRole === 'SYSTEM_ADMIN' && (
              <>
                <button
                  onClick={() => handleNav('admin-dashboard')}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                    activeNav === 'admin-dashboard'
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'text-emerald-300 hover:text-white hover:bg-emerald-600/20'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>City Admin Console</span>
                </button>
                <button
                  onClick={() => handleNav('manager-dashboard')}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                    activeNav === 'manager-dashboard'
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'text-amber-300 hover:text-white hover:bg-amber-500/20'
                  }`}
                >
                  <span>Ward Triage</span>
                </button>
                <button
                  onClick={() => handleNav('officer-dashboard')}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                    activeNav === 'officer-dashboard'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-blue-300 hover:text-white hover:bg-blue-500/20'
                  }`}
                >
                  <span>Field Squads</span>
                </button>
              </>
            )}

            {userRole === 'DEPARTMENT_ADMIN' && (
              <>
                <button
                  onClick={() => handleNav('manager-dashboard')}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                    activeNav === 'manager-dashboard'
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'text-amber-300 hover:text-white hover:bg-amber-500/20'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Ward Triage Queue</span>
                </button>
                <button
                  onClick={() => handleNav('officer-dashboard')}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                    activeNav === 'officer-dashboard'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-blue-300 hover:text-white hover:bg-blue-500/20'
                  }`}
                >
                  <span>Field Maintenance</span>
                </button>
              </>
            )}

            {userRole === 'OFFICER' && (
              <button
                onClick={() => handleNav('officer-dashboard')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                  activeNav === 'officer-dashboard'
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-teal-300 hover:text-white hover:bg-teal-500/20'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Field Work Orders</span>
              </button>
            )}

            {userRole === 'CITIZEN' && (
              <button
                onClick={() => handleNav('citizen-dashboard')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                  activeNav === 'citizen-dashboard'
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-teal-300 hover:text-white hover:bg-teal-500/20'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>My Grievances</span>
              </button>
            )}
          </nav>
        ) : (
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800/60 text-[11px] font-semibold text-blue-200">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
              <span>Grievance Portal Protected by Authentication Gate</span>
            </span>
          </div>
        )}

        {/* Right action controls */}
        <div className="flex items-center gap-2">
          {/* Language selector */}
          <div className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-lg text-slate-200">
            <Globe className="w-3.5 h-3.5 text-slate-300" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="bg-transparent text-slate-200 border-none text-xs font-semibold focus:outline-none cursor-pointer"
            >
              <option value="en" className="bg-slate-900 text-white">EN</option>
              <option value="mr" className="bg-slate-900 text-white">मराठी</option>
              <option value="hi" className="bg-slate-900 text-white">हिन्दी</option>
            </select>
          </div>

          {/* Theme toggle */}
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            title="Toggle theme"
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Notifications dropdown */}
          {isAuthenticated && (
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                className="relative p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifsCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                )}
              </button>

              {notifDropdownOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 py-2 z-50">
                  <div className="px-3.5 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">Official Notifications</span>
                    <span className="text-[10px] text-slate-500 font-medium">{unreadNotifsCount} unread</span>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-xs text-slate-400">
                        No notifications yet.
                      </div>
                    ) : (
                      notifications.slice(0, 5).map(n => (
                        <div
                          key={n.id}
                          onClick={() => {
                            markNotificationRead(n.id);
                            if (n.complaintId) {
                              const c = complaints.find(item => item.complaintId === n.complaintId);
                              if (c) openComplaintDetail(c);
                            }
                            setNotifDropdownOpen(false);
                          }}
                          className={`p-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer transition ${
                            !n.read ? 'bg-blue-50/50 dark:bg-blue-950/20' : ''
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-slate-900 dark:text-white">{n.title}</span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 line-clamp-2">
                            {n.message}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* User Profile / Auth State */}
          {isAuthenticated && currentUser ? (
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-lg bg-white/10 hover:bg-white/15 border border-white/10 transition cursor-pointer text-left"
              >
                <div className="w-7 h-7 rounded-full bg-teal-600 flex items-center justify-center text-white font-bold text-xs">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden sm:block">
                  <div className="text-xs font-semibold text-white leading-tight truncate max-w-[120px]">
                    {currentUser.name}
                  </div>
                  <div className="text-[10px] text-teal-300 font-medium leading-tight">
                    {getRoleLabel()}
                  </div>
                </div>
              </button>

              {profileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 py-2 z-50">
                  <div className="px-3.5 py-2.5 border-b border-slate-100 dark:border-slate-800">
                    <div className="font-bold text-xs text-slate-900 dark:text-white truncate">
                      {currentUser.name}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {currentUser.email}
                    </div>
                    <div className="mt-1">
                      <span className="inline-block text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded">
                        Role: {getRoleLabel()}
                      </span>
                    </div>
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => {
                        if (userRole === 'OFFICER') handleNav('officer-dashboard');
                        else if (userRole === 'DEPARTMENT_ADMIN') handleNav('manager-dashboard');
                        else if (userRole === 'SYSTEM_ADMIN') handleNav('admin-dashboard');
                        else handleNav('citizen-dashboard');
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-3.5 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 cursor-pointer transition font-semibold"
                    >
                      <LayoutDashboard className="w-3.5 h-3.5 text-teal-600" />
                      <span>{userRole === 'CITIZEN' ? 'My Grievance Dashboard' : 'Open Current Role Console'}</span>
                    </button>

                    <button
                      onClick={() => {
                        handleNav('track');
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-3.5 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 cursor-pointer transition"
                    >
                      <Search className="w-3.5 h-3.5 text-slate-400" />
                      <span>Track Grievance</span>
                    </button>
                  </div>

                  {/* 1-Click Role Switcher for seamless authority testing */}
                  <div className="border-t border-slate-100 dark:border-slate-800 px-3.5 py-2 bg-slate-50/70 dark:bg-slate-950/40">
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                      <span>Switch Authority Role:</span>
                      <span className="text-teal-600 font-mono text-[9px] font-bold">1-Click</span>
                    </div>
                    <div className="space-y-1">
                      <button
                        type="button"
                        onClick={async () => {
                          await login({ email: 'admin@civicpulse.gov.in', password: 'Admin@CivicPulse2026!' });
                          setProfileDropdownOpen(false);
                        }}
                        className={`w-full text-left px-2 py-1.5 rounded text-xs flex items-center justify-between transition cursor-pointer ${
                          userRole === 'SYSTEM_ADMIN' 
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 font-bold text-emerald-900 dark:text-emerald-200' 
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="truncate">👨‍💼 System Admin (Director)</span>
                        {userRole === 'SYSTEM_ADMIN' && <span className="text-[10px] text-emerald-600 font-bold ml-1">Active</span>}
                      </button>

                      <button
                        type="button"
                        onClick={async () => {
                          await login({ email: 'manager.roads@civicpulse.gov.in', password: 'Manager@CivicPulse2026!' });
                          setProfileDropdownOpen(false);
                        }}
                        className={`w-full text-left px-2 py-1.5 rounded text-xs flex items-center justify-between transition cursor-pointer ${
                          userRole === 'DEPARTMENT_ADMIN' 
                            ? 'bg-amber-100 dark:bg-amber-950/60 font-bold text-amber-900 dark:text-amber-200' 
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="truncate">🏢 Ward Manager (Dept Admin)</span>
                        {userRole === 'DEPARTMENT_ADMIN' && <span className="text-[10px] text-amber-600 font-bold ml-1">Active</span>}
                      </button>

                      <button
                        type="button"
                        onClick={async () => {
                          await login({ email: 'officer.roads@civicpulse.gov.in', password: 'Officer@CivicPulse2026!' });
                          setProfileDropdownOpen(false);
                        }}
                        className={`w-full text-left px-2 py-1.5 rounded text-xs flex items-center justify-between transition cursor-pointer ${
                          userRole === 'OFFICER' 
                            ? 'bg-blue-100 dark:bg-blue-950/60 font-bold text-blue-900 dark:text-blue-200' 
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="truncate">👷 Field Maintenance Officer</span>
                        {userRole === 'OFFICER' && <span className="text-[10px] text-blue-600 font-bold ml-1">Active</span>}
                      </button>

                      <button
                        type="button"
                        onClick={async () => {
                          await login({ email: 'citizen@civicpulse.org', password: 'Citizen@CivicPulse2026!' });
                          setProfileDropdownOpen(false);
                        }}
                        className={`w-full text-left px-2 py-1.5 rounded text-xs flex items-center justify-between transition cursor-pointer ${
                          userRole === 'CITIZEN' 
                            ? 'bg-slate-200 dark:bg-slate-800 font-bold text-slate-900 dark:text-white' 
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="truncate">👤 Citizen Account</span>
                        {userRole === 'CITIZEN' && <span className="text-[10px] text-slate-500 font-bold ml-1">Active</span>}
                      </button>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 dark:border-slate-800 pt-1">
                    <button
                      onClick={() => {
                        logout();
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-3.5 py-2 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 flex items-center gap-2 cursor-pointer transition font-medium"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => openAuthModal('login')}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                Sign In
              </button>
              <button
                onClick={() => openAuthModal('register')}
                className="px-3.5 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 active:bg-teal-600 text-slate-950 text-xs font-bold transition shadow-xs cursor-pointer"
              >
                Register
              </button>
            </div>
          )}

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white transition"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0c2034] border-t border-slate-800 px-4 py-4 space-y-2">
          {isAuthenticated ? (
            <>
              <button
                onClick={() => handleNav('home')}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold transition ${
                  activeNav === 'home' ? 'bg-white/15 text-white' : 'text-slate-300'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => handleNav('report')}
                className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold bg-amber-500 text-slate-950 flex items-center gap-2"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Report Grievance</span>
              </button>
              <button
                onClick={() => handleNav('track')}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold transition ${
                  activeNav === 'track' ? 'bg-white/15 text-white' : 'text-slate-300'
                }`}
              >
                Track Complaint Status
              </button>
              <button
                onClick={() => handleNav('how-it-works')}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold transition ${
                  activeNav === 'how-it-works' ? 'bg-white/15 text-white' : 'text-slate-300'
                }`}
              >
                How It Works
              </button>
              <button
                onClick={() => handleNav('help')}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold transition ${
                  activeNav === 'help' ? 'bg-white/15 text-white' : 'text-slate-300'
                }`}
              >
                Citizen Help & FAQs
              </button>

              <div className="pt-3 border-t border-slate-800 space-y-2">
                <button
                  onClick={() => {
                    if (userRole === 'OFFICER') handleNav('officer-dashboard');
                    else if (userRole === 'DEPARTMENT_ADMIN') handleNav('manager-dashboard');
                    else if (userRole === 'SYSTEM_ADMIN') handleNav('admin-dashboard');
                    else handleNav('citizen-dashboard');
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-teal-300 bg-teal-950/40 border border-teal-800/60"
                >
                  Go to {userRole === 'CITIZEN' ? 'My Grievances' : `${getRoleLabel()} Console`}
                </button>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-red-400 hover:bg-red-950/30"
                >
                  Sign Out
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-3 py-2 text-center">
              <div className="text-xs text-slate-300">
                Authentication is required to lodge complaints or view civic records.
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    openAuthModal('login');
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 py-2.5 rounded-lg text-xs font-semibold bg-white/10 text-white text-center cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    openAuthModal('register');
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 py-2.5 rounded-lg text-xs font-bold bg-teal-500 text-slate-950 text-center cursor-pointer"
                >
                  Register
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
