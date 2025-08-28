import { TextProcessor } from './textProcessor';
import { SymptomExtractor, ExtractedSymptom } from './symptomExtractor';
import { ConditionMatcher, ScoredCondition } from './conditionMatcher';
import recommendationsData from '../../data/recommendations.json';
import { ensembleAnalyze } from './ensemble';

export interface Recommendation {
  text: string;
  forCondition?: string;
}

export interface RiskAnalysis {
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY';
  emergencyKeywords: string[];
  symptomClusters: string[][];
  severity: string | undefined;
}

export interface AnalysisResult {
  extractedSymptoms: ExtractedSymptom[];
  possibleConditions: ScoredCondition[];
  riskAssessment: RiskAnalysis;
  recommendations: Recommendation[];
  confidence: number;
  requiresImmediateAttention: boolean;
}

// Emergency keywords for detection
const EMERGENCY_KEYWORDS = [
  'chest pain', 'difficulty breathing', 'shortness of breath', 'loss of consciousness', 'severe abdominal pain', 'sudden numbness', 'confusion', 'trouble speaking', 'vision problems', 'pain radiating to arm'
];

export class AnalysisPipeline {
  static analyze(
    input: string,
    demographics?: { age?: number; gender?: 'male' | 'female' | 'other' }
  ): AnalysisResult {
    // Step 1: Clean and process text
    const symptomTerms = input.split(/,|\band\b|\n|\s+/).map(s => s.trim().toLowerCase()).filter(Boolean);

    // Step 2: Use the ensemble model for advanced ML analysis
    const ensembleInput: any = { symptoms: symptomTerms };
    if (demographics?.age !== undefined) ensembleInput.age = demographics.age;
    if (demographics?.gender !== undefined) ensembleInput.gender = demographics.gender;
    const ensembleResults = ensembleAnalyze(ensembleInput);

    // Step 3: Map ensemble results to ScoredCondition[]
    const possibleConditions: ScoredCondition[] = ensembleResults.map(r => {
      // Find matched symptoms from KB
      let matchedSymptoms: string[] = [];
      try {
        const kb = require('../../data/medical-kb.json');
        const cond = kb.conditions.find((c: any) => c.name.toLowerCase() === r.condition.toLowerCase());
        if (cond) {
          matchedSymptoms = cond.symptoms.filter((s: string) => symptomTerms.includes(s.toLowerCase()));
        }
      } catch {}
      return {
        name: r.condition,
        score: r.score,
        probability: r.score, // Use score as proxy for probability
        matchedSymptoms,
        demographicAdjustment: 0, // Set to 0 instead of undefined
        confidence: r.confidence ?? 0.5
      };
    });

    // Step 4: Confidence (use top ensemble confidence or average)
    const confidence = possibleConditions.length > 0
      ? Math.max(...possibleConditions.map(c => c.confidence))
      : 0.1;

    // Step 5: Generate symptom-specific recommendations
    const recommendations = this.generateRecommendations(symptomTerms, possibleConditions);

    // Step 6: Risk assessment
    const riskAssessment = this.assessRisk(symptomTerms, possibleConditions);

    // Fallback: If no possible conditions, add 'Unknown Condition'
    if (possibleConditions.length === 0) {
      possibleConditions.push({
        name: 'Symptom Evaluation Required',
        score: 0,
        probability: 0,
        matchedSymptoms: symptomTerms,
        demographicAdjustment: 0, // Set to 0 instead of undefined
        confidence: 0
      });
    }

    // Output
    return {
      extractedSymptoms: [], // Not used in this version
      possibleConditions,
      riskAssessment,
      recommendations,
      confidence,
      requiresImmediateAttention: riskAssessment.riskLevel === 'EMERGENCY'
    };
  }

  private static generateRecommendations(symptoms: string[], conditions: ScoredCondition[]): Recommendation[] {
    const recommendations: Recommendation[] = [
      { text: 'Consult a healthcare professional for proper diagnosis' },
      { text: 'Monitor symptoms and note any changes' },
      { text: 'Avoid self-medication without medical advice' }
    ];

    // Add condition-specific recommendations
    if (conditions.some(c => c.name.toLowerCase().includes('muscle'))) {
      recommendations.push({ text: 'Stay hydrated and consider gentle stretching exercises' });
    }
    if (conditions.some(c => c.name.toLowerCase().includes('headache'))) {
      recommendations.push({ text: 'Rest in a quiet, dark room and avoid triggers' });
    }
    if (conditions.some(c => c.name.toLowerCase().includes('stomach') || c.name.toLowerCase().includes('abdominal'))) {
      recommendations.push({ text: 'Avoid spicy foods and consider bland diet' });
    }
    if (conditions.some(c => c.name.toLowerCase().includes('respiratory') || c.name.toLowerCase().includes('breathing'))) {
      recommendations.push({ text: 'Avoid smoking and consider using a humidifier' });
    }
    if (conditions.some(c => c.name.toLowerCase().includes('joint') || c.name.toLowerCase().includes('arthritis'))) {
      recommendations.push({ text: 'Apply ice/heat therapy and consider gentle range-of-motion exercises' });
    }

    // Add symptom-specific recommendations
    if (symptoms.some(s => s.includes('fever'))) {
      recommendations.push({ text: 'Monitor temperature and stay hydrated' });
    }
    if (symptoms.some(s => s.includes('pain'))) {
      recommendations.push({ text: 'Avoid activities that worsen pain and consider pain management techniques' });
    }
    if (symptoms.some(s => s.includes('fatigue'))) {
      recommendations.push({ text: 'Ensure adequate rest and balanced nutrition' });
    }

    return recommendations;
  }

  private static assessRisk(symptoms: string[], conditions: ScoredCondition[]): RiskAnalysis {
    let riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY' = 'LOW';
    const emergencyKeywords: string[] = [];
    const symptomClusters: string[][] = [];

    // Check for emergency keywords
    symptoms.forEach(symptom => {
      if (EMERGENCY_KEYWORDS.some(ek => symptom.includes(ek))) {
        emergencyKeywords.push(symptom);
        riskLevel = 'EMERGENCY';
      }
    });

    // Check condition severity
    if (conditions.some(c => c.name.toLowerCase().includes('emergency') || c.name.toLowerCase().includes('acute'))) {
      riskLevel = 'HIGH';
    } else if (conditions.some(c => c.name.toLowerCase().includes('severe') || c.name.toLowerCase().includes('critical'))) {
      riskLevel = 'HIGH';
    }

    // Group symptoms by body system
    const clusters: Record<string, string[]> = {};
    symptoms.forEach(symptom => {
      if (symptom.includes('chest') || symptom.includes('heart')) {
        if (!clusters['cardiovascular']) clusters['cardiovascular'] = [];
        clusters['cardiovascular'].push(symptom);
      } else if (symptom.includes('head') || symptom.includes('brain')) {
        if (!clusters['neurological']) clusters['neurological'] = [];
        clusters['neurological'].push(symptom);
      } else if (symptom.includes('stomach') || symptom.includes('abdominal')) {
        if (!clusters['gastrointestinal']) clusters['gastrointestinal'] = [];
        clusters['gastrointestinal'].push(symptom);
      } else if (symptom.includes('breathing') || symptom.includes('cough')) {
        if (!clusters['respiratory']) clusters['respiratory'] = [];
        clusters['respiratory'].push(symptom);
      } else {
        if (!clusters['other']) clusters['other'] = [];
        clusters['other'].push(symptom);
      }
    });

    Object.values(clusters).forEach(cluster => {
      if (cluster.length > 0) {
        symptomClusters.push(cluster);
      }
    });

    // Map risk level to severity string using a lookup to avoid TS narrowing issues
    const severityMap: Record<string, string> = {
      EMERGENCY: 'severe',
      HIGH: 'high',
      MEDIUM: 'medium',
      LOW: 'low'
    };
    const severity = severityMap[(riskLevel as unknown as string)] ?? 'low';

    return {
      riskLevel,
      emergencyKeywords,
      symptomClusters,
      severity
    };
  }
} 