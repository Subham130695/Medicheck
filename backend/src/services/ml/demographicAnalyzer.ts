// Demographic Integration for Symptom Analysis
// Age, gender, and risk factor adjustments

export interface DemographicInfo {
  age?: number | undefined;
  gender?: string | undefined;
  riskFactors?: string[];
}

export function adjustForDemographics(condition: string, baseScore: number, demo: DemographicInfo): number {
  // TODO: Use real demographic data
  let score = baseScore;
  if (typeof demo.age === 'number' && demo.age > 65 && condition === 'Pneumonia') score += 0.1;
  if (demo.gender === 'female' && condition === 'UTI') score += 0.1;
  if (demo.riskFactors && demo.riskFactors.includes('smoker') && condition === 'COPD') score += 0.15;
  return Math.min(score, 1.0);
} 