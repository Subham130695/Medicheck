import { v4 as uuidv4 } from 'uuid';
import { RiskLevel, SymptomAnalysis, ConditionResult, AnalyzeSymptomsRequest } from '../models';
import conditionsData from '../data/conditions.json';

interface Condition {
  name: string;
  symptoms: string[];
  riskLevel: RiskLevel;
  description: string;
  recommendations: string[];
}

export class SymptomAnalyzer {
  private conditions: Condition[];

  constructor() {
    // Type assertion to ensure proper typing of the JSON data
    this.conditions = conditionsData.conditions as Condition[];
  }

  /**
   * Analyze symptoms and return structured results
   */
  public analyzeSymptoms(request: AnalyzeSymptomsRequest): SymptomAnalysis {
    const { symptoms, age, gender } = request;
    const analysisId = uuidv4();
    const timestamp = new Date().toISOString();

    // Normalize and tokenize symptoms
    const normalizedSymptoms = this.normalizeSymptoms(symptoms);
    const symptomTokens = this.tokenizeSymptoms(normalizedSymptoms);

    // Find matching conditions
    const matchingConditions = this.findMatchingConditions(symptomTokens);

    // Calculate risk level and confidence
    const riskLevel = this.calculateRiskLevel(matchingConditions);
    const confidence = this.calculateConfidence(matchingConditions, symptomTokens);

    // Generate recommendations
    const recommendations = this.generateRecommendations(matchingConditions, riskLevel);

    // Create disclaimer
    const disclaimer = this.generateDisclaimer(riskLevel);

    return {
      riskLevel,
      confidence,
      conditions: matchingConditions.slice(0, 3), // Limit to top 3 conditions
      recommendations,
      disclaimer,
      analysisId,
      timestamp,
      symptoms: normalizedSymptoms
    };
  }

  /**
   * Normalize symptoms text
   */
  private normalizeSymptoms(symptoms: string): string {
    return symptoms
      .toLowerCase()
      .trim()
      .replace(/[^\w\s]/g, ' ') // Remove special characters
      .replace(/\s+/g, ' '); // Normalize whitespace
  }

  /**
   * Tokenize symptoms into individual words and phrases
   */
  private tokenizeSymptoms(symptoms: string): string[] {
    const tokens = symptoms.split(/\s+/);
    const phrases = this.extractPhrases(symptoms);
    return [...tokens, ...phrases];
  }

  /**
   * Extract meaningful phrases from symptoms
   */
  private extractPhrases(symptoms: string): string[] {
    const phrases: string[] = [];
    const words = symptoms.split(' ');
    
    // Extract 2-3 word phrases
    for (let i = 0; i < words.length - 1; i++) {
      phrases.push(`${words[i]} ${words[i + 1]}`);
      if (i < words.length - 2) {
        phrases.push(`${words[i]} ${words[i + 1]} ${words[i + 2]}`);
      }
    }

    return phrases;
  }

  /**
   * Find conditions that match the symptoms
   */
  private findMatchingConditions(symptomTokens: string[]): ConditionResult[] {
    const matches: Array<ConditionResult & { score: number }> = [];

    for (const condition of this.conditions) {
      let score = 0;
      const matchedSymptoms: string[] = [];

      // Check each symptom token against condition symptoms
      for (const token of symptomTokens) {
        for (const conditionSymptom of condition.symptoms) {
          if (this.symptomMatches(token, conditionSymptom)) {
            score += 1;
            if (!matchedSymptoms.includes(conditionSymptom)) {
              matchedSymptoms.push(conditionSymptom);
            }
          }
        }
      }

      // Calculate probability based on match score
      if (score > 0) {
        const probability = Math.min(score / condition.symptoms.length, 0.95);
        matches.push({
          name: condition.name,
          probability,
          description: condition.description,
          symptoms: matchedSymptoms,
          riskLevel: condition.riskLevel,
          recommendations: condition.recommendations,
          score
        });
      }
    }

    // Sort by score and probability
    return matches
      .sort((a, b) => b.score - a.score || b.probability - a.probability)
      .map(({ score, ...condition }) => condition);
  }

  /**
   * Check if a symptom token matches a condition symptom
   */
  private symptomMatches(token: string, conditionSymptom: string): boolean {
    const normalizedToken = token.toLowerCase().trim();
    const normalizedConditionSymptom = conditionSymptom.toLowerCase().trim();

    // Exact match
    if (normalizedToken === normalizedConditionSymptom) {
      return true;
    }

    // Partial match (token contains condition symptom or vice versa)
    if (normalizedToken.includes(normalizedConditionSymptom) || 
        normalizedConditionSymptom.includes(normalizedToken)) {
      return true;
    }

    // Synonym matching for common symptoms
    const synonyms = this.getSymptomSynonyms(normalizedToken);
    return synonyms.some(synonym => 
      normalizedConditionSymptom.includes(synonym) || 
      synonym.includes(normalizedConditionSymptom)
    );
  }

  /**
   * Get synonyms for common symptoms
   */
  private getSymptomSynonyms(symptom: string): string[] {
    const synonymMap: { [key: string]: string[] } = {
      'fever': ['temperature', 'hot', 'burning up'],
      'headache': ['head pain', 'migraine', 'head ache'],
      'cough': ['coughing', 'hack', 'clear throat'],
      'sore throat': ['throat pain', 'scratchy throat', 'throat soreness'],
      'runny nose': ['nasal discharge', 'dripping nose', 'rhinorrhea'],
      'nausea': ['sick to stomach', 'queasy', 'upset stomach'],
      'vomiting': ['throwing up', 'puking', 'sick'],
      'diarrhea': ['loose stools', 'watery stools', 'upset stomach'],
      'fatigue': ['tired', 'exhausted', 'weak', 'lethargic'],
      'shortness of breath': ['difficulty breathing', 'breathless', 'can\'t breathe'],
      'chest pain': ['chest discomfort', 'chest tightness', 'heart pain'],
      'abdominal pain': ['stomach pain', 'belly ache', 'tummy pain'],
      'dizziness': ['lightheaded', 'vertigo', 'woozy'],
      'sweating': ['perspiration', 'sweat', 'clammy']
    };

    return synonymMap[symptom] || [];
  }

  /**
   * Calculate overall risk level based on matching conditions
   */
  private calculateRiskLevel(conditions: ConditionResult[]): RiskLevel {
    if (conditions.length === 0) {
      return RiskLevel.LOW;
    }

    // Check for emergency conditions first
    const emergencyConditions = conditions.filter(c => c.riskLevel === RiskLevel.EMERGENCY);
    if (emergencyConditions.length > 0) {
      return RiskLevel.EMERGENCY;
    }

    // Check for high risk conditions
    const highRiskConditions = conditions.filter(c => c.riskLevel === RiskLevel.HIGH);
    if (highRiskConditions.length > 0) {
      return RiskLevel.HIGH;
    }

    // Check for medium risk conditions
    const mediumRiskConditions = conditions.filter(c => c.riskLevel === RiskLevel.MEDIUM);
    if (mediumRiskConditions.length > 0) {
      return RiskLevel.MEDIUM;
    }

    return RiskLevel.LOW;
  }

  /**
   * Calculate confidence score based on matches and symptom coverage
   */
  private calculateConfidence(conditions: ConditionResult[], symptomTokens: string[]): number {
    if (conditions.length === 0) {
      return 0.1; // Low confidence if no matches
    }

    // Base confidence on the best match
    const bestMatch = conditions[0];
    if (!bestMatch) {
      return 0.1; // Fallback if no best match
    }

    let confidence = bestMatch.probability;

    // Adjust based on number of symptoms matched
    const totalSymptoms = symptomTokens.length;
    const matchedSymptoms = new Set<string>();
    
    conditions.forEach(condition => {
      condition.symptoms.forEach(symptom => matchedSymptoms.add(symptom));
    });

    const symptomCoverage = matchedSymptoms.size / Math.max(totalSymptoms, 1);
    confidence = (confidence + symptomCoverage) / 2;

    // Adjust based on number of conditions found
    if (conditions.length > 1) {
      confidence *= 0.9; // Slightly reduce confidence if multiple conditions
    }

    return Math.min(Math.max(confidence, 0.1), 0.95);
  }

  /**
   * Generate recommendations based on conditions and risk level
   */
  private generateRecommendations(conditions: ConditionResult[], riskLevel: RiskLevel): string[] {
    const recommendations: string[] = [];

    // Add condition-specific recommendations
    conditions.slice(0, 2).forEach(condition => {
      recommendations.push(...condition.recommendations.slice(0, 2));
    });

    // Add risk-level specific recommendations
    switch (riskLevel) {
      case RiskLevel.EMERGENCY:
        recommendations.unshift(
          "Call emergency services immediately (911)",
          "Do not delay seeking medical attention",
          "This is a medical emergency requiring immediate care"
        );
        break;
      case RiskLevel.HIGH:
        recommendations.unshift(
          "Seek medical attention promptly",
          "Monitor symptoms closely",
          "Consider going to urgent care or emergency room"
        );
        break;
      case RiskLevel.MEDIUM:
        recommendations.unshift(
          "Monitor symptoms and seek medical attention if they worsen",
          "Consider consulting a healthcare provider",
          "Rest and stay hydrated"
        );
        break;
      case RiskLevel.LOW:
        recommendations.unshift(
          "Rest and stay hydrated",
          "Monitor symptoms for any changes",
          "Consider over-the-counter remedies if appropriate"
        );
        break;
    }

    // Remove duplicates and limit to 8 recommendations
    return [...new Set(recommendations)].slice(0, 8);
  }

  /**
   * Generate appropriate disclaimer based on risk level
   */
  private generateDisclaimer(riskLevel: RiskLevel): string {
    const baseDisclaimer = "This analysis is for informational purposes only and should not replace professional medical advice.";

    switch (riskLevel) {
      case RiskLevel.EMERGENCY:
        return `${baseDisclaimer} THIS IS A MEDICAL EMERGENCY. CALL 911 IMMEDIATELY.`;
      case RiskLevel.HIGH:
        return `${baseDisclaimer} Seek immediate medical attention for proper diagnosis and treatment.`;
      case RiskLevel.MEDIUM:
        return `${baseDisclaimer} Consider consulting a healthcare professional for proper evaluation.`;
      case RiskLevel.LOW:
        return `${baseDisclaimer} Monitor symptoms and consult a doctor if they persist or worsen.`;
      default:
        return baseDisclaimer;
    }
  }
} 