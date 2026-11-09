import type { PriorityBreakdown, PriorityTier, PriorityWeights, InfrastructureTierType } from '../types.ts';

export const DEFAULT_PRIORITY_WEIGHTS: PriorityWeights = {
  visualSeverity: 30,
  safetyRisk: 20,
  infrastructure: 20,
  relatedReports: 15,
  complaintAge: 10,
  confidenceQuality: 5
};

export interface PriorityInput {
  severitySignal: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  safetyRisk: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  criticalityTier?: InfrastructureTierType;
  infrastructureContextName?: string;
  isInfrastructureContextAvailable?: boolean;
  relatedReportsCount: number;
  createdAt?: string; // ISO string
  aiConfidence: number; // 0.0 to 1.0
  hasMedia: boolean;
  visualSeverityScoreDirect?: number; // 1 to 10
}

export function calculatePriorityScore(
  input: PriorityInput,
  weights: PriorityWeights = DEFAULT_PRIORITY_WEIGHTS
): PriorityBreakdown {
  const reasons: string[] = [];
  const explanationParts: string[] = [];

  // 1. Visual / Reported Severity (0 - 100)
  let visualScore = 40;
  if (input.visualSeverityScoreDirect && input.visualSeverityScoreDirect > 0) {
    visualScore = Math.min(100, Math.round(input.visualSeverityScoreDirect * 10));
    explanationParts.push(`Visual Severity ${input.visualSeverityScoreDirect}/10`);
  } else {
    switch (input.severitySignal) {
      case 'CRITICAL':
        visualScore = 100;
        reasons.push('High physical magnitude / critical damage identified (+30pts)');
        explanationParts.push('Critical visual severity');
        break;
      case 'HIGH':
        visualScore = 80;
        reasons.push('Substantial structural/civic impairment detected (+24pts)');
        explanationParts.push('High visual severity');
        break;
      case 'MEDIUM':
        visualScore = 55;
        reasons.push('Moderate severity issue (+16.5pts)');
        explanationParts.push('Moderate visual severity');
        break;
      case 'LOW':
        visualScore = 30;
        reasons.push('Minor surface or cosmetic issue (+9pts)');
        explanationParts.push('Low visual severity');
        break;
    }
  }

  // 2. Safety Risk (0 - 100)
  let safetyScore = 30;
  switch (input.safetyRisk) {
    case 'CRITICAL':
      safetyScore = 100;
      reasons.push('Immediate life safety hazard to pedestrians/vehicles (+20pts)');
      explanationParts.push('Critical safety risk');
      break;
    case 'HIGH':
      safetyScore = 80;
      reasons.push('Elevated risk of accidents or health hazard (+16pts)');
      explanationParts.push('High safety risk');
      break;
    case 'MEDIUM':
      safetyScore = 50;
      reasons.push('Moderate safety concern (+10pts)');
      explanationParts.push('Moderate safety risk');
      break;
    case 'LOW':
      safetyScore = 20;
      reasons.push('Low safety threat (+4pts)');
      break;
  }

  // 3. Location / Infrastructure Importance (0 - 100)
  let infraScore = 50;
  const corridorTier = input.criticalityTier || 'RESIDENTIAL';

  if (input.isInfrastructureContextAvailable === false) {
    infraScore = 50;
    reasons.push('Geospatial infrastructure context unavailable (neutral baseline +10pts)');
  } else {
    switch (corridorTier) {
      case 'NATIONAL_HIGHWAY':
        infraScore = 100;
        reasons.push('High-speed National / State Highway artery (+20pts)');
        explanationParts.push(input.infrastructureContextName || 'National Highway');
        break;
      case 'SCHOOL_HOSPITAL_ZONE':
        infraScore = 95;
        reasons.push('Educational campus or hospital pedestrian safety zone (+19pts)');
        explanationParts.push('Hospital/School sensitive zone');
        break;
      case 'HIGHWAY_ARTERY':
        infraScore = 80;
        reasons.push('High-density arterial highway / primary corridor (+16pts)');
        explanationParts.push(input.infrastructureContextName || 'Major arterial road');
        break;
      case 'COMMERCIAL_CORRIDOR':
        infraScore = 65;
        reasons.push('Commercial market street / public transport corridor (+13pts)');
        explanationParts.push('Commercial corridor');
        break;
      case 'RESIDENTIAL':
        infraScore = 40;
        reasons.push('Residential neighborhood internal road (+8pts)');
        break;
      case 'PERIPHERAL':
      default:
        infraScore = 30;
        reasons.push('Peripheral low-traffic municipal lane (+6pts)');
        break;
    }
  }

  // 4. Number of Related Reports / Spatial Cluster (0 - 100)
  let clusterReportsScore = 25;
  const count = Math.max(1, input.relatedReportsCount || 1);
  if (count >= 5) {
    clusterReportsScore = 100;
    reasons.push(`High spatial density: ${count} verified citizen reports nearby (+15pts)`);
    explanationParts.push(`${count} nearby reports`);
  } else if (count >= 3) {
    clusterReportsScore = 80;
    reasons.push(`Cluster volume: ${count} citizen reports flagged in radius (+12pts)`);
    explanationParts.push(`${count} nearby reports`);
  } else if (count === 2) {
    clusterReportsScore = 55;
    reasons.push('2 citizens flagged this location (+8.25pts)');
    explanationParts.push('2 nearby reports');
  } else {
    clusterReportsScore = 25;
    reasons.push('Single initial citizen report (+3.75pts)');
  }

  // 5. Complaint Age / SLA Escalation (0 - 100)
  let ageScore = 20;
  if (input.createdAt) {
    const ageHours = (Date.now() - new Date(input.createdAt).getTime()) / (1000 * 60 * 60);
    if (ageHours > 72) {
      ageScore = 100;
      reasons.push('Unresolved for >72 hours (SLA breach escalation penalty +10pts)');
      explanationParts.push('SLA breach overdue');
    } else if (ageHours > 36) {
      ageScore = 75;
      reasons.push('Age >36 hours aging escalation (+7.5pts)');
      explanationParts.push('Aging backlog');
    } else if (ageHours > 12) {
      ageScore = 45;
      reasons.push('Age >12 hours in municipal queue (+4.5pts)');
    } else {
      ageScore = 20;
      reasons.push('Freshly logged complaint (<12h) (+2pts)');
    }
  }

  // 6. Confidence / Evidence Quality (0 - 100)
  let qualityScore = 50;
  if (input.hasMedia && input.aiConfidence >= 0.85) {
    qualityScore = 100;
    reasons.push('High-quality photographic evidence with validated GPS and high AI confidence (+5pts)');
  } else if (input.hasMedia) {
    qualityScore = 75;
    reasons.push('Attached media evidence present (+3.75pts)');
  } else {
    qualityScore = 40;
    reasons.push('Text description with unverified image evidence (+2pts)');
  }

  // Weighted calculation (weights sum to 100)
  const totalWeight = weights.visualSeverity + weights.safetyRisk + weights.infrastructure + 
                      weights.relatedReports + weights.complaintAge + weights.confidenceQuality;

  const totalScore = Math.round(
    ((visualScore * weights.visualSeverity) +
     (safetyScore * weights.safetyRisk) +
     (infraScore * weights.infrastructure) +
     (clusterReportsScore * weights.relatedReports) +
     (ageScore * weights.complaintAge) +
     (qualityScore * weights.confidenceQuality)) / (totalWeight || 100)
  );

  let tier: PriorityTier = 'LOW';
  if (totalScore >= 80) {
    tier = 'CRITICAL';
  } else if (totalScore >= 65) {
    tier = 'HIGH';
  } else if (totalScore >= 45) {
    tier = 'MEDIUM';
  } else {
    tier = 'LOW';
  }

  const whyExplanation = explanationParts.length > 0 
    ? explanationParts.join(' + ') 
    : 'Standard municipal evaluation based on visual severity and road priority';

  return {
    visualSeverityScore: Math.round(visualScore),
    safetyRiskScore: Math.round(safetyScore),
    infrastructureScore: Math.round(infraScore),
    relatedReportsScore: Math.round(clusterReportsScore),
    ageScore: Math.round(ageScore),
    confidenceScore: Math.round(qualityScore),
    totalScore,
    tier,
    reasons,
    whyExplanation
  };
}
