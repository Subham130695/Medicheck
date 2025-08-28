import mapping from '../../data/symptom-condition-mapping.json';

export interface ScoredCondition {
  name: string;
  score: number;
  probability: number;
  matchedSymptoms: string[];
  demographicAdjustment: number; // Changed from optional to required
  confidence: number;
}

interface Demographics {
  age?: number;
  gender?: 'male' | 'female' | 'other';
}

export class ConditionMatcher {
  /**
   * Match extracted symptoms to possible conditions with scoring
   */
  static match(symptoms: string[], demographics?: Demographics): ScoredCondition[] {
    const map = mapping as Record<string, string[]>;
    const conditionScores: Record<string, { score: number; matchedSymptoms: string[] }> = {};
    const totalSymptoms = symptoms.length;

    // Enhanced symptom matching with fuzzy matching and synonyms
    symptoms.forEach(symptom => {
      const normalizedSymptom = symptom.toLowerCase().trim();
      
      // Direct mapping
      let possibleConditions = map[normalizedSymptom] || [];
      
      // Fuzzy matching for similar symptoms
      Object.keys(map).forEach(mapSymptom => {
        const mapConditions = map[mapSymptom];
        if (mapConditions && this.symptomsAreSimilar(normalizedSymptom, mapSymptom)) {
          possibleConditions = [...possibleConditions, ...mapConditions];
        }
      });

      // Remove duplicates
      possibleConditions = [...new Set(possibleConditions)];

      possibleConditions.forEach(condition => {
        if (!conditionScores[condition]) {
          conditionScores[condition] = { score: 0, matchedSymptoms: [] };
        }
        conditionScores[condition].score += 1; // Simple weight: 1 per match
        if (!conditionScores[condition].matchedSymptoms.includes(symptom)) {
          conditionScores[condition].matchedSymptoms.push(symptom);
        }
      });
    });

    // Calculate probability and confidence
    const scored: ScoredCondition[] = Object.entries(conditionScores).map(([name, data]) => {
      // Probability: matches / total symptoms (capped at 1)
      const probability = Math.min(data.score / totalSymptoms, 1);
      
      // Demographic adjustment (simple example: age/gender risk factors)
      let demographicAdjustment: number = 0; // Changed from optional to required
      if (demographics) {
        let adj = 0;
        if (name === 'Pneumonia' && demographics.age && demographics.age > 65) {
          adj += 0.1;
        }
        if (name === 'Urinary Tract Infection (UTI)' && demographics.gender === 'female') {
          adj += 0.05;
        }
        if (name === 'Heart Attack' && demographics.age && demographics.age > 50) {
          adj += 0.15;
        }
        if (name === 'Diabetes' && demographics.age && demographics.age > 40) {
          adj += 0.1;
        }
        demographicAdjustment = adj;
      }
      
      // Confidence: weighted by probability and number of symptoms
      const confidence = Math.min(probability + demographicAdjustment, 1);
      
      return {
        name,
        score: data.score,
        probability,
        matchedSymptoms: data.matchedSymptoms,
        demographicAdjustment,
        confidence
      };
    });

    // Sort by confidence, then probability, then score
    return scored.sort((a, b) => b.confidence - a.confidence || b.probability - a.probability || b.score - a.score);
  }

  /**
   * Check if two symptoms are similar (fuzzy matching)
   */
  private static symptomsAreSimilar(symptom1: string, symptom2: string): boolean {
    // Exact match
    if (symptom1 === symptom2) return true;
    
    // Contains match
    if (symptom1.includes(symptom2) || symptom2.includes(symptom1)) return true;
    
    // Common synonyms
    const synonyms: Record<string, string[]> = {
      'pain': ['ache', 'discomfort', 'soreness', 'tenderness'],
      'headache': ['head pain', 'migraine', 'cephalalgia'],
      'stomach': ['abdominal', 'belly', 'gut'],
      'chest': ['thoracic', 'heart area'],
      'breathing': ['respiration', 'breath', 'respiratory'],
      'cough': ['coughing', 'hacking'],
      'fever': ['temperature', 'pyrexia', 'hot'],
      'fatigue': ['tiredness', 'exhaustion', 'weakness'],
      'nausea': ['sick', 'queasy', 'upset stomach'],
      'dizziness': ['vertigo', 'lightheadedness', 'unsteady'],
      'rash': ['skin rash', 'eruption', 'dermatitis'],
      'swelling': ['edema', 'inflammation', 'puffiness'],
      'numbness': ['tingling', 'pins and needles', 'loss of sensation'],
      'joint': ['articular', 'bone connection'],
      'muscle': ['muscular', 'myalgia']
    };

    // Check synonyms
    for (const [key, values] of Object.entries(synonyms)) {
      if ((symptom1 === key || values.includes(symptom1)) && 
          (symptom2 === key || values.includes(symptom2))) {
        return true;
      }
    }

    // Simple similarity check (word overlap)
    const words1 = symptom1.split(/\s+/);
    const words2 = symptom2.split(/\s+/);
    
    for (const word1 of words1) {
      for (const word2 of words2) {
        if (word1.length > 2 && word2.length > 2) {
          if (word1.includes(word2) || word2.includes(word1)) {
            return true;
          }
        }
      }
    }

    return false;
  }
} 