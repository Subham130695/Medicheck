import riskIndicators from '../../data/risk-indicators.json';

export class RiskAssessment {
  /**
   * Assess risk level based on symptoms
   */
  static assess(symptoms: string[]): string {
    const indicators = (riskIndicators as { emergency: string[]; high: string[]; medium: string[]; low: string[] });
    if (symptoms.some(s => indicators.emergency.includes(s))) return 'EMERGENCY';
    if (symptoms.some(s => indicators.high.includes(s))) return 'HIGH';
    if (symptoms.some(s => indicators.medium.includes(s))) return 'MEDIUM';
    return 'LOW';
  }
} 