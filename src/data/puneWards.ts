import type { AreaZone, DepartmentInfo } from '../types.ts';

export const PUNE_AREAS: AreaZone[] = [
  {
    areaId: 'AREA-KOTHRUD',
    name: 'Kothrud - Bavdhan Ward',
    zone: 'Zone 3 (West Pune)',
    activeManagerId: 'MGR-014',
    activeManagerName: 'Shri. S. Deshmukh',
    sections: [
      {
        sectionId: 'SEC-KOT-01',
        name: 'Karve Road - Dahanukar Colony',
        managerId: 'MGR-014',
        managerName: 'Shri. S. Deshmukh',
        criticalityTier: 'HIGHWAY_ARTERY'
      },
      {
        sectionId: 'SEC-KOT-02',
        name: 'Paud Road - Gujarat Colony',
        managerId: 'MGR-014',
        managerName: 'Shri. S. Deshmukh',
        criticalityTier: 'COMMERCIAL_CORRIDOR'
      },
      {
        sectionId: 'SEC-KOT-03',
        name: 'Chandani Chowk - Bavdhan Link',
        managerId: 'MGR-015',
        managerName: 'Smt. P. Kulkarni',
        criticalityTier: 'HIGHWAY_ARTERY'
      }
    ]
  },
  {
    areaId: 'AREA-SHIVAJINAGAR',
    name: 'Shivajinagar - Ghole Road Ward',
    zone: 'Zone 1 (Central Pune)',
    activeManagerId: 'MGR-008',
    activeManagerName: 'Shri. P. Shinde',
    sections: [
      {
        sectionId: 'SEC-SHV-01',
        name: 'Fergusson College Road - Deccan Gymkhana',
        managerId: 'MGR-008',
        managerName: 'Shri. P. Shinde',
        criticalityTier: 'COMMERCIAL_CORRIDOR'
      },
      {
        sectionId: 'SEC-SHV-02',
        name: 'Jangli Maharaj Road - Sancheti Flyover',
        managerId: 'MGR-008',
        managerName: 'Shri. P. Shinde',
        criticalityTier: 'HIGHWAY_ARTERY'
      },
      {
        sectionId: 'SEC-SHV-03',
        name: 'Senapati Bapat Road - ICC Tech Park',
        managerId: 'MGR-009',
        managerName: 'Smt. V. Gaikwad',
        criticalityTier: 'COMMERCIAL_CORRIDOR'
      }
    ]
  },
  {
    areaId: 'AREA-VIMAN-NAGAR',
    name: 'Viman Nagar - Nagar Road Ward',
    zone: 'Zone 4 (North-East Pune)',
    activeManagerId: 'MGR-022',
    activeManagerName: 'Shri. A. Kadam',
    sections: [
      {
        sectionId: 'SEC-VIM-01',
        name: 'Symbiosis Campus - Datta Mandir Chowk',
        managerId: 'MGR-022',
        managerName: 'Shri. A. Kadam',
        criticalityTier: 'RESIDENTIAL'
      },
      {
        sectionId: 'SEC-VIM-02',
        name: 'Ahmednagar Highway - Phoenix Mall Road',
        managerId: 'MGR-022',
        managerName: 'Shri. A. Kadam',
        criticalityTier: 'HIGHWAY_ARTERY'
      }
    ]
  },
  {
    areaId: 'AREA-SWARGATE',
    name: 'Swargate - Dhankawadi Ward',
    zone: 'Zone 2 (South Pune)',
    activeManagerId: 'MGR-031',
    activeManagerName: 'Shri. M. Bhosale',
    sections: [
      {
        sectionId: 'SEC-SWG-01',
        name: 'Jedhe Chowk Hub - Satara Road',
        managerId: 'MGR-031',
        managerName: 'Shri. M. Bhosale',
        criticalityTier: 'HIGHWAY_ARTERY'
      },
      {
        sectionId: 'SEC-SWG-02',
        name: 'Shankar Sheth Road - Seven Loves Chowk',
        managerId: 'MGR-031',
        managerName: 'Shri. M. Bhosale',
        criticalityTier: 'COMMERCIAL_CORRIDOR'
      }
    ]
  },
  {
    areaId: 'AREA-AUNDH-BANER',
    name: 'Aundh - Baner Ward',
    zone: 'Zone 5 (North-West Pune)',
    activeManagerId: 'MGR-045',
    activeManagerName: 'Smt. R. Joshi',
    sections: [
      {
        sectionId: 'SEC-BAN-01',
        name: 'Baner High Street - Balewadi Link',
        managerId: 'MGR-045',
        managerName: 'Smt. R. Joshi',
        criticalityTier: 'COMMERCIAL_CORRIDOR'
      },
      {
        sectionId: 'SEC-AUN-01',
        name: 'Parihar Chowk - Bremen Chowk Aundh',
        managerId: 'MGR-045',
        managerName: 'Smt. R. Joshi',
        criticalityTier: 'RESIDENTIAL'
      }
    ]
  }
];

export const DEPARTMENTS: DepartmentInfo[] = [
  {
    departmentId: 'DEPT-ROADS',
    name: 'Road Infrastructure & Maintenance',
    code: 'PMC-ROADS',
    headName: 'Er. Suresh Jadhav (Chief Road Engineer)',
    slaHours: {
      CRITICAL: 12,
      HIGH: 24,
      MEDIUM: 48,
      LOW: 96
    }
  },
  {
    departmentId: 'DEPT-SOLID-WASTE',
    name: 'Solid Waste & Sanitation Management',
    code: 'PMC-SWM',
    headName: 'Dr. Ketan Salunkhe (Head of Sanitation)',
    slaHours: {
      CRITICAL: 8,
      HIGH: 16,
      MEDIUM: 24,
      LOW: 48
    }
  },
  {
    departmentId: 'DEPT-DRAINAGE',
    name: 'Stormwater Drainage & Sewerage',
    code: 'PMC-DRAIN',
    headName: 'Er. Nilam Patil (Drainage Sup. Engineer)',
    slaHours: {
      CRITICAL: 6,
      HIGH: 18,
      MEDIUM: 36,
      LOW: 72
    }
  },
  {
    departmentId: 'DEPT-ELECTRICAL',
    name: 'Electrical & Street Lighting Department',
    code: 'PMC-ELEC',
    headName: 'Er. Ganesh Jagtap (Executive Electrical Engineer)',
    slaHours: {
      CRITICAL: 12,
      HIGH: 24,
      MEDIUM: 48,
      LOW: 72
    }
  }
];

export const INITIAL_OFFICERS = [
  {
    id: 'OFF-ROADS-01',
    name: 'Er. R. Kulkarni',
    departmentId: 'DEPT-ROADS',
    departmentName: 'Road Infrastructure & Maintenance',
    phone: '+91 98220 11442',
    zone: 'Zone 3 (West Pune)',
    activeTasks: 2
  },
  {
    id: 'OFF-SWM-02',
    name: 'Inspector M. Joshi',
    departmentId: 'DEPT-SOLID-WASTE',
    departmentName: 'Solid Waste & Sanitation Management',
    phone: '+91 98220 33881',
    zone: 'Zone 1 (Central Pune)',
    activeTasks: 1
  },
  {
    id: 'OFF-DRAIN-03',
    name: 'Tech. V. More',
    departmentId: 'DEPT-DRAINAGE',
    departmentName: 'Stormwater Drainage & Sewerage',
    phone: '+91 98220 77192',
    zone: 'Zone 2 (South Pune)',
    activeTasks: 1
  },
  {
    id: 'OFF-ELEC-04',
    name: 'Eng. S. Pawar',
    departmentId: 'DEPT-ELECTRICAL',
    departmentName: 'Electrical & Street Lighting',
    phone: '+91 98220 55663',
    zone: 'Zone 4 (North-East Pune)',
    activeTasks: 1
  }
];

export interface PuneLandmarkItem {
  id: string;
  name: string;
  locality: string;
  wardName: string;
  areaId: string;
  sectionId: string;
  sectionName: string;
  lat: number;
  lng: number;
  pincode: string;
  roadContext: string;
  infrastructureType: 'NATIONAL_HIGHWAY' | 'HIGHWAY_ARTERY' | 'COMMERCIAL_CORRIDOR' | 'SCHOOL_HOSPITAL_ZONE' | 'RESIDENTIAL' | 'PERIPHERAL';
  description: string;
}

export const PUNE_LANDMARK_PRESETS: PuneLandmarkItem[] = [
  {
    id: 'LOC-KATRAJ-NH48',
    name: 'Katraj Bypass, NH-48 (Navale Bridge Corridor)',
    locality: 'Katraj',
    wardName: 'Swargate - Dhankawadi Ward',
    areaId: 'AREA-SWARGATE',
    sectionId: 'SEC-SWG-01',
    sectionName: 'Katraj Bypass - NH-48 Corridor',
    lat: 18.4529,
    lng: 73.8522,
    pincode: '411046',
    roadContext: 'National Highway (NH-48 Mumbai-Bengaluru Highway)',
    infrastructureType: 'NATIONAL_HIGHWAY',
    description: 'High-speed 6-lane national highway corridor with heavy transit and freight traffic'
  },
  {
    id: 'LOC-CHANDANI-CHOWK',
    name: 'Chandani Chowk Interchange, NH-48 Flyover',
    locality: 'Bavdhan',
    wardName: 'Kothrud - Bavdhan Ward',
    areaId: 'AREA-KOTHRUD',
    sectionId: 'SEC-KOT-03',
    sectionName: 'Chandani Chowk - Bavdhan Link',
    lat: 18.5085,
    lng: 73.7915,
    pincode: '411038',
    roadContext: 'National Highway Interchange (NH-48 Bypass)',
    infrastructureType: 'NATIONAL_HIGHWAY',
    description: 'Multi-level grade-separated highway junction connecting West Pune'
  },
  {
    id: 'LOC-KARVE-ROAD',
    name: 'Karve Road, Dahanukar Colony Chowk',
    locality: 'Kothrud',
    wardName: 'Kothrud - Bavdhan Ward',
    areaId: 'AREA-KOTHRUD',
    sectionId: 'SEC-KOT-01',
    sectionName: 'Karve Road - Dahanukar Colony',
    lat: 18.5018,
    lng: 73.8182,
    pincode: '411038',
    roadContext: 'Major City Arterial Highway Corridor',
    infrastructureType: 'HIGHWAY_ARTERY',
    description: 'Dense municipal arterial road carrying heavy daily commuter and bus traffic'
  },
  {
    id: 'LOC-BHARATI-VIDYAPEETH',
    name: 'Bharati Vidyapeeth Campus Road, Katraj',
    locality: 'Dhankawadi / Katraj',
    wardName: 'Swargate - Dhankawadi Ward',
    areaId: 'AREA-SWARGATE',
    sectionId: 'SEC-SWG-01',
    sectionName: 'Bharati Vidyapeeth University Zone',
    lat: 18.4578,
    lng: 73.8587,
    pincode: '411043',
    roadContext: 'University & Hospital Sensitive Zone',
    infrastructureType: 'SCHOOL_HOSPITAL_ZONE',
    description: 'High pedestrian movement of students, ambulatory patients, and hospital visitors'
  },
  {
    id: 'LOC-FC-ROAD',
    name: 'FC Road, Opposite Goodluck Cafe, Deccan',
    locality: 'Deccan Gymkhana',
    wardName: 'Shivajinagar - Ghole Road Ward',
    areaId: 'AREA-SHIVAJINAGAR',
    sectionId: 'SEC-SHV-01',
    sectionName: 'Fergusson College Road - Deccan Gymkhana',
    lat: 18.5204,
    lng: 73.8421,
    pincode: '411004',
    roadContext: 'High-Density Commercial Market Corridor',
    infrastructureType: 'COMMERCIAL_CORRIDOR',
    description: 'Vibrant commercial street with continuous shopper, diner, and student footfall'
  },
  {
    id: 'LOC-DAHANUKAR-RESIDENTIAL',
    name: 'Dahanukar Colony Internal Lane 4, Kothrud',
    locality: 'Kothrud Internal Sector',
    wardName: 'Kothrud - Bavdhan Ward',
    areaId: 'AREA-KOTHRUD',
    sectionId: 'SEC-KOT-01',
    sectionName: 'Dahanukar Colony Residential Sector',
    lat: 18.4982,
    lng: 73.8145,
    pincode: '411038',
    roadContext: 'Residential Internal Colony Lane',
    infrastructureType: 'RESIDENTIAL',
    description: 'Quiet neighborhood society lane with low-speed local residential vehicular movement'
  },
  {
    id: 'LOC-SWARGATE-HUB',
    name: 'Jedhe Chowk Underpass, Satara Road, Swargate',
    locality: 'Swargate',
    wardName: 'Swargate - Dhankawadi Ward',
    areaId: 'AREA-SWARGATE',
    sectionId: 'SEC-SWG-01',
    sectionName: 'Jedhe Chowk Hub - Satara Road',
    lat: 18.4988,
    lng: 73.8567,
    pincode: '411042',
    roadContext: 'Major Arterial Transit Hub',
    infrastructureType: 'HIGHWAY_ARTERY',
    description: 'Major state bus transit interchange connecting South Maharashtra routes'
  },
  {
    id: 'LOC-VIMAN-SYMBIOSIS',
    name: 'Symbiosis College Road, Viman Nagar',
    locality: 'Viman Nagar',
    wardName: 'Viman Nagar - Nagar Road Ward',
    areaId: 'AREA-VIMAN-NAGAR',
    sectionId: 'SEC-VIM-01',
    sectionName: 'Symbiosis Campus - Datta Mandir Chowk',
    lat: 18.5679,
    lng: 73.9143,
    pincode: '411014',
    roadContext: 'Educational Campus Road',
    infrastructureType: 'SCHOOL_HOSPITAL_ZONE',
    description: 'Institutional corridor serving university students and residential housing'
  },
  {
    id: 'LOC-BANER-HIGHSTREET',
    name: 'Baner High Street, Near Balewadi Phata',
    locality: 'Baner',
    wardName: 'Aundh - Baner Ward',
    areaId: 'AREA-AUNDH-BANER',
    sectionId: 'SEC-BAN-01',
    sectionName: 'Baner High Street - Balewadi Link',
    lat: 18.5590,
    lng: 73.7868,
    pincode: '411045',
    roadContext: 'Commercial Tech Corridor',
    infrastructureType: 'COMMERCIAL_CORRIDOR',
    description: 'Modern IT corridor with restaurants, corporate parks, and high vehicle volume'
  }
];

// Helper to resolve coordinates to Pune Area, Section, Infrastructure and Manager
export function resolvePuneLocation(lat: number, lng: number): {
  areaId: string;
  areaName: string;
  sectionId: string;
  sectionName: string;
  locality: string;
  managerId: string;
  managerName: string;
  address: string;
  pincode: string;
  roadContext: string;
  infrastructureType: 'NATIONAL_HIGHWAY' | 'HIGHWAY_ARTERY' | 'COMMERCIAL_CORRIDOR' | 'SCHOOL_HOSPITAL_ZONE' | 'RESIDENTIAL' | 'PERIPHERAL';
} {
  // Find nearest landmark spot using Euclidean distance
  let nearest = PUNE_LANDMARK_PRESETS[0];
  let minDiff = 999999;

  for (const item of PUNE_LANDMARK_PRESETS) {
    const diff = Math.pow(item.lat - lat, 2) + Math.pow(item.lng - lng, 2);
    if (diff < minDiff) {
      minDiff = diff;
      nearest = item;
    }
  }

  // Find manager corresponding to area
  const area = PUNE_AREAS.find(a => a.areaId === nearest.areaId) || PUNE_AREAS[0];

  return {
    areaId: nearest.areaId,
    areaName: nearest.wardName,
    sectionId: nearest.sectionId,
    sectionName: nearest.sectionName,
    locality: nearest.locality,
    managerId: area.activeManagerId,
    managerName: area.activeManagerName,
    address: `${nearest.name}, Pune`,
    pincode: nearest.pincode,
    roadContext: nearest.roadContext,
    infrastructureType: nearest.infrastructureType
  };
}
