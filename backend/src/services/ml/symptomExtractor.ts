import compromise from 'compromise';
import medicalTerms from '../../data/medical-terms.json';

// Example lists (expand as needed)
const BODY_PARTS = [
  'head', 'chest', 'abdomen', 'stomach', 'throat', 'back', 'leg', 'arm', 'eye', 'ear', 'nose', 'mouth', 'neck', 'shoulder', 'knee', 'foot', 'hand', 'jaw', 'face', 'lung', 'heart', 'skin'
];
const DESCRIPTORS = [
  'pain', 'ache', 'burning', 'sharp', 'dull', 'pressure', 'tingling', 'numbness', 'cramp', 'swelling', 'stiffness', 'soreness', 'itching', 'redness', 'rash', 'weakness', 'fatigue', 'sensitivity', 'photophobia', 'sore', 'dry', 'watery', 'runny', 'blocked', 'congested', 'tightness', 'spasm', 'tender', 'inflamed', 'infected'
];
const DURATION_PATTERNS = [
  /\b(\d+)\s*(hour|hr|hours|hrs)\b/i,
  /\b(\d+)\s*(day|days)\b/i,
  /\b(\d+)\s*(week|weeks)\b/i,
  /\b(\d+)\s*(month|months)\b/i
];
const SEVERITY_TERMS = ['mild', 'moderate', 'severe', 'intense', 'extreme', 'slight', 'persistent', 'chronic', 'acute'];
const ASSOCIATED_FACTORS = ['after eating', 'on exertion', 'at rest', 'worse at night', 'improves with rest', 'worse with movement', 'after exercise', 'with fever', 'with cough', 'with nausea', 'with vomiting', 'with diarrhea', 'with rash', 'with swelling'];

export interface ExtractedSymptom {
  term: string;
  bodyPart?: string | undefined;
  descriptor?: string | undefined;
  duration?: string | undefined;
  severity?: string | undefined;
  associatedFactors?: string[] | undefined;
}

export class SymptomExtractor {
  /**
   * Extract medical terms and entities from text
   */
  static extract(text: string): ExtractedSymptom[] {
    const doc = compromise(text);
    const found: ExtractedSymptom[] = [];
    const dictionary = (medicalTerms as { terms: string[] }).terms;
    const lowerText = text.toLowerCase();

    // Extract durations
    let duration: string | undefined = undefined;
    for (const pattern of DURATION_PATTERNS) {
      const match = lowerText.match(pattern);
      if (match) {
        duration = match[0];
        break;
      }
    }

    // Extract severity
    let severity: string | undefined = undefined;
    for (const sev of SEVERITY_TERMS) {
      if (lowerText.includes(sev)) {
        severity = sev;
        break;
      }
    }

    // Extract associated factors
    const associatedFactors: string[] = [];
    for (const factor of ASSOCIATED_FACTORS) {
      if (lowerText.includes(factor)) {
        associatedFactors.push(factor);
      }
    }
    const associatedFactorsOrUndefined = associatedFactors.length > 0 ? associatedFactors : undefined;

    // Extract body parts and descriptors
    for (const term of dictionary) {
      if (doc.has(term)) {
        // Find body part and descriptor in context
        let bodyPart: string | undefined = undefined;
        let descriptor: string | undefined = undefined;
        for (const part of BODY_PARTS) {
          if (lowerText.includes(part) && term.includes(part)) {
            bodyPart = part;
            break;
          }
        }
        for (const desc of DESCRIPTORS) {
          if (lowerText.includes(desc) && term.includes(desc)) {
            descriptor = desc;
            break;
          }
        }
        found.push({
          term,
          bodyPart: bodyPart ?? undefined,
          descriptor: descriptor ?? undefined,
          duration: duration ?? undefined,
          severity: severity ?? undefined,
          associatedFactors: associatedFactorsOrUndefined
        });
      }
    }

    // Add any extra body part/descriptor combos not in dictionary
    BODY_PARTS.forEach(part => {
      DESCRIPTORS.forEach(desc => {
        const phrase = `${desc} ${part}`;
        if (lowerText.includes(phrase) && !found.some(f => f.term === phrase)) {
          found.push({
            term: phrase,
            bodyPart: part ?? undefined,
            descriptor: desc ?? undefined,
            duration: duration ?? undefined,
            severity: severity ?? undefined,
            associatedFactors: associatedFactorsOrUndefined
          });
        }
      });
    });

    return found;
  }
} 