export type LanguageCode = 'en' | 'mr' | 'hi';

export const TRANSLATIONS = {
  en: {
    appTitle: 'CivicPulse',
    appSubtitle: 'AI-Powered Smart Civic Complaint Management System',
    portalTag: 'Civic Grievance Redressal',
    greeting: 'Report a civic issue',
    greetingSubtitle: 'AI will handle the rest.',
    reportIssue: 'Report Issue',
    cameraReport: 'Take Photo',
    cameraSubtitle: 'Camera or gallery image',
    chatbotReport: 'Describe Issue',
    chatbotSubtitle: 'Type or speak',
    quickCategories: 'Common Issues',
    catPothole: 'Pothole',
    catGarbage: 'Garbage',
    catLight: 'Streetlight',
    catDrain: 'Drainage',
    myComplaints: 'My Complaints',
    activeIssues: 'Recent Status',
    notifications: 'Notices',
    roleCitizen: 'Citizen',
    roleStaffPortal: 'Staff Portal',
    statusReceived: 'Received',
    statusVerified: 'Verified',
    statusAssigned: 'Assigned',
    statusInProgress: 'In Progress',
    statusResolved: 'Resolved',
    statusClosed: 'Closed',
    priorityUrgent: 'Urgent',
    priorityStandard: 'Standard',
    neighborsReported: 'also reported nearby',
    rateWork: 'Confirm Fix?',
    yesFixed: 'Confirm',
    notFixed: 'Not Fixed',
    demoTour: 'Viva Guide',
    viewStaffPortal: 'Staff Portal'
  },
  mr: {
    appTitle: 'सिव्हिकपल्स',
    appSubtitle: 'एआय-संचालित स्मार्ट नागरी तक्रार व्यवस्थापन प्रणाली',
    portalTag: 'नागरी तक्रार निवारण',
    greeting: 'नागरी समस्या नोंदवा',
    greetingSubtitle: 'इतर प्रक्रिया AI हाताळेल.',
    reportIssue: 'तक्रार नोंदवा',
    cameraReport: 'फोटो काढा',
    cameraSubtitle: 'कॅमेरा किंवा गॅलरी',
    chatbotReport: 'समस्या सांगा',
    chatbotSubtitle: 'लिहा किंवा बोला',
    quickCategories: 'वारंवार समस्या',
    catPothole: 'खड्डा',
    catGarbage: 'कचरा',
    catLight: 'पथदिवा',
    catDrain: 'ड्रेनेज',
    myComplaints: 'माझ्या तक्रारी',
    activeIssues: 'सद्यस्थिती',
    notifications: 'सूचना',
    roleCitizen: 'नागरिक',
    roleStaffPortal: 'कर्मचारी पोर्टल',
    statusReceived: 'प्राप्त',
    statusVerified: 'तपासणी',
    statusAssigned: 'नियुक्त',
    statusInProgress: 'काम सुरू',
    statusResolved: 'पूर्ण',
    statusClosed: 'बंद',
    priorityUrgent: 'तातडीचे',
    priorityStandard: 'नियमित',
    neighborsReported: 'परिसरातही तक्रार',
    rateWork: 'काम पूर्ण झाले?',
    yesFixed: 'समाधानकारक',
    notFixed: 'अपूर्ण',
    demoTour: 'मार्गदर्शन',
    viewStaffPortal: 'कर्मचारी पोर्टल'
  },
  hi: {
    appTitle: 'सिविकपल्स',
    appSubtitle: 'एआई-संचालित स्मार्ट नागरिक शिकायत प्रबंधन प्रणाली',
    portalTag: 'नागरिक शिकायत निवारण',
    greeting: 'समस्या दर्ज करें',
    greetingSubtitle: 'बाकी काम AI करेगा।',
    reportIssue: 'शिकायत दर्ज करें',
    cameraReport: 'फोटो खींचें',
    cameraSubtitle: 'कैमरा या गैलरी',
    chatbotReport: 'समस्या बताएं',
    chatbotSubtitle: 'लिखें या बोलें',
    quickCategories: 'सामान्य समस्याएं',
    catPothole: 'गड्ढा',
    catGarbage: 'कचरा',
    catLight: 'स्ट्रीट लाइट',
    catDrain: 'नाली/जलभराव',
    myComplaints: 'मेरी शिकायतें',
    activeIssues: 'हालिया स्थिति',
    notifications: 'सूचनाएं',
    roleCitizen: 'नागरिक',
    roleStaffPortal: 'अधिकारी पोर्टल',
    statusReceived: 'प्राप्त',
    statusVerified: 'सत्यापित',
    statusAssigned: 'नियुक्त',
    statusInProgress: 'प्रगति पर',
    statusResolved: 'पूर्ण',
    statusClosed: 'बंद',
    priorityUrgent: 'अति आवश्यक',
    priorityStandard: 'सामान्य',
    neighborsReported: 'पास में भी शिकायत',
    rateWork: 'कार्य पूरा हुआ?',
    yesFixed: 'स्वीकार',
    notFixed: 'अधूरा',
    demoTour: 'गाइड',
    viewStaffPortal: 'अधिकारी पोर्टल'
  }
};

export function getCategoryBadge(category: string, lang: LanguageCode = 'en') {
  const map: Record<string, { label: string; color: string }> = {
    ROAD_DAMAGE: {
      label: lang === 'mr' ? 'रस्ता देखभाल' : lang === 'hi' ? 'सड़क मरम्मत' : 'Road Maintenance',
      color: 'bg-amber-50 text-amber-950 border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800/70'
    },
    GARBAGE_ACCUMULATION: {
      label: lang === 'mr' ? 'घनकचरा व्यवस्थापन' : lang === 'hi' ? 'ठोस अपशिष्ट' : 'Solid Waste Management',
      color: 'bg-emerald-50 text-emerald-950 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800/70'
    },
    DRAINAGE_WATERLOGGING: {
      label: lang === 'mr' ? 'ड्रेनेज व जलनिस्सारण' : lang === 'hi' ? 'जल निकासी' : 'Drainage Department',
      color: 'bg-sky-50 text-sky-950 border-sky-200 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-800/70'
    },
    STREETLIGHT_FAILURE: {
      label: lang === 'mr' ? 'विद्युत विभाग' : lang === 'hi' ? 'विद्युत विभाग' : 'Electrical Department',
      color: 'bg-yellow-50 text-yellow-950 border-yellow-200 dark:bg-yellow-950/60 dark:text-yellow-200 dark:border-yellow-800/70'
    },
    WATER_SUPPLY: {
      label: lang === 'mr' ? 'पाणी पुरवठा विभाग' : lang === 'hi' ? 'जल आपूर्ति विभाग' : 'Water Supply Department',
      color: 'bg-blue-50 text-blue-950 border-blue-200 dark:bg-blue-950/60 dark:text-blue-200 dark:border-blue-800/70'
    },
    OTHER_CIVIC: {
      label: lang === 'mr' ? 'नागरी सुविधा विभाग' : lang === 'hi' ? 'नागरिक सुविधा' : 'Civic Services',
      color: 'bg-slate-100 text-slate-900 border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700'
    }
  };

  return map[category] || map.OTHER_CIVIC;
}

export function getPriorityBadge(tier: string) {
  switch (tier) {
    case 'CRITICAL':
      return {
        label: 'Urgent',
        bg: 'bg-rose-700 text-white font-semibold dark:bg-rose-600',
        text: 'text-rose-700 font-semibold dark:text-rose-400',
        badge: 'bg-rose-50 text-rose-800 border-rose-300 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800',
        border: 'border-rose-300 dark:border-rose-800',
        ring: 'ring-rose-200 dark:ring-rose-900'
      };
    case 'HIGH':
      return {
        label: 'High Priority',
        bg: 'bg-amber-600 text-white font-semibold dark:bg-amber-600',
        text: 'text-amber-800 font-semibold dark:text-amber-400',
        badge: 'bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800',
        border: 'border-amber-300 dark:border-amber-800',
        ring: 'ring-amber-200 dark:ring-amber-900'
      };
    case 'MEDIUM':
      return {
        label: 'Standard',
        bg: 'bg-blue-700 text-white dark:bg-blue-600',
        text: 'text-blue-800 dark:text-blue-400',
        badge: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/60 dark:text-blue-200 dark:border-blue-800',
        border: 'border-blue-200 dark:border-blue-800',
        ring: 'ring-blue-200 dark:ring-blue-900'
      };
    default:
      return {
        label: 'Standard',
        bg: 'bg-slate-700 text-white dark:bg-slate-600',
        text: 'text-slate-700 dark:text-slate-300',
        badge: 'bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
        border: 'border-slate-300 dark:border-slate-700',
        ring: 'ring-slate-200 dark:ring-slate-800'
      };
  }
}

export function getStatusBadge(status: string) {
  switch (status) {
    case 'SUBMITTED':
      return {
        label: 'Submitted',
        style: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800'
      };
    case 'VERIFIED':
      return {
        label: 'Verified',
        style: 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800'
      };
    case 'ASSIGNED':
      return {
        label: 'Assigned',
        style: 'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800'
      };
    case 'IN_PROGRESS':
      return {
        label: 'In Progress',
        style: 'bg-amber-50 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800'
      };
    case 'RESOLVED':
      return {
        label: 'Resolved',
        style: 'bg-emerald-50 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
      };
    case 'CLOSED':
      return {
        label: 'Closed',
        style: 'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
      };
    case 'REJECTED':
      return {
        label: 'Rejected',
        style: 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800'
      };
    default:
      return {
        label: status,
        style: 'bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
      };
  }
}

