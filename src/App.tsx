import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { ComplaintSubmitFlow } from './components/ComplaintSubmitFlow';
import { ComplaintTrackView } from './components/ComplaintTrackView';
import { HowItWorksView } from './components/HowItWorksView';
import { HelpView } from './components/HelpView';
import { CitizenDashboard } from './components/CitizenDashboard';
import { OfficerWorkView } from './components/OfficerWorkView';
import { ManagerQueueView } from './components/ManagerQueueView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { AuthPortal } from './components/AuthPortal';
import { AuthModal } from './components/AuthModal';
import { ComplaintDetailModal } from './components/ComplaintDetailModal';
import { 
  Building2, 
  ShieldCheck, 
  PhoneCall, 
  Mail, 
  ExternalLink, 
  Lock,
  ArrowRight
} from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { 
    activeNav, 
    setActiveNav, 
    userRole, 
    isAuthenticated, 
    openAuthModal 
  } = useApp();

  const renderActiveView = () => {
    // Strict authentication gate: no data, forms, or records are accessible without an authenticated session
    if (!isAuthenticated) {
      return <AuthPortal />;
    }

    switch (activeNav) {
      case 'home':
        return <LandingPage />;
      case 'report':
        return <ComplaintSubmitFlow />;
      case 'track':
        return <ComplaintTrackView />;
      case 'how-it-works':
        return <HowItWorksView />;
      case 'help':
        return <HelpView />;
      case 'citizen-dashboard':
        return <CitizenDashboard />;
      case 'officer-dashboard':
        if (userRole !== 'OFFICER' && userRole !== 'SYSTEM_ADMIN') {
          return (
            <div className="max-w-md mx-auto my-16 p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Field Officer Access Required
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Your current account role ({userRole}) is not authorized to access the field officer dispatch queue.
              </p>
              <button
                onClick={() => setActiveNav('citizen-dashboard')}
                className="w-full py-2.5 bg-[#0f2942] hover:bg-[#16385a] text-white font-bold text-xs rounded-xl transition cursor-pointer"
              >
                Return to Citizen Dashboard
              </button>
            </div>
          );
        }
        return <OfficerWorkView />;
      case 'manager-dashboard':
        if (userRole !== 'DEPARTMENT_ADMIN' && userRole !== 'SYSTEM_ADMIN') {
          return (
            <div className="max-w-md mx-auto my-16 p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Ward Manager Access Required
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Department administrator credentials required to manage ward allocations.
              </p>
              <button
                onClick={() => setActiveNav('citizen-dashboard')}
                className="w-full py-2.5 bg-[#0f2942] hover:bg-[#16385a] text-white font-bold text-xs rounded-xl transition cursor-pointer"
              >
                Return to Citizen Dashboard
              </button>
            </div>
          );
        }
        return <ManagerQueueView />;
      case 'admin-dashboard':
        if (userRole !== 'SYSTEM_ADMIN') {
          return (
            <div className="max-w-md mx-auto my-16 p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Municipal Administrator Access Required
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Citywide analytics and priority algorithm weights are restricted to municipal administrators.
              </p>
              <button
                onClick={() => setActiveNav('citizen-dashboard')}
                className="w-full py-2.5 bg-[#0f2942] hover:bg-[#16385a] text-white font-bold text-xs rounded-xl transition cursor-pointer"
              >
                Return to Citizen Dashboard
              </button>
            </div>
          );
        }
        return <AdminDashboardView />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0b1320] text-slate-850 dark:text-slate-100 font-sans transition-colors antialiased">
      {/* Top Institutional Header */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-1">
        {renderActiveView()}
      </main>

      {/* Institutional Production Footer */}
      <footer className="bg-[#0c1f32] text-slate-300 border-t border-slate-800 pt-12 pb-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-xs">
          {/* CivicPulse Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="bg-white/95 px-3 py-1.5 rounded-xl shadow-xs border border-white/20 inline-flex items-center">
                <img 
                  src="/assets/aistudio/Gemini_Generated_Image_gaqiltgaqiltgaqi__2__f1847d32.png" 
                  alt="CivicPulse AI" 
                  className="h-8 w-auto object-contain"
                />
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              CivicPulse AI — Intelligent Civic Grievance Management System. Automated computer vision defect inspection, geospatial clustering, and accountable citizen-governed resolution.
            </p>
          </div>

          {/* Quick Nav */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">
              Citizen Services
            </h4>
            <ul className="space-y-1.5 text-slate-400 text-[11px]">
              <li>
                <button onClick={() => setActiveNav('report')} className="hover:text-white transition cursor-pointer">
                  Report Road Pothole
                </button>
              </li>
              <li>
                <button onClick={() => setActiveNav('report')} className="hover:text-white transition cursor-pointer">
                  Report Waste / Sanitation Issue
                </button>
              </li>
              <li>
                <button onClick={() => setActiveNav('track')} className="hover:text-white transition cursor-pointer">
                  Track Ticket Status
                </button>
              </li>
              <li>
                <button onClick={() => setActiveNav('how-it-works')} className="hover:text-white transition cursor-pointer">
                  Workflow & SLA Timelines
                </button>
              </li>
            </ul>
          </div>

          {/* Authority Links */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">
              Management Consoles
            </h4>
            <ul className="space-y-1.5 text-slate-400 text-[11px]">
              <li>
                <button onClick={() => setActiveNav('officer-dashboard')} className="hover:text-white transition cursor-pointer">
                  Field Maintenance Console
                </button>
              </li>
              <li>
                <button onClick={() => setActiveNav('manager-dashboard')} className="hover:text-white transition cursor-pointer">
                  Ward Triage & Dispatch
                </button>
              </li>
              <li>
                <button onClick={() => setActiveNav('admin-dashboard')} className="hover:text-white transition cursor-pointer">
                  Citywide Analytics & Audit Logs
                </button>
              </li>
              <li>
                <button onClick={() => openAuthModal('login')} className="hover:text-white transition cursor-pointer">
                  Staff Single Sign-On (SSO)
                </button>
              </li>
            </ul>
          </div>

          {/* Project Contacts */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">
              Support & Operations Desk
            </h4>
            <div className="space-y-1.5 text-slate-400 text-[11px]">
              <div>Grievance Support: <strong className="text-white">support@civicpulse.org</strong></div>
              <div>Operations Desk: <strong className="text-white">desk@civicpulse.org</strong></div>
              <div>Status Inquiries: <span className="text-slate-300">24/7 Real-Time Tracking</span></div>
              <div className="text-slate-400">Smart Civic Infrastructure Initiative</div>
            </div>
          </div>
        </div>

        {/* Legal & Compliance declaration */}
        <div className="max-w-7xl mx-auto pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} CivicPulse AI. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>Platform: Intelligent Civic Redressal</span>
            <span>OSM Geographic Verification: Enforced</span>
          </div>
        </div>
      </footer>

      {/* Global Modals */}
      <AuthModal />
      <ComplaintDetailModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
