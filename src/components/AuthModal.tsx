import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Lock, 
  Mail, 
  User, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  ArrowRight, 
  AlertCircle, 
  CheckCircle2,
  Building2,
  KeyRound
} from 'lucide-react';
import { api } from '../services/api';

export const AuthModal: React.FC = () => {
  const { 
    authModalOpen, 
    setAuthModalOpen, 
    authModalMode, 
    setAuthModalMode,
    login,
    register
  } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [loginTab, setLoginTab] = useState<'citizen' | 'authority'>('citizen');
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!authModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      if (authModalMode === 'login') {
        await login({ email, password });
      } else if (authModalMode === 'register') {
        if (!name || !email || !password || !phone) {
          setError('Please fill out all required fields.');
          setSubmitting(false);
          return;
        }
        await register({ name, email, password, phone, address });
      } else if (authModalMode === 'forgot') {
        const msg = await api.forgotPassword(email);
        setSuccessMsg(msg);
      }
    } catch (err: any) {
      setError(err.message || 'Operation failed. Please verify your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const fillAuthorityDemo = (roleEmail: string, pass: string) => {
    setEmail(roleEmail);
    setPassword(pass);
    setError(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
      <div 
        className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden text-slate-850 dark:text-slate-100 animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="bg-[#0f2942] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-white/95 px-3 py-1 rounded-lg shadow-xs border border-white/20 flex items-center justify-center">
              <img 
                src="/assets/aistudio/Gemini_Generated_Image_gaqiltgaqiltgaqi__2__f1847d32.png" 
                alt="CivicPulse AI Logo" 
                className="h-7 w-auto object-contain"
              />
            </div>
            <div>
              <h3 className="font-bold text-sm tracking-tight">
                {authModalMode === 'login' ? 'CivicPulse Single Sign-On' : authModalMode === 'register' ? 'Citizen Registration' : 'Reset Credentials'}
              </h3>
              <p className="text-[11px] text-slate-300">
                AI-Powered Smart Grievance Platform
              </p>
            </div>
          </div>
          <button 
            onClick={() => setAuthModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch for Login */}
        {authModalMode === 'login' && (
          <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-1">
            <button
              type="button"
              onClick={() => {
                setLoginTab('citizen');
                setError(null);
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
                loginTab === 'citizen'
                  ? 'bg-white dark:bg-slate-800 text-[#0f2942] dark:text-blue-300 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Citizen Portal
            </button>
            <button
              type="button"
              onClick={() => {
                setLoginTab('authority');
                setError(null);
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
                loginTab === 'authority'
                  ? 'bg-white dark:bg-slate-800 text-[#0f2942] dark:text-blue-300 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Municipal Authority
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-700 dark:text-red-300 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 rounded-xl text-xs text-emerald-700 dark:text-emerald-300 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {authModalMode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ramesh Deshmukh"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Mobile Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98220 XXXXX"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Residential Area / Address in Pune
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="e.g. Anand Nagar, Kothrud, Pune"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={loginTab === 'authority' ? 'officer.roads@civicpulse.gov.in' : 'citizen@example.com'}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          {authModalMode !== 'forgot' && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Password *
                </label>
                {authModalMode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setAuthModalMode('forgot')}
                    className="text-[11px] text-teal-600 dark:text-teal-400 hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>
          )}

          {/* Quick Authority Accounts for official evaluation */}
          {authModalMode === 'login' && loginTab === 'authority' && (
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 text-xs space-y-2">
              <div className="font-bold text-[11px] text-slate-700 dark:text-slate-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-teal-500" />
                  <span>Click to Test Official Authority Roles:</span>
                </span>
                <span className="text-[10px] text-slate-400 font-normal">Pre-authorized</span>
              </div>
              <div className="grid grid-cols-1 gap-1.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => fillAuthorityDemo('admin@civicpulse.gov.in', 'Admin@CivicPulse2026!')}
                  className="text-left px-2.5 py-1.5 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-teal-400 cursor-pointer text-slate-800 dark:text-slate-200 flex items-center justify-between group"
                >
                  <div>
                    <span className="font-semibold text-teal-700 dark:text-teal-400">System Admin / Director:</span>
                    <div className="text-[10px] text-slate-500">admin@civicpulse.gov.in</div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 group-hover:text-teal-500 font-bold">Select →</span>
                </button>
                <button
                  type="button"
                  onClick={() => fillAuthorityDemo('manager.roads@civicpulse.gov.in', 'Manager@CivicPulse2026!')}
                  className="text-left px-2.5 py-1.5 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-teal-400 cursor-pointer text-slate-800 dark:text-slate-200 flex items-center justify-between group"
                >
                  <div>
                    <span className="font-semibold text-teal-700 dark:text-teal-400">Ward Manager:</span>
                    <div className="text-[10px] text-slate-500">manager.roads@civicpulse.gov.in</div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 group-hover:text-teal-500 font-bold">Select →</span>
                </button>
                <button
                  type="button"
                  onClick={() => fillAuthorityDemo('officer.roads@civicpulse.gov.in', 'Officer@CivicPulse2026!')}
                  className="text-left px-2.5 py-1.5 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-teal-400 cursor-pointer text-slate-800 dark:text-slate-200 flex items-center justify-between group"
                >
                  <div>
                    <span className="font-semibold text-teal-700 dark:text-teal-400">Field Officer (Squad Lead):</span>
                    <div className="text-[10px] text-slate-500">officer.roads@civicpulse.gov.in</div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 group-hover:text-teal-500 font-bold">Select →</span>
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-xl bg-[#0f2942] hover:bg-[#16385a] active:bg-[#0a1c2e] text-white font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-sm disabled:opacity-50"
          >
            {submitting ? (
              <span>Authenticating...</span>
            ) : authModalMode === 'login' ? (
              <>
                <span>Sign In to Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            ) : authModalMode === 'register' ? (
              <>
                <span>Create Citizen Account</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            ) : (
              <span>Send Reset Instructions</span>
            )}
          </button>

          {/* Bottom helper text */}
          <div className="pt-2 text-center text-xs text-slate-500 dark:text-slate-400">
            {authModalMode === 'login' ? (
              <div>
                Don't have a citizen account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setAuthModalMode('register');
                    setError(null);
                  }}
                  className="text-teal-600 dark:text-teal-400 font-bold hover:underline cursor-pointer"
                >
                  Register here
                </button>
              </div>
            ) : (
              <div>
                Already registered?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setAuthModalMode('login');
                    setError(null);
                  }}
                  className="text-teal-600 dark:text-teal-400 font-bold hover:underline cursor-pointer"
                >
                  Sign In
                </button>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
