import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  HelpCircle, 
  PhoneCall, 
  Mail, 
  MapPin, 
  Building2, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  AlertTriangle 
} from 'lucide-react';

export const HelpView: React.FC = () => {
  const { startNewComplaint } = useApp();

  const faqs = [
    {
      q: 'How long does it take to repair reported road potholes?',
      a: 'Standard Service Level Agreements (SLAs) vary by road classification and defect severity. Critical hazards on major arterials or near schools/hospitals are targeted within 12 hours. Secondary and residential potholes are resolved within 24 to 48 hours.'
    },
    {
      q: 'Do I need to sign up before filing a complaint?',
      a: 'You can submit a grievance directly using your name and phone number. However, registering for an account allows you to view all historical grievances, receive live notifications, and rate site resolution quality.'
    },
    {
      q: 'What happens if a similar pothole or garbage issue was already reported nearby?',
      a: 'CivicPulse features automated 200-meter spatial clustering. If someone in your neighborhood has already logged the defect, your report is merged with the existing cluster. This raises the priority score without generating confusing duplicate repair orders.'
    },
    {
      q: 'Can a repair squad close my complaint without doing the work?',
      a: 'No. Officers must upload an authentic on-site photograph of the repaired road or cleared site. Furthermore, the ticket enters "Citizen Verification" status where you are asked to confirm satisfaction before it can be closed.'
    },
    {
      q: 'What should I do in case of critical civic hazards (e.g. open manholes or live electric wires)?',
      a: 'Please file a report selecting "Critical" priority and providing clear photographs for immediate emergency triage.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Citizen Help Center & System Support
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Frequently asked questions, grievance guidance, and support resources.
        </p>
      </div>

      {/* Support Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 flex items-center justify-center">
            <Mail className="w-4 h-4" />
          </div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
            Grievance Support Desk
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Dedicated support team for issue inquiries and tracking assistance.
          </p>
          <div className="text-xs font-mono font-bold text-teal-700 dark:text-teal-400 pt-1">
            support@civicpulse.org
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 flex items-center justify-center">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
            High Priority Triage
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Automated computer vision algorithm prioritization for active hazards.
          </p>
          <div className="text-xs font-mono font-bold text-red-700 dark:text-red-400 pt-1">
            24/7 AI Priority Engine
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 flex items-center justify-center">
            <Building2 className="w-4 h-4" />
          </div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
            Civic Operations
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Dispatched to field maintenance and sanitation response squads.
          </p>
          <div className="text-xs font-mono font-bold text-blue-700 dark:text-blue-400 pt-1">
            desk@civicpulse.org
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
          Frequently Asked Questions (FAQ)
        </h2>

        <div className="divide-y divide-slate-100 dark:divide-slate-800 space-y-3 pt-1">
          {faqs.map((faq, idx) => (
            <div key={idx} className="pt-3 space-y-1">
              <h3 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white flex items-start gap-2">
                <span className="text-teal-600 dark:text-teal-400">Q:</span>
                <span>{faq.q}</span>
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 pl-4 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
